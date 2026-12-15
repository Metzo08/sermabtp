import { dbQuery, checkDbHealth } from './db/pool.js';
import { handleSermaAdminAuthApi, getAuthenticatedSermaAdmin } from './auth2fa.js';

const PUBLIC_FORM_WINDOW_MS = 15 * 60 * 1000;
const PUBLIC_FORM_MAX = 10;
const publicFormHits = new Map();

function checkPublicFormRateLimit(req) {
  const fwd = req.headers?.['x-forwarded-for'];
  const ip = fwd ? String(fwd).split(',')[0].trim() : req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = publicFormHits.get(ip);
  if (!entry || now > entry.resetAt) {
    publicFormHits.set(ip, { count: 1, resetAt: now + PUBLIC_FORM_WINDOW_MS });
    return true;
  }
  if (entry.count >= PUBLIC_FORM_MAX) return false;
  entry.count += 1;
  return true;
}
import {
  companyInfo,
  historyMilestones,
  partners,
  technicalMeans,
  services,
  officialReferences,
  projects,
  chantierGallery,
  teamMembers,
  faqs,
} from '../src/data/sermaData.js';

const MAX_JSON_BYTES = 5 * 1024 * 1024;

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = MAX_JSON_BYTES) {
  if (req.body !== undefined) {
    try {
      if (typeof req.body === 'string') return Promise.resolve(req.body ? JSON.parse(req.body) : {});
      if (Buffer.isBuffer(req.body)) return Promise.resolve(req.body.length ? JSON.parse(req.body.toString('utf8')) : {});
      return Promise.resolve(req.body || {});
    } catch {
      return Promise.reject(new Error('INVALID_JSON'));
    }
  }
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function buildStaticFallbackContent() {
  return {
    source: 'static-fallback',
    companyInfo,
    historyMilestones,
    partners,
    technicalMeans,
    services,
    officialReferences,
    projects,
    chantierGallery,
    teamMembers,
    faqs,
  };
}

export function sermaApiMiddleware(req, res, next) {
  const rawUrl = req.url || '';
  if (!rawUrl.startsWith('/api/')) {
    return next();
  }

  const urlObj = new URL(rawUrl, 'http://127.0.0.1');
  const pathname = urlObj.pathname.replace(/\/+$/, '');
  const method = (req.method || 'GET').toUpperCase();

  // 0. Authentification Admin RAF / DG avec 2FA TOTP (RFC 6238)
  if (pathname.startsWith('/api/admin/auth/')) {
    handleSermaAdminAuthApi(req, res, pathname, method, sendJson, readJsonBody).catch((err) => {
      if (!res.writableEnded) sendJson(res, 500, { ok: false, error: err.message });
    });
    return;
  }

  // Protection stricte des routes sensibles Admin RAF & PII clients
  const isProtectedSermaAdminRoute =
    pathname === '/api/raf-workspace' ||
    (pathname === '/api/contact' && method === 'GET') ||
    (pathname === '/api/appointments' && method === 'GET');

  if (isProtectedSermaAdminRoute && !getAuthenticatedSermaAdmin(req)) {
    return sendJson(res, 401, { ok: false, error: 'Authentification administrateur SERMA BTP requise.' });
  }

  if ((pathname === '/api/contact' || pathname === '/api/appointments' || pathname === '/api/recruitment') && method === 'POST') {
    if (!checkPublicFormRateLimit(req)) {
      return sendJson(res, 429, { ok: false, error: 'Trop de demandes envoyées. Veuillez patienter quelques minutes.' });
    }
  }

  // 1. Santé plateforme & PostgreSQL 17
  if (pathname === '/api/health' && method === 'GET') {
    checkDbHealth()
      .then((db) =>
        sendJson(res, 200, {
          ok: true,
          service: 'serma-btp-web',
          domain: process.env.PUBLIC_SITE_URL || 'https://sermabtp.sn',
          database: db,
          timestamp: new Date().toISOString(),
        })
      )
      .catch((err) => {
        console.error('[SERMA API] Erreur serveur :', err?.message || err);
        return sendJson(res, 500, { ok: false, error: 'Erreur interne du serveur.' });
      });
    return;
  }

  // 2. Contenu dynamique complet du site (PostgreSQL 17 -> repli gracieux)
  if (pathname === '/api/content' && method === 'GET') {
    (async () => {
      try {
        const [contentRes, projectsRes] = await Promise.all([
          dbQuery(`SELECT content_key, payload FROM serma_site_content WHERE entity_slug = 'serma-btp'`),
          dbQuery(`SELECT payload FROM serma_projects WHERE entity_slug = 'serma-btp' ORDER BY sort_order ASC, created_at DESC`),
        ]);

        const map = {};
        for (const row of contentRes.rows) {
          map[row.content_key] = row.payload;
        }

        const dbProjects =
          projectsRes.rows.length > 0
            ? projectsRes.rows.map((r) => r.payload).filter(Boolean)
            : projects;

        return sendJson(res, 200, {
          ok: true,
          source: 'postgresql-17',
          companyInfo: map.company_info || companyInfo,
          historyMilestones: map.history_milestones || historyMilestones,
          partners: map.partners || partners,
          technicalMeans: map.technical_means || technicalMeans,
          services: map.services || services,
          officialReferences: map.official_references || officialReferences,
          projects: dbProjects,
          chantierGallery: map.chantier_gallery || chantierGallery,
          teamMembers: map.team_members || teamMembers,
          faqs: map.faqs || faqs,
        });
      } catch {
        return sendJson(res, 200, { ok: true, ...buildStaticFallbackContent() });
      }
    })();
    return;
  }

  // 3. Espace Admin RAF (GET / PUT PostgreSQL 17)
  if (pathname === '/api/raf-workspace' && method === 'GET') {
    dbQuery(`SELECT payload, updated_at FROM serma_raf_workspace WHERE entity_slug = 'serma-btp'`)
      .then((r) => {
        if (r.rowCount === 0) return sendJson(res, 200, { ok: true, workspace: null });
        return sendJson(res, 200, {
          ok: true,
          source: 'postgresql-17',
          workspace: r.rows[0].payload,
          updatedAt: r.rows[0].updated_at,
        });
      })
      .catch((err) => {
        console.error('[SERMA API] Erreur DB :', err?.message || err);
        return sendJson(res, 503, { ok: false, error: 'Service temporairement indisponible.' });
      });
    return;
  }

  if (pathname === '/api/raf-workspace' && (method === 'PUT' || method === 'POST')) {
    readJsonBody(req)
      .then(async (body) => {
        const r = await dbQuery(
          `INSERT INTO serma_raf_workspace (entity_slug, payload, updated_at)
           VALUES ('serma-btp', $1::jsonb, NOW())
           ON CONFLICT (entity_slug) DO UPDATE SET payload = EXCLUDED.payload, updated_at = NOW()
           RETURNING updated_at`,
          [JSON.stringify(body || {})]
        );
        return sendJson(res, 200, { ok: true, updatedAt: r.rows[0]?.updated_at });
      })
      .catch((err) => {
        console.error('[SERMA API] Erreur serveur :', err?.message || err);
        return sendJson(res, 500, { ok: false, error: 'Erreur interne du serveur.' });
      });
    return;
  }

  // 4. Messages de contact & demandes de devis
  if (pathname === '/api/contact' && method === 'GET') {
    dbQuery(`SELECT * FROM serma_contacts WHERE entity_slug = 'serma-btp' ORDER BY created_at DESC LIMIT 100`)
      .then((r) => sendJson(res, 200, { ok: true, contacts: r.rows }))
      .catch((err) => {
        console.error('[SERMA API] Erreur DB :', err?.message || err);
        return sendJson(res, 503, { ok: false, error: 'Service temporairement indisponible.' });
      });
    return;
  }

  if (pathname === '/api/contact' && method === 'POST') {
    readJsonBody(req)
      .then(async (body) => {
        const fullName = String(body.name || body.fullName || 'Client SERMA BTP').trim();
        const company = String(body.company || '').trim();
        const phone = String(body.phone || '').trim();
        const email = String(body.email || '').trim();
        const subject = String(body.subject || body.projectType || 'Demande d’étude / devis').trim();
        const message = String(body.message || body.details || '').trim();
        const r = await dbQuery(
          `INSERT INTO serma_contacts (entity_slug, full_name, company, phone, email, subject, message, payload)
           VALUES ('serma-btp', $1, $2, $3, $4, $5, $6, $7::jsonb)
           RETURNING id, created_at`,
          [fullName, company, phone, email, subject, message, JSON.stringify(body || {})]
        );
        return sendJson(res, 201, { ok: true, success: true, id: r.rows[0]?.id });
      })
      .catch((err) => {
        console.error('[SERMA API] Erreur serveur :', err?.message || err);
        return sendJson(res, 500, { ok: false, error: 'Erreur interne du serveur.' });
      });
    return;
  }

  // 5. Prises de rendez-vous
  if (pathname === '/api/appointments' && method === 'GET') {
    dbQuery(`SELECT * FROM serma_appointments WHERE entity_slug = 'serma-btp' ORDER BY created_at DESC LIMIT 100`)
      .then((r) => sendJson(res, 200, { ok: true, appointments: r.rows }))
      .catch((err) => {
        console.error('[SERMA API] Erreur DB :', err?.message || err);
        return sendJson(res, 503, { ok: false, error: 'Service temporairement indisponible.' });
      });
    return;
  }

  if (pathname === '/api/appointments' && method === 'POST') {
    readJsonBody(req)
      .then(async (body) => {
        const fullName = String(body.name || body.fullName || 'Client SERMA BTP').trim();
        const company = String(body.company || '').trim();
        const phone = String(body.phone || '').trim();
        const email = String(body.email || '').trim();
        const preferredDate = String(body.date || body.preferredDate || '').trim();
        const preferredTime = String(body.time || body.slot || body.preferredTime || '').trim();
        const topic = String(body.topic || body.subject || body.service || 'Rendez-vous technique').trim();
        const notes = String(body.notes || body.message || '').trim();
        const r = await dbQuery(
          `INSERT INTO serma_appointments (entity_slug, full_name, company, phone, email, preferred_date, preferred_time, topic, notes)
           VALUES ('serma-btp', $1, $2, $3, $4, $5, $6, $7, $8)
           RETURNING id, created_at`,
          [fullName, company, phone, email, preferredDate, preferredTime, topic, notes]
        );
        return sendJson(res, 201, { ok: true, success: true, id: r.rows[0]?.id });
      })
      .catch((err) => {
        console.error('[SERMA API] Erreur serveur :', err?.message || err);
        return sendJson(res, 500, { ok: false, error: 'Erreur interne du serveur.' });
      });
    return;
  }

  // 6. Candidatures recrutement
  if (pathname === '/api/recruitment' && method === 'POST') {
    readJsonBody(req)
      .then(async (body) => {
        const fullName = String(body.name || body.fullName || 'Candidat').trim();
        const email = String(body.email || '').trim();
        const phone = String(body.phone || '').trim();
        const position = String(body.position || body.role || 'Candidature spontanée').trim();
        const message = String(body.message || body.coverLetter || '').trim();
        const cvFilename = String(body.cvFilename || body.cvName || '').trim();
        const r = await dbQuery(
          `INSERT INTO serma_recruitments (entity_slug, full_name, email, phone, position, message, cv_filename)
           VALUES ('serma-btp', $1, $2, $3, $4, $5, $6)
           RETURNING id, created_at`,
          [fullName, email, phone, position, message, cvFilename]
        );
        return sendJson(res, 201, { ok: true, success: true, id: r.rows[0]?.id });
      })
      .catch((err) => {
        console.error('[SERMA API] Erreur serveur :', err?.message || err);
        return sendJson(res, 500, { ok: false, error: 'Erreur interne du serveur.' });
      });
    return;
  }

  // 7. Assistant technique IA SERMA BTP
  if (pathname === '/api/chat' && method === 'POST') {
    readJsonBody(req)
      .then((body) => {
        const question = String(body.message || body.prompt || '').trim();
        const reply = `Merci pour votre demande${question ? ` concernant « ${question.slice(0, 120)} »` : ''}. L'équipe d'ingénieurs de SERMA BTP (études 3D/BIM, béton armé IGH, charpente métallique, ouvrages d'art et maîtrise d'œuvre) est joignable au +221 78 832 12 79 ou via serma@sermabtp.com pour chiffrer votre projet.`;
        return sendJson(res, 200, { ok: true, reply });
      })
      .catch((err) => {
        console.error('[SERMA API] Erreur serveur :', err?.message || err);
        return sendJson(res, 500, { ok: false, error: 'Erreur interne du serveur.' });
      });
    return;
  }

  return sendJson(res, 404, { ok: false, error: `Route API inconnue : ${pathname}` });
}

export function sermaApiVitePlugin() {
  return {
    name: 'serma-api-pg17-plugin',
    configureServer(server) {
      server.middlewares.use(sermaApiMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(sermaApiMiddleware);
    },
  };
}
