/**
 * Moteur d'impression PDF 1 page A4 & d'export Excel formaté (.xls) pour SERMA BTP (RAF)
 * - Impression via iframe isolée avec @page { size: A4 portrait; margin: 0; }
 *   -> Supprime 100% des en-têtes/pieds navigateur, navbar, footer et logo chatbot.
 *   -> Tient strictement sur 1 seule page A4.
 * - Export Excel stylisé (.xls) lisible nativement dans Microsoft Excel avec mise en forme.
 */

import QRCode from 'qrcode';

const fmt = (val) =>
  `${new Intl.NumberFormat('fr-FR').format(Math.round(Number(val) || 0))} FCFA`;

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Convertit un entier FCFA en toutes lettres (conforme SYSCOHADA Sénégal) */
export function numberToFrenchWords(num) {
  const n = Math.round(Number(num) || 0);
  if (n === 0) return 'zéro';
  const units = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
  const tens = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];

  const under100 = (x) => {
    if (x < 20) return units[x];
    const t = Math.floor(x / 10);
    const u = x % 10;
    if (t === 7 || t === 9) {
      const rem = 10 + u;
      return `${tens[t]}${rem === 11 && t === 7 ? ' et onze' : '-' + units[rem]}`;
    }
    if (u === 0) return t === 8 ? 'quatre-vingts' : tens[t];
    if (u === 1 && t !== 8) return `${tens[t]} et un`;
    return `${tens[t]}-${units[u]}`;
  };

  const under1000 = (x) => {
    const h = Math.floor(x / 100);
    const r = x % 100;
    let res = '';
    if (h === 1) res = 'cent';
    else if (h > 1) res = `${units[h]} cent${r === 0 ? 's' : ''}`;
    if (r > 0) res = res ? `${res} ${under100(r)}` : under100(r);
    return res;
  };

  const parts = [];
  const milliards = Math.floor(n / 1_000_000_000);
  const millions = Math.floor((n % 1_000_000_000) / 1_000_000);
  const milliers = Math.floor((n % 1_000_000) / 1000);
  const reste = n % 1000;

  if (milliards > 0) parts.push(`${under1000(milliards)} milliard${milliards > 1 ? 's' : ''}`);
  if (millions > 0) parts.push(`${under1000(millions)} million${millions > 1 ? 's' : ''}`);
  if (milliers > 0) parts.push(milliers === 1 ? 'mille' : `${under1000(milliers)} mille`);
  if (reste > 0) parts.push(under1000(reste));

  return parts.join(' ').trim();
}

function triggerIframePrint(html) {
  const existing = document.getElementById('serma-clean-print-frame');
  if (existing) existing.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'serma-clean-print-frame';
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.style.visibility = 'hidden';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc) return;
  doc.open();
  doc.write(html);
  doc.close();

  const waitForImages = () => {
    const imgs = Array.from(doc.images || []);
    return Promise.all(
      imgs.map(
        (img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.onload = resolve;
                img.onerror = resolve;
                setTimeout(resolve, 2500);
              })
      )
    );
  };

  waitForImages().then(() => {
    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => iframe.remove(), 1500);
    }, 200);
  });
}

