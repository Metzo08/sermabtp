import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dbQuery, closePool } from './pool.js';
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
} from '../../src/data/sermaData.js';
import {
  DEFAULT_COMPANY_SETTINGS,
  INITIAL_CLIENTS,
  INITIAL_PRESTATIONS,
  INITIAL_CAISSE_ENTRIES,
  INITIAL_INVOICES,
  INITIAL_OFFERS,
  INITIAL_CAUTIONS,
  INITIAL_FISCAL_ITEMS,
  INITIAL_ARCHIVES,
} from '../../src/data/sermaRafDefaults.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ECOSYSTEM_7_ENTITIES = [
  { slug: 'sb-s-labo', name: 'SB-S LABO', role: 'Laboratoire géotechnique C2 & A3', url: 'https://www.magatteniang-expert.sn/entites/sbs-labo' },
  { slug: 'serma-btp', name: 'SERMA BTP', role: 'Ingénierie, études 3D/BIM & maîtrise d’œuvre', url: 'https://sermabtp.sn' },
  { slug: 'sb-s-group', name: 'SB-S GROUP', role: 'Entreprise générale de construction clé en main', url: 'https://sbs-group.sn' },
  { slug: 'sb-s-logistik', name: 'SB-S LOGISTIK', role: 'Parc engins lourds, grues & transport', url: 'https://www.magatteniang-expert.sn/entites/sbs-logistik' },
  { slug: 'sb-s-industries', name: 'SB-S INDUSTRIES', role: 'Préfabrication béton & centrale BPE 60 m³/h', url: 'https://www.magatteniang-expert.sn/entites/sbs-industries' },
  { slug: 'p2m-showroom', name: 'P2M Showroom', role: 'Carrelage, sanitaire, robinetterie & finitions', url: 'https://www.magatteniang-expert.sn/entites/p2m' },
  { slug: 'pgt-dubai-dakar', name: 'PGT (Dubaï · Dakar)', role: 'Sourcing international & centrale d’achat BTP', url: 'https://www.magatteniang-expert.sn/entites/pgt' },
];

export async function runInitAndSeed() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  await dbQuery(schemaSql);
  console.log('[SERMA DB] Schéma PostgreSQL 17 appliqué avec succès.');

  // 1. Seed des 7 entités de l'Écosystème Magatte NIANG
  for (let i = 0; i < ECOSYSTEM_7_ENTITIES.length; i++) {
    const ent = ECOSYSTEM_7_ENTITIES[i];
    await dbQuery(
      `INSERT INTO serma_entities (entity_slug, name, role, url, status, quota_gb, sort_order, metadata)
       VALUES ($1, $2, $3, $4, 'Actif', 1430, $5, $6::jsonb)
       ON CONFLICT (entity_slug) DO NOTHING`,
      [ent.slug, ent.name, ent.role, ent.url, i + 1, JSON.stringify(ent)]
    );
  }

  // 2. Seed des contenus dynamiques du site SERMA BTP
  const contentEntries = [
    ['company_info', companyInfo],
    ['history_milestones', historyMilestones],
    ['partners', partners],
    ['technical_means', technicalMeans],
    ['services', services],
    ['official_references', officialReferences],
    ['chantier_gallery', chantierGallery],
    ['team_members', teamMembers],
    ['faqs', faqs],
  ];

  for (const [key, payload] of contentEntries) {
    await dbQuery(
      `INSERT INTO serma_site_content (entity_slug, content_key, payload)
       VALUES ('serma-btp', $1, $2::jsonb)
       ON CONFLICT (entity_slug, content_key) DO UPDATE SET payload = EXCLUDED.payload, updated_at = NOW()`,
      [key, JSON.stringify(payload)]
    );
  }

  // 3. Seed des projets & réalisations SERMA BTP
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    const pid = String(p.id || `SERMA-PRJ-${String(i + 1).padStart(3, '0')}`);
    const cover = p.image || (Array.isArray(p.images) ? p.images[0] : '') || '';
    await dbQuery(
      `INSERT INTO serma_projects (id, entity_slug, title, category, client, location, year, summary, cover_url, featured, sort_order, payload)
       VALUES ($1, 'serma-btp', $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb)
       ON CONFLICT (id) DO NOTHING`,
      [
        pid,
        p.title || 'Projet SERMA BTP',
        p.category || 'Ingénierie',
        p.client || '',
        p.location || 'Dakar',
        String(p.year || ''),
        p.description || p.summary || '',
        cover,
        Boolean(p.featured),
        i + 1,
        JSON.stringify(p),
      ]
    );
  }

  // 4. Seed initial du workspace RAF Admin (ne pas écraser si déjà modifié en prod)
  const initialRaf = {
    settings: DEFAULT_COMPANY_SETTINGS,
    clients: INITIAL_CLIENTS,
    prestations: INITIAL_PRESTATIONS,
    caisseEntries: INITIAL_CAISSE_ENTRIES,
    invoices: INITIAL_INVOICES,
    offers: INITIAL_OFFERS,
    cautions: INITIAL_CAUTIONS,
    fiscalItems: INITIAL_FISCAL_ITEMS,
    archives: INITIAL_ARCHIVES,
  };

  await dbQuery(
    `INSERT INTO serma_raf_workspace (entity_slug, payload)
     VALUES ('serma-btp', $1::jsonb)
     ON CONFLICT (entity_slug) DO NOTHING`,
    [JSON.stringify(initialRaf)]
  );

  console.log(
    `[SERMA DB] Seed terminé : ${ECOSYSTEM_7_ENTITIES.length} entités, ${projects.length} projets, ${services.length} services, workspace RAF initialisé.`
  );
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectRun) {
  runInitAndSeed()
    .then(() => closePool())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[SERMA DB] Échec initialisation :', err);
      process.exit(1);
    });
}