/** Génère un SVG vectoriel QR Code 100 % local (toujours visible en PDF et hors ligne) */
function renderInlineQrSvg(payload, size = 76) {
  try {
    const qr = QRCode.create(payload, { errorCorrectionLevel: 'M' });
    const count = qr.modules.size;
    const data = qr.modules.data;
    const margin = 2;
    const viewBox = count + margin * 2;
    let paths = '';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (data[r * count + c]) {
          paths += `M${c + margin},${r + margin}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${viewBox} ${viewBox}" shape-rendering="crispEdges" style="display:block;border-radius:4px;background:#ffffff;border:1px solid #e2e8f0;"><rect width="${viewBox}" height="${viewBox}" fill="#ffffff"/><path d="${paths}" fill="#0f172a"/></svg>`;
  } catch {
    return '';
  }
}

/** Génère un QR Code d'authenticité scannable en SVG inline (garanti visible en PDF) */
export function buildInvoiceQrHtml(inv, settings, totals) {
  const hasTva = Number(inv?.tvaRate || 0) > 0;
  const taxLabel = hasTva ? 'TTC' : 'HT';
  const payload = [
    `${settings.companyName || 'SERMA BTP'} ${settings.legalForm || 'SARL'}`,
    `${inv.docType || 'Facture'} N° ${inv.id}`,
    `Client: ${inv.clientName}`,
    `Date: ${inv.date}`,
    `Net ${taxLabel}: ${fmt(totals?.netToPay ?? 0)}`,
    `RCCM: ${settings.rccm || ''} | NINEA: ${settings.ninea || ''}`,
  ].join(' | ');
  const qrSvg = renderInlineQrSvg(payload, 76);
  return `<div style="display:flex;align-items:center;gap:10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:7px 10px;">
    ${qrSvg}
    <div style="font-size:8.5px;color:#475569;line-height:1.4;max-width:140px;">
      <div style="font-weight:800;color:#0f172a;font-size:9px;">QR d'authenticité</div>
      <div>Scannez pour vérifier la référence <strong>${esc(inv.id)}</strong> et le montant ${taxLabel} certifié SERMA BTP.</div>
    </div>
  </div>`;
}

/** Génère le cachet + signature officiel SERMA BTP (image réelle par défaut) */
export function buildSermaElectronicStampSvg(settings, docRef = '') {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const fallback = `${origin}/img/serma-cachet-signature.png`;
  const rawSrc = String(settings?.stampImageUrl || '').trim();
  const isSafeImg =
    rawSrc &&
    (/^(https?:\/\/|\/)/i.test(rawSrc) ||
      /^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(rawSrc));
  const stampSrc = isSafeImg ? rawSrc : fallback;
  return `<img src="${esc(stampSrc)}" alt="Cachet et signature SERMA BTP ${esc(docRef)}" style="max-height:118px;max-width:190px;object-fit:contain;display:block;margin-left:auto;" />`;
}

/** Impression propre sur 1 seule page A4 : FACTURE / DEVIS / REÇU DE PAIEMENT */
export function printInvoiceDocument(inv, settings, totals) {
  const origin = window.location.origin;
  const isReceipt = inv.docType === 'Reçu de paiement';
  const hasTva = Number(inv.tvaRate || 0) > 0;
  const taxTag = hasTva ? 'TTC' : 'HT';
  const docLabel =
    inv.docType === 'Devis'
      ? 'Devis estimatif'
      : isReceipt
        ? 'Reçu de paiement'
        : inv.docType === 'Avoir'
          ? 'Facture d’avoir'
          : 'Facture';
  const amountWords = numberToFrenchWords(totals.netToPay);
  const stampHtml = buildSermaElectronicStampSvg(settings, inv.id);
  const rowsHtml = (inv.lines || [])
    .map(
      (l, idx) => `
      <tr style="background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'}">
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#b91c1c;white-space:nowrap;">${esc(l.ref)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;color:#0f172a;">${esc(l.description)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:600;">${esc(l.qty)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right;white-space:nowrap;">${fmt(l.unitPriceHT)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;white-space:nowrap;">${fmt((Number(l.qty) || 0) * (Number(l.unitPriceHT) || 0))}</td>
      </tr>`
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>${esc(inv.docType)}_${esc(inv.id)}_SERMA_BTP</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    html, body { margin: 0; padding: 0; width: 210mm; height: 297mm; font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #fff; overflow: hidden; }
    .page { width: 210mm; height: 297mm; padding: 14mm 15mm 12mm 15mm; display: flex; flex-direction: column; justify-content: space-between; }
    .top-bar { height: 5px; background: linear-gradient(90deg, #b91c1c, #dc2626, #0f172a); margin-bottom: 14px; border-radius: 3px; }
  </style>
</head>
<body>
  <div class="page">
    <div>
      <div class="top-bar"></div>
      <!-- En-tête officiel SERMA BTP (Adresse en haut, sans NINEA) -->
      <div style="display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:12px;border-bottom:2px solid #dc2626;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${origin}/img/LOGO.png" alt="SERMA BTP" style="height:82px;width:auto;object-fit:contain;" />
          <div>
            <div style="font-size:20px;font-weight:900;letter-spacing:-0.02em;color:#0f172a;">${esc(settings.companyName)} <span style="color:#dc2626;">${esc(settings.legalForm)}</span></div>
            <div style="font-size:10px;color:#475569;margin-top:2px;">Bureau d’Études Techniques · Génie Civil (BA), Charpente métallique (CM), BIM 3D &amp; MOE</div>
            <div style="font-size:10.5px;color:#0f172a;font-weight:700;margin-top:3px;">${esc(settings.address)}</div>
            <div style="font-size:9.5px;color:#64748b;margin-top:2px;">Tél : ${esc(settings.phones)} &nbsp;•&nbsp; Email : ${esc(settings.email)}</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="display:inline-block;background:#dc2626;color:#fff;padding:6px 14px;border-radius:6px;font-size:12px;font-weight:900;letter-spacing:0.06em;">
            ${docLabel} N° ${esc(inv.id)}
          </div>
          <div style="font-size:11px;color:#334155;margin-top:6px;"><strong>Date :</strong> ${esc(inv.date)}</div>
          ${inv.dueDate ? `<div style="font-size:11px;color:#64748b;margin-top:2px;"><strong>Échéance :</strong> ${esc(inv.dueDate)}</div>` : ''}
          <div style="font-size:10px;color:#0f172a;margin-top:4px;font-weight:700;">Règlement : ${esc(inv.paymentMethod)}</div>
        </div>
      </div>

      <!-- Bloc Client & Objet -->
      <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:14px;margin-top:14px;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #0f172a;border-radius:8px;padding:10px 12px;">
          <div style="font-size:9px;font-weight:800;letter-spacing:0.1em;color:#64748b;">Client / Maître d’ouvrage</div>
          <div style="font-size:14px;font-weight:900;color:#0f172a;margin-top:4px;">${esc(inv.clientName)}</div>
          <div style="font-size:10px;color:#64748b;margin-top:2px;">Code client : ${esc(inv.clientId)}</div>
        </div>
        <div style="background:#fef2f2;border:1px solid #fecaca;border-left:4px solid #dc2626;border-radius:8px;padding:10px 12px;">
          <div style="font-size:9px;font-weight:800;letter-spacing:0.1em;color:#b91c1c;">Objet du marché / Prestation</div>
          <div style="font-size:12px;font-weight:700;color:#0f172a;margin-top:4px;line-height:1.4;">${esc(inv.projectTitle)}</div>
        </div>
      </div>

      <!-- Tableau des prestations -->
      <table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:11px;border:1px solid #e2e8f0;">
        <thead>
          <tr style="background:#0f172a;color:#ffffff;font-size:10px;letter-spacing:0.06em;">
            <th style="padding:9px 10px;text-align:left;">Réf.</th>
            <th style="padding:9px 10px;text-align:left;">Désignation de la prestation</th>
            <th style="padding:9px 10px;text-align:center;">Qté</th>
            <th style="padding:9px 10px;text-align:right;">PU HT</th>
            <th style="padding:9px 10px;text-align:right;">Montant HT</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <!-- Totaux & Arrêté en toutes lettres -->
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-top:16px;">
        <div style="flex:1;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;font-size:10.5px;line-height:1.5;color:#334155;">
          <div style="font-size:9px;font-weight:800;color:#64748b;margin-bottom:4px;">${isReceipt ? 'Quittance de règlement' : 'Arrêté de la présente pièce'}</div>
          ${isReceipt ? 'Reçu la somme totale de :' : 'Arrêté le présent document à la somme de :'}<br/>
          <strong style="color:#0f172a;text-transform:capitalize;">${esc(amountWords)} francs CFA ${taxTag} (${fmt(totals.netToPay)})</strong>.
        </div>
        <div style="width:248px;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;font-size:11px;">
          <div style="display:flex;justify-content:space-between;padding:7px 12px;border-bottom:1px solid #e2e8f0;">
            <span style="color:#475569;">Total HT</span><strong>${fmt(totals.totalHT)}</strong>
          </div>
          ${
            hasTva
              ? `<div style="display:flex;justify-content:space-between;padding:7px 12px;border-bottom:1px solid #e2e8f0;">
                  <span style="color:#475569;">TVA (${Math.round((inv.tvaRate || 0) * 100)}%)</span><strong>${fmt(totals.tvaAmount)}</strong>
                </div>`
              : `<div style="display:flex;justify-content:space-between;padding:7px 12px;border-bottom:1px solid #e2e8f0;color:#64748b;">
                  <span>TVA (Hors Taxe)</span><strong>Non applicable</strong>
                </div>`
          }
          ${
            totals.brsAmount > 0
              ? `<div style="display:flex;justify-content:space-between;padding:7px 12px;border-bottom:1px solid #e2e8f0;color:#b45309;">
                  <span>Retenue BRS (${Math.round((inv.brsRate || 0) * 100)}%)</span><strong>- ${fmt(totals.brsAmount)}</strong>
                </div>`
              : ''
          }
          <div style="display:flex;justify-content:space-between;padding:10px 12px;background:#dc2626;color:#ffffff;font-size:13px;font-weight:900;">
            <span>${isReceipt ? `Montant reçu (${taxTag})` : `Net à payer (${taxTag})`}</span><span>${fmt(totals.netToPay)}</span>
          </div>
        </div>
      </div>

      <!-- QR Code d'authenticité + Cachet électronique officiel SERMA BTP (sans Bon pour accord) -->
      <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:20px;padding:0 8px;gap:14px;">
        ${buildInvoiceQrHtml(inv, settings, totals)}
        <div style="text-align:right;font-size:10.5px;color:#475569;">
          <div style="font-weight:800;color:#0f172a;">Pour ${esc(settings.companyName)} ${esc(settings.legalForm)}</div>
          <div style="font-size:9.5px;color:#dc2626;font-weight:700;margin-bottom:4px;">La Direction / Service RAF (${esc(settings.rafManager)})</div>
          ${stampHtml}
        </div>
      </div>
    </div>

    <!-- Pied de page : Informations bancaires + NINEA & RCCM uniquement en pied de page -->
    <div style="border-top:2px solid #0f172a;padding-top:8px;font-size:9.2px;color:#334155;">
      <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:6px 10px;margin-bottom:6px;text-align:center;">
        <strong style="color:#0f172a;">Coordonnées bancaires — ${esc(settings.bankName)} :</strong>
        Code Banque <strong>${esc(settings.bankCode)}</strong> &nbsp;|&nbsp;
        Guichet <strong>${esc(settings.branchCode)}</strong> &nbsp;|&nbsp;
        N° Compte <strong>${esc(settings.accountNumber)}</strong> &nbsp;|&nbsp;
        Clé RIB <strong>${esc(settings.ribKey)}</strong>
      </div>
      <div style="text-align:center;color:#64748b;">
        <strong>${esc(settings.companyName)} ${esc(settings.legalForm)}</strong> &nbsp;•&nbsp; RCCM : <strong>${esc(settings.rccm)}</strong> &nbsp;•&nbsp; NINEA : <strong>${esc(settings.ninea)}</strong> &nbsp;•&nbsp; Tél : ${esc(settings.phones)} &nbsp;•&nbsp; ${esc(settings.email)}
      </div>
    </div>
  </div>
</body>
</html>`;

  triggerIframePrint(html);
}

/** Impression propre sur 1 seule page A4 : OFFRE TECHNIQUE & FINANCIÈRE */
export function printOfferDocument(off, settings) {
  const origin = window.location.origin;
  const tvaRate = off.tvaRate !== undefined && off.tvaRate !== null && off.tvaRate !== '' ? Number(off.tvaRate) : 0.18;
  const hasTva = tvaRate > 0;
  const taxTag = hasTva ? 'TTC' : 'HT';
  const tva = Math.round((Number(off.amountHT) || 0) * tvaRate);
  const ttc = (Number(off.amountHT) || 0) + tva;
  const amountWords = numberToFrenchWords(ttc);
  const stampHtml = buildSermaElectronicStampSvg(settings, off.number);

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>OFFRE_${esc(off.number)}_SERMA_BTP</title>
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    html, body { margin: 0; padding: 0; width: 210mm; height: 297mm; font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #fff; overflow: hidden; }
    .page { width: 210mm; height: 297mm; padding: 14mm 16mm 12mm 16mm; display: flex; flex-direction: column; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="page">
    <div>
      <div style="height:5px;background:linear-gradient(90deg,#b91c1c,#dc2626,#0f172a);margin-bottom:14px;border-radius:3px;"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #dc2626;padding-bottom:12px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${origin}/img/LOGO.png" alt="SERMA BTP" style="height:76px;width:auto;object-fit:contain;" />
          <div>
            <div style="font-size:20px;font-weight:900;">${esc(settings.companyName)} <span style="color:#dc2626;">${esc(settings.legalForm)}</span></div>
            <div style="font-size:10px;color:#0f172a;font-weight:700;margin-top:2px;">${esc(settings.address)}</div>
            <div style="font-size:9.5px;color:#64748b;">Tél : ${esc(settings.phones)} • Email : ${esc(settings.email)}</div>
          </div>
        </div>
        <div style="text-align:right;font-size:11px;color:#475569;">
          <div>Dakar, le <strong>${esc(off.date)}</strong></div>
          <div style="color:#dc2626;font-weight:900;font-size:13px;margin-top:2px;">Offre ${esc(off.number)}</div>
        </div>
      </div>

      <div style="margin-top:16px;background:#0f172a;color:#fff;padding:14px 18px;border-radius:10px;border-left:5px solid #dc2626;">
        <div style="font-size:10px;text-transform:;letter-spacing:0.12em;color:#fca5a5;font-weight:800;">Offre Technique &amp; Financière</div>
        <div style="font-size:16px;font-weight:900;margin-top:4px;">Projet : ${esc(off.projectTitle)}</div>
        <div style="font-size:12px;color:#e2e8f0;margin-top:4px;">Client : <strong>${esc(off.clientName)}</strong> &nbsp;•&nbsp; Bureau d’études : <strong>SERMA BTP</strong></div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px;">
        <div style="border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;background:#f8fafc;">
          <div style="font-size:11px;font-weight:900;color:#dc2626;text-transform:;margin-bottom:8px;">I. À la charge de SERMA BTP</div>
          <ul style="margin:0;padding-left:18px;font-size:11.5px;line-height:1.65;color:#1e293b;">
            ${(off.sermaScope || []).map((s) => `<li>${esc(s)}</li>`).join('')}
          </ul>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;background:#ffffff;">
          <div style="font-size:11px;font-weight:900;color:#0f172a;text-transform:;margin-bottom:8px;">II. À la charge du Client</div>
          <ul style="margin:0;padding-left:18px;font-size:11.5px;line-height:1.65;color:#1e293b;">
            ${(off.clientScope || []).map((s) => `<li>${esc(s)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div style="margin-top:16px;border:1px solid #fecaca;background:#fef2f2;border-radius:10px;padding:14px 16px;">
        <div style="font-size:11px;font-weight:900;color:#b91c1c;text-transform:;margin-bottom:8px;">III. Proposition Financière, Délai &amp; validité</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;">
          <div style="font-size:11px;line-height:1.6;color:#334155;">
            <div><strong>Délai de livraison :</strong> ${esc(off.deliveryDelay)}</div>
            <div><strong>Validité de l’offre :</strong> Le présent devis est à prix forfaitaire et engage la responsabilité de SERMA BTP sur un délai de <strong>${esc(off.validityDays)} jours</strong>.</div>
          </div>
          <div style="min-width:220px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:10px 12px;font-size:11px;">
            <div style="display:flex;justify-content:space-between;"><span>Forfait HT :</span><strong>${fmt(off.amountHT)}</strong></div>
            ${
              hasTva
                ? `<div style="display:flex;justify-content:space-between;margin-top:4px;"><span>TVA (${Math.round(tvaRate * 100)}%) :</span><strong>${fmt(tva)}</strong></div>`
                : `<div style="display:flex;justify-content:space-between;margin-top:4px;color:#64748b;"><span>TVA (Hors Taxe) :</span><strong>Non applicable</strong></div>`
            }
            <div style="display:flex;justify-content:space-between;margin-top:6px;padding-top:6px;border-top:1.5px solid #dc2626;color:#dc2626;font-size:13px;font-weight:900;">
              <span>Total ${taxTag} :</span><span>${fmt(ttc)}</span>
            </div>
          </div>
        </div>
        <div style="margin-top:8px;font-size:10.5px;color:#0f172a;">
          Arrêtée la présente offre à la somme de : <strong style="text-transform:capitalize;">${esc(amountWords)} francs CFA ${taxTag}</strong>.
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:10px;">
          <div style="text-align:right;font-size:10px;color:#475569;">
            <div style="font-weight:800;color:#0f172a;">Pour ${esc(settings.companyName)} ${esc(settings.legalForm)}</div>
            ${stampHtml}
          </div>
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;margin-top:22px;padding:0 10px;font-size:11px;">
        <div style="text-align:right;">
          <div style="font-weight:800;">Le Directeur général · ${esc(settings.companyName)} ${esc(settings.legalForm)}</div>
          <div style="color:#dc2626;font-weight:700;font-size:10px;margin-bottom:4px;">${esc(settings.dgName)}</div>
          ${buildSermaElectronicStampSvg(settings, off.number)}
        </div>
      </div>
    </div>

    <div style="border-top:2px solid #0f172a;padding-top:8px;font-size:9.2px;color:#334155;">
      <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;padding:5px 10px;margin-bottom:5px;text-align:center;">
        <strong>Coordonnées bancaires — ${esc(settings.bankName)} :</strong>
        Code Banque <strong>${esc(settings.bankCode)}</strong> &nbsp;|&nbsp;
        Guichet <strong>${esc(settings.branchCode)}</strong> &nbsp;|&nbsp;
        N° Compte <strong>${esc(settings.accountNumber)}</strong> &nbsp;|&nbsp;
        Clé RIB <strong>${esc(settings.ribKey)}</strong>
      </div>
      <div style="text-align:center;color:#64748b;">
        <strong>${esc(settings.companyName)} ${esc(settings.legalForm)}</strong> • RCCM : <strong>${esc(settings.rccm)}</strong> • NINEA : <strong>${esc(settings.ninea)}</strong> • Tél : ${esc(settings.phones)} • Email : ${esc(settings.email)}
      </div>
    </div>
  </div>
</body>
</html>`;

  triggerIframePrint(html);
}

/** Export Excel stylisé (.xls) ouvrable directement avec mise en forme dans Microsoft Excel */
export function exportStyledExcel(filename, sheetTitle, subtitle, headers, rows, totalsRow = null) {
  const thHtml = headers
    .map(
      (h) =>
        `<th style="background:#0f172a;color:#ffffff;font-weight:bold;padding:8px 10px;border:1px solid #cbd5e1;text-align:left;font-size:11pt;">${esc(h)}</th>`
    )
    .join('');

  const bodyHtml = rows
    .map(
      (r, idx) =>
        `<tr style="background:${idx % 2 === 1 ? '#f8fafc' : '#ffffff'};">${r
          .map(
            (cell) =>
              `<td style="padding:6px 10px;border:1px solid #cbd5e1;font-size:10.5pt;">${esc(cell)}</td>`
          )
          .join('')}</tr>`
    )
    .join('');

  const footHtml = totalsRow
    ? `<tr style="background:#fef2f2;font-weight:bold;color:#b91c1c;">${totalsRow
        .map(
          (cell) =>
            `<td style="padding:8px 10px;border:1.5px solid #dc2626;font-size:11pt;">${esc(cell)}</td>`
        )
        .join('')}</tr>`
    : '';

  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="UTF-8" /></head>
<body style="font-family:Calibri,Arial,sans-serif;">
  <table>
    <tr><td colspan="${headers.length}" style="background:#dc2626;color:#ffffff;font-size:14pt;font-weight:bold;padding:10px;">SERMA BTP SARL - ${esc(sheetTitle)}</td></tr>
    <tr><td colspan="${headers.length}" style="background:#f1f5f9;color:#334155;font-size:10pt;padding:6px 10px;">${esc(subtitle)}</td></tr>
    <tr><td colspan="${headers.length}" style="height:8px;"></td></tr>
    <thead><tr>${thHtml}</tr></thead>
    <tbody>${bodyHtml}${footHtml}</tbody>
  </table>
</body>
</html>`;

  const blob = new Blob(['\uFEFF' + html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.xls') ? filename : `${filename}.xls`;
  a.click();
  URL.revokeObjectURL(url);
}
