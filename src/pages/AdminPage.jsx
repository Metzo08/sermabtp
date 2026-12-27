import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import QRCode from 'qrcode';
import {
  LayoutDashboard,
  Wallet,
  FileText,
  FileSignature,
  ShieldCheck,
  Users,
  FolderArchive,
  Settings,
  Plus,
  Pencil,
  Trash2,
  Download,
  Share2,
  Printer,
  CheckCircle2,
  LogOut,
  Lock,
  Search,
  Building2,
  Upload,
  X,
  TrendingUp,
  AlertTriangle,
  Copy,
  Check,
  Mail,
  MessageCircle,
  Calculator,
  ArrowRightCircle,
  FileCheck2,
} from 'lucide-react';
import {
  MONTHS_2026,
  ECOSYSTEM_ENTITIES,
  DEFAULT_COMPANY_SETTINGS,
  INITIAL_CLIENTS,
  INITIAL_PRESTATIONS,
  INITIAL_CAISSE_ENTRIES,
  INITIAL_INVOICES,
  INITIAL_OFFERS,
  INITIAL_CAUTIONS,
  INITIAL_FISCAL_ITEMS,
  INITIAL_ARCHIVES,
} from '../data/sermaRafDefaults';
import {
  numberToFrenchWords,
  printInvoiceDocument,
  printOfferDocument,
  exportStyledExcel,
  buildSermaElectronicStampSvg,
  buildInvoiceQrHtml,
} from '../utils/rafDocumentExport';

const STORAGE_KEY = 'serma_btp_raf_workspace_v2';

function sanitizeStoredText(val) {
  if (typeof val !== 'string') return val;
  return val
    .replace(/\s+[—–-]\s+/g, ' · ')
    .replace(/—/g, ' · ')
    .replace(/FACTURE /g, 'Facture ')
    .replace(/DEVIS /g, 'Devis ')
    .replace(/Facturation & Décomptes/g, 'Facturation & décomptes')
    .replace(/Offres & Marchés 2026/g, 'Offres & marchés 2026')
    .replace(/Comptabilité & Trésorerie/g, 'Comptabilité & trésorerie')
    .replace(/Cautions & Contrats/g, 'Cautions & contrats')
    .replace(/Fiscalité & Institutionnel/g, 'Fiscalité & institutionnel')
    .replace(/Offre Technique & Financière/g, 'Offre technique & financière')
    .replace(/Journal de Caisse/g, 'Journal de caisse')
    .replace(/Classeur Facturation, Base Clients & Chiffre d’Affaires/g, 'Classeur facturation, base clients & chiffre d’affaires')
    .replace(/Dossier Caution Bancaire/g, 'Dossier caution bancaire')
    .replace(/Direction Générale/g, 'Direction générale');
}

function sanitizeDeep(obj) {
  if (typeof obj === 'string') return sanitizeStoredText(obj);
  if (Array.isArray(obj)) return obj.map(sanitizeDeep);
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      // Ne jamais toucher aux data URLs ni aux clés techniques/dates/codes
      if (k === 'fileDataUrl' || k === 'date' || k === 'dueDate' || k === 'issueDate' || k === 'releaseDate' || k === 'id' || k === 'rccm' || k === 'fileName') {
        out[k] = v;
      } else {
        out[k] = sanitizeDeep(v);
      }
    }
    return out;
  }
  return obj;
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('serma_btp_raf_workspace_v1');
    if (raw) return sanitizeDeep(JSON.parse(raw));
  } catch {
    // ignore
  }
  return null;
}

const formatFCFA = (val) =>
  `${new Intl.NumberFormat('fr-FR').format(Math.round(Number(val) || 0))} FCFA`;

function evaluateCellFormula(rawInput) {
  const s = String(rawInput ?? '').trim();
  if (!s) return { value: 0, display: '0', isFormula: false };
  if (!s.startsWith('=')) {
    const num = Number(s.replace(/\s+/g, '').replace(',', '.'));
    if (!Number.isNaN(num)) return { value: num, display: num.toLocaleString('fr-FR'), isFormula: false };
    return { value: 0, display: s, isFormula: false };
  }
  try {
    let expr = s.slice(1).trim().replace(/,/g, '.');
    expr = expr.replace(/(?:SOMME|SUM)\(([^)]+)\)/gi, (_, args) => {
      const nums = args.split(/[;+]/).map((n) => Number(n.trim()) || 0);
      return String(nums.reduce((a, b) => a + b, 0));
    });
    expr = expr.replace(/(?:MOYENNE|AVG|AVERAGE)\(([^)]+)\)/gi, (_, args) => {
      const nums = args.split(/[;]/).map((n) => Number(n.trim())).filter((n) => !Number.isNaN(n));
      return nums.length ? String(nums.reduce((a, b) => a + b, 0) / nums.length) : '0';
    });
    if (!/^[0-9+\-*/().\s]+$/.test(expr)) return { value: 0, display: 'Err', isFormula: true, error: true };
    const val = Function(`"use strict"; return (${expr});`)();
    if (typeof val !== 'number' || !Number.isFinite(val)) return { value: 0, display: 'Err', isFormula: true, error: true };
    const rounded = Math.round(val * 100) / 100;
    return { value: rounded, display: rounded.toLocaleString('fr-FR'), isFormula: true };
  } catch {
    return { value: 0, display: 'Err', isFormula: true, error: true };
  }
}

function calcInvoiceTotals(inv) {
  const totalHT = (inv.lines || []).reduce(
    (sum, l) => sum + (Number(l.qty) || 0) * (Number(l.unitPriceHT) || 0),
    0
  );
  const tvaAmount = Math.round(totalHT * (Number(inv.tvaRate) || 0));
  const brsAmount = Math.round(totalHT * (Number(inv.brsRate) || 0));
  const totalTTC = totalHT + tvaAmount;
  const netToPay = totalTTC - brsAmount;
  return { totalHT, tvaAmount, brsAmount, totalTTC, netToPay };
}

export default function AdminPage() {
  const saved = useMemo(() => loadSavedState(), []);

  // Authentification RAF / DG
  const [authUser, setAuthUser] = useState(() => {
    try {
      const s = sessionStorage.getItem('serma_raf_session');
      return s ? JSON.parse(s) : null;
    } catch {
      return null;
    }
  });
  const [loginProfile, setLoginProfile] = useState('raf');
  const [loginCode, setLoginCode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [pending2faToken, setPending2faToken] = useState('');
  const [setup2faRequired, setSetup2faRequired] = useState(false);
  const [manual2faSecret, setManual2faSecret] = useState('');
  const [qr2faDataUrl, setQr2faDataUrl] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [recoveryCodes, setRecoveryCodes] = useState(null);

  useEffect(() => {
    fetch('/api/admin/auth/me')
      .then((r) => r.json())
      .then((d) => {
        if (d.authenticated && d.user) {
          setAuthUser(d.user);
        } else {
          setAuthUser(null);
          sessionStorage.removeItem('serma_raf_session');
        }
      })
      .catch(() => {});
  }, []);

  // Navigation & Notifications & Confirmation Suppression
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // { label, detail, onConfirm }

  // Données persistées
  const [settings, setSettings] = useState(saved?.settings || DEFAULT_COMPANY_SETTINGS);
  const [clients, setClients] = useState(saved?.clients || INITIAL_CLIENTS);
  const [prestations, setPrestations] = useState(saved?.prestations || INITIAL_PRESTATIONS);
  const [caisseEntries, setCaisseEntries] = useState(saved?.caisseEntries || INITIAL_CAISSE_ENTRIES);
  const [invoices, setInvoices] = useState(saved?.invoices || INITIAL_INVOICES);
  const [offers, setOffers] = useState(saved?.offers || INITIAL_OFFERS);
  const [cautions, setCautions] = useState(saved?.cautions || INITIAL_CAUTIONS);
  const [fiscalItems, setFiscalItems] = useState(saved?.fiscalItems || INITIAL_FISCAL_ITEMS);
  const [archives, setArchives] = useState(saved?.archives || INITIAL_ARCHIVES);

  // ==================== ÉTATS CRUD ====================
  // 1. Caisse 2026
  const [selectedMonth, setSelectedMonth] = useState('JAN');
  const [editingCaisseId, setEditingCaisseId] = useState(null);
  const [caisseForm, setCaisseForm] = useState({
    date: '2026-01-28',
    label: '',
    encaissement: '',
    decaissement: '',
    note: '',
  });

  // 2. Factures & devis
  const [previewInvoice, setPreviewInvoice] = useState(null);
  const [showInvoiceForm, setShowInvoiceForm] = useState(false);
  const [editingInvoiceId, setEditingInvoiceId] = useState(null);
  const emptyInvoiceForm = {
    docType: 'Facture',
    clientId: INITIAL_CLIENTS[0].id,
    projectTitle: '',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    paymentMethod: 'Virement',
    brsRate: 0,
    tvaRate: 0.18,
    status: 'En attente',
    lines: [{ ref: 'M0001', description: INITIAL_PRESTATIONS[0].description, qty: 1, unitPriceHT: INITIAL_PRESTATIONS[0].priceHT }],
  };
  const [invoiceForm, setInvoiceForm] = useState(emptyInvoiceForm);

  // 3. Offres BTP
  const [previewOffer, setPreviewOffer] = useState(null);
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [editingOfferId, setEditingOfferId] = useState(null);
  const emptyOfferForm = {
    number: 'N°008/2026',
    date: new Date().toISOString().split('T')[0],
    clientName: 'SONATEL',
    projectTitle: '',
    amountHT: 6500000,
    tvaRate: 0.18,
    deliveryDelay: '15 jours',
    validityDays: 30,
    status: 'En cours',
    sermaScopeText: 'Plan de coffrage\nPlan de ferraillage\nPlan de charpente\nDétails d’assemblage\nDossier de consultation d’entreprise (DCE)',
    clientScopeText: 'Mise à disposition du rapport de sol\nBureau de contrôle technique',
  };
  const [offerForm, setOfferForm] = useState(emptyOfferForm);

  // 4. Cautions & fiscalité
  const [editingCautionId, setEditingCautionId] = useState(null);
  const emptyCautionForm = {
    marketRef: '',
    clientName: '',
    type: 'Caution de bonne exécution (5%)',
    bank: 'Banque Islamique du Sénégal (BIS)',
    amount: '',
    issueDate: new Date().toISOString().split('T')[0],
    releaseDate: '',
    status: 'Active',
  };
  const [cautionForm, setCautionForm] = useState(emptyCautionForm);

  const [editingFiscalId, setEditingFiscalId] = useState(null);
  const emptyFiscalForm = {
    obligation: '',
    period: 'Mars 2026',
    dueDate: new Date().toISOString().split('T')[0],
    amount: '',
    status: 'À déclarer',
  };
  const [fiscalForm, setFiscalForm] = useState(emptyFiscalForm);

  // 5. Clients & prestations
  const [editingClientId, setEditingClientId] = useState(null);
  const emptyClientForm = {
    type: 'Professionnel',
    name: '',
    address: '',
    city: 'Dakar',
    phone: '',
    email: '',
    remarks: '',
  };
  const [clientForm, setClientForm] = useState(emptyClientForm);

  const [editingPrestationRef, setEditingPrestationRef] = useState(null);
  const emptyPrestationForm = {
    description: '',
    priceHT: '',
    tvaRate: 0.18,
    costHT: '',
    remarks: '',
  };
  const [prestationForm, setPrestationForm] = useState(emptyPrestationForm);

  // 6. Archives & partage Inter-Entités
  const [archiveSearch, setArchiveSearch] = useState('');
  const [archiveFolderFilter, setArchiveFolderFilter] = useState('Tous');
  const [shareModalDoc, setShareModalDoc] = useState(null);
  const [shareEntities, setShareEntities] = useState([]);
  const [shareNote, setShareNote] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [editingArchiveId, setEditingArchiveId] = useState(null);
  const emptyArchiveForm = {
    title: '',
    folder: 'Offres & marchés 2026',
    category: 'Dossier marché',
    fileName: '',
    fileSize: '',
    notes: '',
    fileDataUrl: null,
  };
  const [archiveForm, setArchiveForm] = useState(emptyArchiveForm);

  // Sauvegarde automatique locale + synchronisation serveur SERMA Backend (port 5005)
  useEffect(() => {
    const snapshot = {
      settings,
      clients,
      prestations,
      caisseEntries,
      invoices,
      offers,
      cautions,
      fiscalItems,
      archives,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // ignore
    }
    const timer = setTimeout(() => {
      fetch('/api/raf-workspace', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(snapshot),
      }).catch(() => {
        // backend hors-ligne : localStorage reste la source active
      });
    }, 600);
    return () => clearTimeout(timer);
  }, [settings, clients, prestations, caisseEntries, invoices, offers, cautions, fiscalItems, archives]);

  const getOverdueDays = (inv) => {
    if (!inv || inv.status === 'Payée' || inv.docType === 'Devis' || inv.docType === 'Avoir') return 0;
    const refDateStr = inv.dueDate || inv.date;
    if (!refDateStr) return 0;
    const d = new Date(refDateStr);
    if (Number.isNaN(d.getTime())) return 0;
    const threshold = inv.dueDate ? d.getTime() : d.getTime() + 15 * 86400000;
    const diff = Math.floor((Date.now() - threshold) / 86400000);
    return diff > 0 ? diff : 0;
  };

  const issueCreditNote = (inv) => {
    const num = `AVO-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`;
    const creditNote = {
      ...inv,
      id: num,
      docType: 'Avoir',
      date: new Date().toISOString().slice(0, 10),
      dueDate: '',
      status: 'Payée',
      projectTitle: `Avoir sur ${inv.docType} ${inv.id} · ${inv.projectTitle}`,
      lines: (inv.lines || []).map((l) => ({
        ...l,
        unitPriceHT: -Math.abs(Number(l.unitPriceHT) || 0),
      })),
    };
    setInvoices((prev) => [creditNote, ...prev]);
    archiveInvoiceQuick(creditNote);
    notify(`Facture d'avoir SYSCOHADA ${num} émise et archivée.`);
  };

  const sendInvoiceReminder = (inv, channel = 'whatsapp') => {
    const t = calcInvoiceTotals(inv);
    const cli = clients.find((c) => c.id === inv.clientId || c.name === inv.clientName);
    const overdue = getOverdueDays(inv);
    const msg = [
      `Bonjour ${inv.clientName},`,
      `Sauf erreur ou omission de notre part, la ${inv.docType} N° ${inv.id} (${inv.projectTitle}) d'un montant net de ${formatFCFA(t.netToPay)} reste en attente de règlement${overdue > 0 ? ` (échéance dépassée de ${overdue} jour(s))` : ''}.`,
      `Coordonnées bancaires ${settings.bankName} : Code ${settings.bankCode} | Guichet ${settings.branchCode} | Compte ${settings.accountNumber} | Clé RIB ${settings.ribKey}.`,
      `Merci de votre aimable diligence.\n${settings.rafManager} · Service RAF ${settings.companyName} ${settings.legalForm} (${settings.phones})`,
    ].join('\n\n');

    if (channel === 'email') {
      const targetEmail = cli?.email || '';
      window.open(
        `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(`[Relance] ${inv.docType} ${inv.id} — ${settings.companyName}`)}&body=${encodeURIComponent(msg)}`,
        '_blank'
      );
      notify(`Relance e-mail préparée pour ${inv.clientName}.`);
    } else {
      let digits = String(cli?.mobile || cli?.phone || '').replace(/[^\d]/g, '');
      if (digits.length === 9 && /^(70|75|76|77|78)/.test(digits)) digits = `221${digits}`;
      const url = digits
        ? `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`
        : `https://wa.me/?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      notify(`Relance WhatsApp ouverte pour ${inv.clientName}.`);
    }
  };

  const exportFullGedBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      source: 'SERMA BTP SARL — RAF & Archives (compatible GED MNDA 10 To)',
      retentionOhadaYears: 10,
      settings,
      clients,
      prestations,
      caisseEntries,
      invoices,
      offers,
      cautions,
      fiscalItems,
      archives,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SERMA_BTP_Sauvegarde_GED_MNDA_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Sauvegarde complète GED / MNDA (.json) téléchargée.');
  };

  const importFullGedBackup = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (data.settings) setSettings(data.settings);
        if (Array.isArray(data.clients)) setClients(data.clients);
        if (Array.isArray(data.prestations)) setPrestations(data.prestations);
        if (Array.isArray(data.caisseEntries)) setCaisseEntries(data.caisseEntries);
        if (Array.isArray(data.invoices)) setInvoices(data.invoices);
        if (Array.isArray(data.offers)) setOffers(data.offers);
        if (Array.isArray(data.cautions)) setCautions(data.cautions);
        if (Array.isArray(data.fiscalItems)) setFiscalItems(data.fiscalItems);
        if (Array.isArray(data.archives)) setArchives(data.archives);
        notify('Sauvegarde GED / MNDA restaurée avec succès.');
      } catch {
        notify('Fichier de sauvegarde JSON invalide.');
      }
    };
    reader.readAsText(f);
  };

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  /** Ouvre systématiquement la popup Oui / Non avant toute suppression */
  const requestDelete = (label, detail, onConfirm) => {
    setDeleteConfirm({ label, detail, onConfirm });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirm?.onConfirm) {
      deleteConfirm.onConfirm();
    }
    setDeleteConfirm(null);
  };

  // Connexion sécurisée (Hash scrypt serveur + 2FA TOTP Authenticator)
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      if (!pending2faToken) {
        const res = await fetch('/api/admin/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile: loginProfile, password: loginCode }),
        });
        const data = await res.json();
        if (!res.ok) {
          setLoginError(data.error || 'Mot de passe incorrect.');
          return;
        }
        if (!data.requires2fa && data.user) {
          setAuthUser(data.user);
          sessionStorage.setItem('serma_raf_session', JSON.stringify(data.user));
          setPending2faToken('');
          setTotpCode('');
          setLoginCode('');
          return;
        }
        setPending2faToken(data.pendingToken);
        setSetup2faRequired(Boolean(data.setupRequired));
        if (data.setupRequired && data.otpauthUrl) {
          setManual2faSecret(data.manualSecret || '');
          const qr = await QRCode.toDataURL(data.otpauthUrl, { width: 200, margin: 1 });
          setQr2faDataUrl(qr);
        }
      } else {
        const res = await fetch('/api/admin/auth/verify-2fa', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pendingToken: pending2faToken, code: totpCode.trim() }),
        });
        const data = await res.json();
        if (!res.ok) {
          setLoginError(data.error || 'Code 2FA invalide.');
          return;
        }
        if (Array.isArray(data.recoveryCodes) && data.recoveryCodes.length > 0) {
          setRecoveryCodes({ codes: data.recoveryCodes, user: data.user });
        } else {
          setAuthUser(data.user);
          sessionStorage.setItem('serma_raf_session', JSON.stringify(data.user));
        }
        setPending2faToken('');
        setTotpCode('');
        setLoginCode('');
      }
    } catch {
      setLoginError('Impossible de joindre le serveur d’authentification.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth/logout', { method: 'POST' }).catch(() => {});
    setAuthUser(null);
    setPending2faToken('');
    setTotpCode('');
    setLoginCode('');
    sessionStorage.removeItem('serma_raf_session');
  };

  // Calculs Caisse 2026 (report automatique de solde de JAN à DEC)
  const caisseByMonth = useMemo(() => {
    let runningBalance = 0;
    const map = {};
    for (const m of MONTHS_2026) {
      const monthOpening = runningBalance;
      const entries = caisseEntries
        .filter((e) => e.month === m.code)
        .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
      let totalIn = 0;
      let totalOut = 0;
      const rows = entries.map((e) => {
        const enc = Number(e.encaissement) || 0;
        const dec = Number(e.decaissement) || 0;
        totalIn += enc;
        totalOut += dec;
        runningBalance = runningBalance + enc - dec;
        return { ...e, solde: runningBalance };
      });
      map[m.code] = {
        opening: monthOpening,
        rows,
        totalIn,
        totalOut,
        closing: runningBalance,
      };
    }
    return { map, currentBalance: runningBalance };
  }, [caisseEntries]);

  // Calculs Chiffre d'affaires mensuel
  const monthlyRevenue = useMemo(() => {
    const byMonth = MONTHS_2026.map((m) => ({ ...m, ht: 0, ttc: 0, count: 0 }));
    invoices
      .filter((inv) => inv.docType === 'Facture')
      .forEach((inv) => {
        const monthIdx = inv.date ? new Date(inv.date).getMonth() : 0;
        if (byMonth[monthIdx]) {
          const t = calcInvoiceTotals(inv);
          byMonth[monthIdx].ht += t.totalHT;
          byMonth[monthIdx].ttc += t.totalTTC;
          byMonth[monthIdx].count += 1;
        }
      });
    return byMonth;
  }, [invoices]);

  const totalCAHT = monthlyRevenue.reduce((s, m) => s + m.ht, 0);
  const totalCATTC = monthlyRevenue.reduce((s, m) => s + m.ttc, 0);
  const totalPaidTTC = invoices
    .filter((i) => i.docType === 'Facture' && i.status === 'Payée')
    .reduce((s, i) => s + calcInvoiceTotals(i).netToPay, 0);
  const totalPendingTTC = invoices
    .filter((i) => i.docType === 'Facture' && i.status !== 'Payée')
    .reduce((s, i) => s + calcInvoiceTotals(i).netToPay, 0);
  const totalCautions = cautions.reduce((s, c) => s + (Number(c.amount) || 0), 0);
  const devisList = invoices.filter((i) => i.docType === 'Devis');
  const totalDevisNonComptaTTC = devisList.reduce((s, i) => s + calcInvoiceTotals(i).totalTTC, 0);
  const totalChargesCaisse = caisseEntries.reduce((s, e) => s + (Number(e.decaissement) || 0), 0);
  const estimatedGrossMargin = totalCAHT - totalChargesCaisse;

  // Suivi journalier avec calculs dans les cellules (SERMA BTP)
  const [dailyRows, setDailyRows] = useState(() => {
    try {
      const raw = localStorage.getItem('serma_btp_daily_calc_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch { /* ignore */ }
    return [
      { id: 'sd-1', date: new Date().toISOString().slice(0, 10), chantier: 'Atelier charpente Rufisque', label: 'Acier IPE / HEA (tonnes)', qtyExpr: '=2.5+1.5', unitCostExpr: '=850000', note: 'Charpente hangar' },
      { id: 'sd-2', date: new Date().toISOString().slice(0, 10), chantier: 'Bureau d’études Dakar', label: 'Heures ingénierie structure & BIM', qtyExpr: '=8*3', unitCostExpr: '=25000', note: 'Notes de calcul Eurocodes' },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('serma_btp_daily_calc_v1', JSON.stringify(dailyRows));
    } catch { /* ignore */ }
  }, [dailyRows]);

  const convertDevisToInvoice = (devis) => {
    const year = new Date().getFullYear();
    const facCount = invoices.filter((i) => i.docType === 'Facture').length + 1;
    const nextId = `FAC-${year}-${String(facCount).padStart(4, '0')}`;
    const newInvoice = {
      ...devis,
      id: nextId,
      docType: 'Facture',
      date: new Date().toISOString().slice(0, 10),
      status: 'En attente',
      convertedFromDevis: devis.id,
    };
    setInvoices((prev) => [
      newInvoice,
      ...prev.map((x) => (x.id === devis.id ? { ...x, status: 'Validé → Facturé' } : x)),
    ]);
    notify(`Devis ${devis.id} validé et converti en Facture comptabilisée ${nextId}.`);
  };

  const printDeliveryNote = (inv) => {
    const bsNum = String(inv.id || 'FAC').replace(/^(FAC|F)/i, 'BS');
    const dateStr = new Date().toLocaleDateString('fr-FR');
    const rowsHtml = (inv.lines || [])
      .map(
        (l, idx) =>
          `<tr><td style="padding:8px;border:1px solid #cbd5e1;text-align:center">${idx + 1}</td><td style="padding:8px;border:1px solid #cbd5e1">${l.description || ''}</td><td style="padding:8px;border:1px solid #cbd5e1;text-align:center;font-weight:700">${Number(l.qty) || 0}</td><td style="padding:8px;border:1px solid #cbd5e1">Conforme</td></tr>`
      )
      .join('');
    const win = window.open('', '_blank', 'width=900,height=720');
    if (!win) return;
    win.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"/><title>Bon de sortie ${bsNum}</title></head><body style="font-family:Segoe UI,Arial,sans-serif;color:#0f172a;padding:32px;max-width:820px;margin:0 auto">
      <div style="display:flex;justify-content:space-between;border-bottom:3px solid #dc2626;padding-bottom:14px;margin-bottom:20px">
        <div><h1 style="margin:0;font-size:20px;color:#0f172a">${settings.companyName} ${settings.legalForm}</h1><p style="margin:4px 0 0;font-size:12px;color:#475569">RCCM ${settings.rccm} · NINEA ${settings.ninea}<br/>${settings.phones} · ${settings.email}</p></div>
        <div style="text-align:right"><div style="font-size:18px;font-weight:800;color:#dc2626">BON DE SORTIE / LIVRAISON</div><div style="font-size:13px;font-weight:700;margin-top:4px">N° ${bsNum}</div><div style="font-size:12px;color:#475569">Réf. facture : ${inv.id} · Date : ${dateStr}</div></div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px 16px;margin-bottom:18px;font-size:13px">
        <strong>Client :</strong> ${inv.clientName || ''} &nbsp;|&nbsp; <strong>Projet / Chantier :</strong> ${inv.projectTitle || 'Prestation SERMA BTP'}
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:24px">
        <thead><tr style="background:#0f172a;color:#fff"><th style="padding:9px;border:1px solid #0f172a">#</th><th style="padding:9px;border:1px solid #0f172a;text-align:left">Désignation des ouvrages / livrables</th><th style="padding:9px;border:1px solid #0f172a">Quantité</th><th style="padding:9px;border:1px solid #0f172a">Observations</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-top:28px;font-size:12px">
        <div style="border:1px solid #cbd5e1;border-radius:8px;padding:12px;min-height:84px"><strong>Responsable Atelier / Études</strong><br/><span style="color:#64748b">Nom &amp; visa</span></div>
        <div style="border:1px solid #cbd5e1;border-radius:8px;padding:12px;min-height:84px"><strong>Transport / Livreur</strong><br/><span style="color:#64748b">Immatriculation &amp; signature</span></div>
        <div style="border:1px solid #cbd5e1;border-radius:8px;padding:12px;min-height:84px"><strong>Client / Réceptionnaire</strong><br/><span style="color:#64748b">Bon pour réception conforme</span></div>
      </div>
      <div style="margin-top:24px;text-align:right"><button onclick="window.print()" style="padding:10px 18px;background:#dc2626;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer">Imprimer le Bon de sortie</button></div>
    </body></html>`);
    win.document.close();
  };

  // ==================== HANDLERS CRUD ====================
  // CAISSE
  const handleSubmitCaisse = (e) => {
    e.preventDefault();
    if (!caisseForm.label.trim()) return;
    if (editingCaisseId) {
      setCaisseEntries((prev) =>
        prev.map((row) =>
          row.id === editingCaisseId
            ? {
                ...row,
                date: caisseForm.date,
                label: caisseForm.label.trim(),
                encaissement: Number(caisseForm.encaissement) || 0,
                decaissement: Number(caisseForm.decaissement) || 0,
                note: caisseForm.note.trim(),
              }
            : row
        )
      );
      setEditingCaisseId(null);
      notify('Opération de caisse modifiée.');
    } else {
      const item = {
        id: `CS-${Date.now()}`,
        month: selectedMonth,
        date: caisseForm.date || new Date().toISOString().split('T')[0],
        label: caisseForm.label.trim(),
        encaissement: Number(caisseForm.encaissement) || 0,
        decaissement: Number(caisseForm.decaissement) || 0,
        note: caisseForm.note.trim(),
      };
      setCaisseEntries((prev) => [...prev, item]);
      notify(`Opération enregistrée dans le journal de caisse (${selectedMonth} 2026).`);
    }
    setCaisseForm({ date: caisseForm.date, label: '', encaissement: '', decaissement: '', note: '' });
  };

  // FACTURES / DEVIS
  const handleSubmitInvoice = (e) => {
    e.preventDefault();
    const client = clients.find((c) => c.id === invoiceForm.clientId) || clients[0];
    if (editingInvoiceId) {
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.id === editingInvoiceId
            ? { ...invoiceForm, id: editingInvoiceId, clientName: client?.name || inv.clientName }
            : inv
        )
      );
      notify(`Pièce ${editingInvoiceId} modifiée avec succès.`);
      setEditingInvoiceId(null);
    } else {
      const prefix = invoiceForm.docType === 'Devis' ? 'D' : invoiceForm.docType === 'Reçu de paiement' ? 'R' : 'F';
      const count = invoices.filter((i) => i.docType === invoiceForm.docType).length + 1;
      const id = `${prefix}${String(count).padStart(5, '0')}`;
      setInvoices((prev) => [{ ...invoiceForm, id, clientName: client?.name || 'Client' }, ...prev]);
      notify(`${invoiceForm.docType} ${id} créée avec succès.`);
    }
    setShowInvoiceForm(false);
    setInvoiceForm(emptyInvoiceForm);
  };

  const startEditInvoice = (inv) => {
    setEditingInvoiceId(inv.id);
    setInvoiceForm({ ...inv, lines: inv.lines.map((l) => ({ ...l })) });
    setShowInvoiceForm(true);
  };

  const archiveInvoiceQuick = (inv) => {
    const totals = calcInvoiceTotals(inv);
    const arc = {
      id: `ARC-${Date.now()}`,
      title: `${inv.docType} ${inv.id} - ${inv.clientName} (${inv.projectTitle || 'Prestation BTP'})`,
      folder: 'Facturation & décomptes',
      category: 'Factures & devis',
      fileName: `${inv.docType}_${inv.id}_${inv.clientName.replace(/\s+/g, '_')}.pdf`,
      fileSize: 'Généré RAF',
      date: inv.date,
      author: authUser?.name || 'Fatoumata BALDÉ',
      sharedWith: ['dg-magatte'],
      shareNote: `Montant Net TTC : ${formatFCFA(totals.netToPay)} · Statut : ${inv.status}`,
      notes: `Client : ${inv.clientName} | Mode : ${inv.paymentMethod} | Net à payer : ${formatFCFA(totals.netToPay)}`,
    };
    setArchives((prev) => [arc, ...prev]);
    notify(`${inv.docType} ${inv.id} archivée dans le coffre-fort.`);
  };

  // OFFRES BTP
  const handleSubmitOffer = (e) => {
    e.preventDefault();
    if (!offerForm.projectTitle.trim()) return;
    const payload = {
      number: offerForm.number,
      date: offerForm.date,
      clientName: offerForm.clientName,
      projectTitle: offerForm.projectTitle.trim(),
      amountHT: Number(offerForm.amountHT) || 0,
      tvaRate: offerForm.tvaRate !== '' && offerForm.tvaRate !== undefined ? Number(offerForm.tvaRate) : 0.18,
      deliveryDelay: offerForm.deliveryDelay,
      validityDays: Number(offerForm.validityDays) || 30,
      status: offerForm.status,
      sermaScope: offerForm.sermaScopeText.split('\n').map((s) => s.trim()).filter(Boolean),
      clientScope: offerForm.clientScopeText.split('\n').map((s) => s.trim()).filter(Boolean),
    };
    if (editingOfferId) {
      setOffers((prev) => prev.map((o) => (o.id === editingOfferId ? { ...payload, id: editingOfferId } : o)));
      notify(`Offre ${payload.number} modifiée.`);
      setEditingOfferId(null);
    } else {
      setOffers((prev) => [{ ...payload, id: `OFF-${Date.now()}` }, ...prev]);
      notify(`Offre ${payload.number} créée.`);
    }
    setShowOfferForm(false);
    setOfferForm(emptyOfferForm);
  };

  const startEditOffer = (off) => {
    setEditingOfferId(off.id);
    setOfferForm({
      ...off,
      sermaScopeText: (off.sermaScope || []).join('\n'),
      clientScopeText: (off.clientScope || []).join('\n'),
    });
    setShowOfferForm(true);
  };

  // CAUTIONS
  const handleSubmitCaution = (e) => {
    e.preventDefault();
    if (!cautionForm.marketRef.trim()) return;
    if (editingCautionId) {
      setCautions((prev) =>
        prev.map((c) =>
          c.id === editingCautionId ? { ...cautionForm, id: editingCautionId, amount: Number(cautionForm.amount) || 0 } : c
        )
      );
      setEditingCautionId(null);
      notify('Caution de marché modifiée.');
    } else {
      setCautions((prev) => [
        { ...cautionForm, id: `CAU-${Date.now()}`, amount: Number(cautionForm.amount) || 0 },
        ...prev,
      ]);
      notify('Caution de marché ajoutée.');
    }
    setCautionForm(emptyCautionForm);
  };

  // FISCALITÉ
  const handleSubmitFiscal = (e) => {
    e.preventDefault();
    if (!fiscalForm.obligation.trim()) return;
    if (editingFiscalId) {
      setFiscalItems((prev) =>
        prev.map((f) =>
          f.id === editingFiscalId ? { ...fiscalForm, id: editingFiscalId, amount: Number(fiscalForm.amount) || 0 } : f
        )
      );
      setEditingFiscalId(null);
      notify('Obligation fiscale modifiée.');
    } else {
      setFiscalItems((prev) => [
        { ...fiscalForm, id: `FISC-${Date.now()}`, amount: Number(fiscalForm.amount) || 0 },
        ...prev,
      ]);
      notify('Obligation fiscale ajoutée.');
    }
    setFiscalForm(emptyFiscalForm);
  };

  // CLIENTS
  const handleSubmitClient = (e) => {
    e.preventDefault();
    if (!clientForm.name.trim()) return;
    if (editingClientId) {
      setClients((prev) =>
        prev.map((c) => (c.id === editingClientId ? { ...c, ...clientForm } : c))
      );
      setEditingClientId(null);
      notify(`Client ${editingClientId} modifié.`);
    } else {
      const id = `C${String(clients.length + 1).padStart(5, '0')}`;
      setClients((prev) => [...prev, { ...clientForm, id, postalCode: '', mobile: '' }]);
      notify(`Client ${id} ajouté.`);
    }
    setClientForm(emptyClientForm);
  };

  // PRESTATIONS
  const handleSubmitPrestation = (e) => {
    e.preventDefault();
    if (!prestationForm.description.trim()) return;
    if (editingPrestationRef) {
      setPrestations((prev) =>
        prev.map((p) =>
          p.ref === editingPrestationRef
            ? {
                ...p,
                description: prestationForm.description.trim(),
                priceHT: Number(prestationForm.priceHT) || 0,
                tvaRate: Number(prestationForm.tvaRate) || 0.18,
                costHT: Number(prestationForm.costHT) || 0,
                remarks: prestationForm.remarks.trim(),
              }
            : p
        )
      );
      setEditingPrestationRef(null);
      notify(`Prestation ${editingPrestationRef} modifiée.`);
    } else {
      const ref = `M${String(prestations.length + 1).padStart(4, '0')}`;
      setPrestations((prev) => [
        ...prev,
        {
          ref,
          description: prestationForm.description.trim(),
          priceHT: Number(prestationForm.priceHT) || 0,
          tvaRate: Number(prestationForm.tvaRate) || 0.18,
          costHT: Number(prestationForm.costHT) || 0,
          remarks: prestationForm.remarks.trim(),
        },
      ]);
      notify(`Prestation ${ref} ajoutée.`);
    }
    setPrestationForm(emptyPrestationForm);
  };

  // ARCHIVES & PARTAGE
  const handleArchiveFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const reader = new FileReader();
    reader.onload = () => {
      setArchiveForm((prev) => ({
        ...prev,
        fileName: file.name,
        fileSize: `${sizeKb} Ko`,
        title: prev.title || file.name.replace(/\.[^.]+$/, ''),
        fileDataUrl: file.size <= 1500000 ? reader.result : null,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitArchive = (e) => {
    e.preventDefault();
    if (!archiveForm.title.trim()) return;
    if (editingArchiveId) {
      setArchives((prev) =>
        prev.map((a) =>
          a.id === editingArchiveId
            ? {
                ...a,
                title: archiveForm.title.trim(),
                folder: archiveForm.folder,
                category: archiveForm.category,
                fileName: archiveForm.fileName || a.fileName,
                fileSize: archiveForm.fileSize || a.fileSize,
                notes: archiveForm.notes.trim(),
                fileDataUrl: archiveForm.fileDataUrl || a.fileDataUrl,
              }
            : a
        )
      );
      setEditingArchiveId(null);
      notify('Dossier archivé modifié.');
    } else {
      const item = {
        id: `ARC-${Date.now()}`,
        title: archiveForm.title.trim(),
        folder: archiveForm.folder,
        category: archiveForm.category,
        fileName: archiveForm.fileName || 'Document_SERMA_BTP.pdf',
        fileSize: archiveForm.fileSize || 'Archivé',
        date: new Date().toISOString().split('T')[0],
        author: authUser?.name || 'Fatoumata BALDÉ',
        sharedWith: ['dg-magatte'],
        shareNote: '',
        notes: archiveForm.notes.trim(),
        fileDataUrl: archiveForm.fileDataUrl,
      };
      setArchives((prev) => [item, ...prev]);
      notify('Dossier archivé avec succès.');
    }
    setArchiveForm(emptyArchiveForm);
  };

  const [shareExternalEmail, setShareExternalEmail] = useState('');
  const [shareExternalWhatsapp, setShareExternalWhatsapp] = useState('');

  const openShareModal = (doc) => {
    setShareModalDoc(doc);
    setShareEntities(doc.sharedWith || []);
    setShareNote(doc.shareNote || '');
    setShareExternalEmail('');
    setShareExternalWhatsapp('');
  };

  const openShareForInvoice = (inv) => {
    const t = calcInvoiceTotals(inv);
    const existing = archives.find((a) => a.title.includes(inv.id));
    if (existing) {
      openShareModal(existing);
      return;
    }
    const arc = {
      id: `ARC-INV-${inv.id}-${Date.now()}`,
      title: `${inv.docType} ${inv.id} · ${inv.clientName} (${formatFCFA(t.netToPay)})`,
      folder: 'Facturation & décomptes',
      category: inv.docType,
      date: inv.date,
      fileName: `${inv.docType}_${inv.id}_${inv.clientName.replace(/\s+/g, '_')}.pdf`,
      fileSize: 'Facture PDF A4',
      author: settings.rafManager,
      sharedWith: ['dg-magatte'],
      externalShares: [],
      notes: `${inv.projectTitle} · Net à payer : ${formatFCFA(t.netToPay)}`,
    };
    setArchives((prev) => [arc, ...prev]);
    openShareModal(arc);
  };

  const buildShareText = (doc, noteText) => {
    const targets = (shareEntities || doc.sharedWith || [])
      .map((id) => ECOSYSTEM_ENTITIES.find((e) => e.id === id)?.name || id)
      .join(', ');
    return [
      `[${settings.companyName} ${settings.legalForm} · Transmission de document]`,
      `Document : ${doc.title}`,
      `Dossier : ${doc.folder}`,
      `Fichier : ${doc.fileName}`,
      `Transmis par : ${settings.rafManager} (${settings.companyName})`,
      targets ? `Entités en copie : ${targets}` : null,
      noteText ? `Message : ${noteText}` : (doc.notes ? `Note : ${doc.notes}` : null),
      `Contact : ${settings.phones} | ${settings.email}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleExternalShareEmail = () => {
    if (!shareModalDoc || !shareExternalEmail.trim()) {
      notify('Veuillez saisir une adresse e-mail destinataire.');
      return;
    }
    const email = shareExternalEmail.trim();
    const subject = encodeURIComponent(`[${settings.companyName}] ${shareModalDoc.title}`);
    const body = encodeURIComponent(buildShareText(shareModalDoc, shareNote));
    const entry = { channel: 'email', target: email, date: new Date().toLocaleString('fr-FR') };
    setArchives((prev) =>
      prev.map((a) =>
        a.id === shareModalDoc.id
          ? { ...a, shareNote, externalShares: [entry, ...(a.externalShares || [])] }
          : a
      )
    );
    setShareModalDoc((prev) =>
      prev ? { ...prev, externalShares: [entry, ...(prev.externalShares || [])] } : prev
    );
    window.open(`mailto:${encodeURIComponent(email)}?subject=${subject}&body=${body}`, '_blank');
    notify(`Envoi e-mail préparé vers ${email}.`);
    setShareExternalEmail('');
  };

  const handleExternalShareWhatsapp = () => {
    if (!shareModalDoc || !shareExternalWhatsapp.trim()) {
      notify('Veuillez saisir un numéro WhatsApp destinataire.');
      return;
    }
    let digits = shareExternalWhatsapp.replace(/[^\d]/g, '');
    if (digits.length === 9 && /^(70|75|76|77|78)/.test(digits)) {
      digits = `221${digits}`;
    }
    const text = encodeURIComponent(buildShareText(shareModalDoc, shareNote));
    const entry = { channel: 'whatsapp', target: `+${digits}`, date: new Date().toLocaleString('fr-FR') };
    setArchives((prev) =>
      prev.map((a) =>
        a.id === shareModalDoc.id
          ? { ...a, shareNote, externalShares: [entry, ...(a.externalShares || [])] }
          : a
      )
    );
    setShareModalDoc((prev) =>
      prev ? { ...prev, externalShares: [entry, ...(prev.externalShares || [])] } : prev
    );
    window.open(`https://wa.me/${digits}?text=${text}`, '_blank', 'noopener,noreferrer');
    notify(`Partage WhatsApp ouvert vers +${digits}.`);
    setShareExternalWhatsapp('');
  };

  const handleSaveShare = () => {
    if (!shareModalDoc) return;
    setArchives((prev) =>
      prev.map((a) => (a.id === shareModalDoc.id ? { ...a, sharedWith: shareEntities, shareNote } : a))
    );
    notify(`Partage mis à jour vers ${shareEntities.length} entité(s).`);
    setShareModalDoc(null);
  };

  const copyShareSummary = (doc) => {
    const targets = (doc.sharedWith || [])
      .map((id) => ECOSYSTEM_ENTITIES.find((e) => e.id === id)?.name || id)
      .join(', ');
    const text = `[SERMA BTP · Partage inter-entités]\nDocument : ${doc.title}\nDossier : ${doc.folder}\nFichier : ${doc.fileName}\nTransmis par : ${doc.author} (RAF SERMA BTP)\nDestinataires : ${targets || 'Interne SERMA BTP'}\nNote : ${doc.shareNote || doc.notes || '-'}\nAccès : http://localhost:3005/admin`;
    navigator.clipboard?.writeText(text);
    setCopiedId(doc.id);
    setTimeout(() => setCopiedId(null), 2200);
    notify('Bordereau de partage copié.');
  };

  // ==================== ÉCRAN DE CONNEXION ====================
  if (!authUser) {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-slate-50 flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-light opacity-70 pointer-events-none" />
        <div className="relative z-10 w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
          <div className="bg-slate-950 text-white p-7 text-center relative overflow-hidden">
            <div className="absolute inset-0 blueprint-grid-red opacity-25 pointer-events-none" />
            <img src="/img/LOGO.png" alt="SERMA BTP" className="h-11 mx-auto mb-3 bg-white p-1.5 rounded-xl" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-[10px] font-bold tracking-widest">
              <Lock className="w-3 h-3" /> Espace admin · Logiciel RAF
            </span>
            <h1 className="text-xl font-black mt-2">SERMA BTP · Gestion RAF</h1>
            <p className="text-xs text-slate-400 mt-1">
              Administration, Caisse 2026, Facturation, Cautions &amp; archives
            </p>
          </div>

          {recoveryCodes ? (
            <div className="p-7 space-y-4">
              <div className="text-sm font-extrabold text-emerald-700">
                Double authentification 2FA activée — Sauvegardez vos 8 codes de secours
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs font-bold bg-slate-50 border border-slate-200 rounded-xl p-3">
                {recoveryCodes.codes.map((c) => (
                  <div key={c} className="text-center py-1 bg-white border border-slate-200 rounded">{c}</div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setAuthUser(recoveryCodes.user);
                  sessionStorage.setItem('serma_raf_session', JSON.stringify(recoveryCodes.user));
                  setRecoveryCodes(null);
                }}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm"
              >
                J’ai sauvegardé mes codes, accéder au logiciel RAF
              </button>
            </div>
          ) : (
          <form onSubmit={handleLogin} className="p-7 space-y-5">
            {!pending2faToken ? (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-wider text-slate-500 block">
                    Profil d’accès
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setLoginProfile('raf')}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                        loginProfile === 'raf'
                          ? 'border-red-600 bg-red-50/70 ring-1 ring-red-600'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <img src="/img/team/2.jpeg" alt="Fatoumata BALDÉ" className="w-10 h-10 rounded-xl object-cover object-top shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-black text-slate-900 truncate">Fatoumata BALDÉ</div>
                        <div className="text-[10px] font-bold text-red-600">RAF</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setLoginProfile('dg')}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                        loginProfile === 'dg'
                          ? 'border-red-600 bg-red-50/70 ring-1 ring-red-600'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <img src="/img/team/magatte-niang.jpg" alt="Mr. Magatte NIANG" className="w-10 h-10 rounded-xl object-cover object-top shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-black text-slate-900 truncate">Mr. Magatte NIANG</div>
                        <div className="text-[10px] font-bold text-red-600">Directeur général</div>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold tracking-wider text-slate-500 block">
                    Mot de passe sécurisé
                  </label>
                  <input
                    type="password"
                    required
                    value={loginCode}
                    onChange={(e) => setLoginCode(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                  {loginError && <p className="text-xs text-red-600 font-semibold">{loginError}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="btn-shimmer w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold text-sm shadow-lg shadow-red-600/25 transition-all cursor-pointer"
                >
                  {loginLoading ? 'Vérification...' : "Se connecter à l'espace Admin"}
                </button>
              </>
            ) : (
              <>
                {setup2faRequired && (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center space-y-2">
                    <div className="text-xs font-bold text-slate-900">
                      Première connexion : scannez ce QR code avec Google / Microsoft Authenticator
                    </div>
                    {qr2faDataUrl && <img src={qr2faDataUrl} alt="QR Code 2FA SERMA BTP" className="mx-auto w-40 h-40 bg-white p-1 rounded-lg border" />}
                    {manual2faSecret && (
                      <div className="text-[11px] text-slate-600">
                        Clé manuelle : <code className="font-mono font-bold text-slate-900">{manual2faSecret}</code>
                      </div>
                    )}
                  </div>
                )}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold tracking-wider text-slate-500 block">
                    Code 2FA (6 chiffres Authenticator ou code de secours)
                  </label>
                  <input
                    type="text"
                    required
                    autoFocus
                    value={totpCode}
                    onChange={(e) => setTotpCode(e.target.value)}
                    placeholder="123456"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-center font-mono text-lg font-extrabold tracking-[0.25em] focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                  {loginError && <p className="text-xs text-red-600 font-semibold">{loginError}</p>}
                </div>
                <button
                  type="submit"
                  disabled={loginLoading}
                  className="btn-shimmer w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-sm transition-all cursor-pointer"
                >
                  {loginLoading ? 'Validation 2FA...' : 'Valider le code 2FA et ouvrir RAF'}
                </button>
                <button
                  type="button"
                  onClick={() => { setPending2faToken(''); setTotpCode(''); setLoginError(''); }}
                  className="w-full text-xs text-slate-500 hover:text-slate-800 font-semibold"
                >
                  Retour au mot de passe
                </button>
              </>
            )}
          </form>
          )}
        </div>
      </div>
    );
  }

  // ==================== WORKSPACE ADMIN RAF ====================
  const navTabs = [
    { id: 'dashboard', label: 'Tableau de bord & CA', icon: LayoutDashboard },
    { id: 'caisse', label: 'Caisse 2026', icon: Wallet },
    { id: 'factures', label: 'Factures & devis', icon: FileText },
    { id: 'daily', label: 'Suivi journalier (calculs)', icon: Calculator },
    { id: 'offres', label: 'Offres BTP', icon: FileSignature },
    { id: 'cautions', label: 'Cautions & fiscalité', icon: ShieldCheck },
    { id: 'bases', label: 'Clients & prestations', icon: Users },
    { id: 'archives', label: 'Archives & partage', icon: FolderArchive },
    { id: 'parametres', label: 'Vos données (RIB)', icon: Settings },
  ];

  const currentMonthData = caisseByMonth.map[selectedMonth] || {
    opening: 0,
    rows: [],
    totalIn: 0,
    totalOut: 0,
    closing: 0,
  };

  const archiveFolders = ['Tous', ...Array.from(new Set(archives.map((a) => a.folder)))];
  const filteredArchives = archives.filter((a) => {
    const matchFolder = archiveFolderFilter === 'Tous' || a.folder === archiveFolderFilter;
    const q = archiveSearch.trim().toLowerCase();
    if (!q) return matchFolder;
    return matchFolder && `${a.title} ${a.folder} ${a.category} ${a.fileName} ${a.notes}`.toLowerCase().includes(q);
  });

  return (
    <div className="pt-20 sm:pt-24 pb-20 min-h-screen bg-[#f8fafc]">
      {/* Notification toast */}
      {toast && (
        <div className="fixed top-24 right-5 z-50 px-5 py-3 rounded-2xl bg-slate-950 text-white text-xs font-bold shadow-2xl border border-red-500/40 flex items-center gap-2.5 animate-page-enter">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* En-tête RAF */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src={authUser.photo} alt={authUser.name} className="w-12 h-12 rounded-2xl object-cover object-top border-2 border-red-600 shadow-sm" />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-[10px] font-black tracking-wider">
                  Logiciel RAF · SERMA BTP
                </span>
                <span className="text-[11px] text-slate-400 font-semibold">
                  RCCM {settings.rccm} • NINEA {settings.ninea}
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-black text-slate-950 mt-0.5">
                {authUser.name} · <span className="text-red-600 font-bold">{authUser.role}</span>
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Déconnexion</span>
          </button>
        </div>

        {/* Navigation 8 modules */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-3 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contenu module actif */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* ================= 1. TABLEAU DE BORD & CA ================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold tracking-wider text-slate-400">Solde caisse 2026</span>
                <div className="text-2xl font-black text-slate-950 mt-2 tabular-nums">{formatFCFA(caisseByMonth.currentBalance)}</div>
                <span className="text-xs text-emerald-600 font-semibold block mt-1">Tenu par {settings.rafManager}</span>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold tracking-wider text-slate-400">Chiffre d’affaires 2026 (TTC)</span>
                <div className="text-2xl font-black text-red-600 mt-2 tabular-nums">{formatFCFA(totalCATTC)}</div>
                <span className="text-xs text-slate-500 font-semibold block mt-1">HT : {formatFCFA(totalCAHT)}</span>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold tracking-wider text-slate-400">Encaissé / En attente</span>
                <div className="text-lg font-black text-emerald-700 mt-2 tabular-nums">{formatFCFA(totalPaidTTC)}</div>
                <span className="text-xs text-amber-600 font-bold block mt-1">En attente : {formatFCFA(totalPendingTTC)}</span>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
                <span className="text-[11px] font-bold tracking-wider text-slate-400">Cautions &amp; archives</span>
                <div className="text-2xl font-black text-slate-950 mt-2 tabular-nums">{formatFCFA(totalCautions)}</div>
                <span className="text-xs text-slate-500 font-semibold block mt-1">{cautions.length} cautions • {archives.length} dossiers</span>
              </div>
            </div>

            {/* Bloc Pilotage P2M-like adapté SERMA BTP : Devis séparés, Marge & Actions rapides */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-amber-50/70 rounded-2xl p-5 border border-amber-200">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">Devis en cours (non comptabilisés)</span>
                <div className="text-xl font-black text-amber-900 mt-1.5 tabular-nums">{formatFCFA(totalDevisNonComptaTTC)}</div>
                <span className="text-xs text-amber-700 font-semibold block mt-1">
                  {devisList.length} devis · Comptabilisés uniquement après conversion en Facture
                </span>
              </div>
              <div className="bg-emerald-50/70 rounded-2xl p-5 border border-emerald-200">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Marge nette estimée (CA HT − Charges)</span>
                <div className="text-xl font-black text-emerald-900 mt-1.5 tabular-nums">{formatFCFA(estimatedGrossMargin)}</div>
                <span className="text-xs text-emerald-700 font-semibold block mt-1">
                  Charges caisse : {formatFCFA(totalChargesCaisse)} · {clients.length} clients suivis
                </span>
              </div>
              <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-col justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Raccourcis rapides SERMA BTP</span>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setActiveTab('factures')} className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer">
                    + Devis / Facture
                  </button>
                  <button type="button" onClick={() => setActiveTab('daily')} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer">
                    Suivi journalier (=)
                  </button>
                  <button type="button" onClick={() => setActiveTab('bases')} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer">
                    Clients &amp; Prestations
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-bold tracking-wider text-red-600 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" /> Synthèse automatique (FACTURES_SERMA_BTP)
                  </span>
                  <h2 className="text-xl font-black text-slate-950 mt-1">Chiffre d’affaires mensuel · Exercice 2026</h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    exportStyledExcel(
                      'SERMA_BTP_Chiffre_Affaires_2026.xls',
                      'Chiffre d’affaires Mensuel · Exercice 2026',
                      `RCCM : ${settings.rccm} | NINEA : ${settings.ninea} | Service RAF : ${settings.rafManager}`,
                      ['N°', 'Mois', 'Nb Factures', 'Chiffre d’affaires HT (FCFA)', 'Chiffre d’affaires TTC (FCFA)'],
                      monthlyRevenue.map((m) => [m.num, m.label, m.count, formatFCFA(m.ht), formatFCFA(m.ttc)]),
                      ['', 'Total exercice 2026', invoices.filter((i) => i.docType === 'Facture').length, formatFCFA(totalCAHT), formatFCFA(totalCATTC)]
                    )
                  }
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer self-start"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Exporter Excel formaté (.xls)</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] tracking-wider text-slate-500">
                      <th className="py-3 px-3">N°</th>
                      <th className="py-3 px-3">Mois</th>
                      <th className="py-3 px-3">Factures</th>
                      <th className="py-3 px-3 text-right">Chiffre d’affaires HT</th>
                      <th className="py-3 px-3 text-right">Chiffre d’affaires TTC</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {monthlyRevenue.map((m) => (
                      <tr key={m.code} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-bold text-slate-400">{m.num}</td>
                        <td className="py-2.5 px-3 font-bold text-slate-900">{m.label}</td>
                        <td className="py-2.5 px-3 text-slate-600">{m.count}</td>
                        <td className="py-2.5 px-3 text-right font-semibold tabular-nums text-slate-800">{formatFCFA(m.ht)}</td>
                        <td className="py-2.5 px-3 text-right font-bold tabular-nums text-red-600">{formatFCFA(m.ttc)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-slate-900 bg-slate-50 font-black">
                      <td colSpan={3} className="py-3 px-3 text-slate-950">Total exercice 2026</td>
                      <td className="py-3 px-3 text-right tabular-nums text-slate-950">{formatFCFA(totalCAHT)}</td>
                      <td className="py-3 px-3 text-right tabular-nums text-red-600">{formatFCFA(totalCATTC)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= SUIVI JOURNALIER AVEC CALCULS DANS LES CELLULES ================= */}
        {activeTab === 'daily' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold tracking-wider text-red-600 flex items-center gap-1.5">
                  <Calculator className="w-4 h-4" /> Suivi journalier SERMA BTP · Tableur intégré
                </span>
                <h2 className="text-xl font-black text-slate-950 mt-0.5">
                  Calculs automatiques dans les cellules
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Saisissez un nombre ou une formule dans chaque cellule : <code className="bg-slate-100 px-1 rounded">=2.5+1.5</code>, <code className="bg-slate-100 px-1 rounded">=8*3</code>, <code className="bg-slate-100 px-1 rounded">=SOMME(100;250)</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setDailyRows((prev) => [
                    ...prev,
                    { id: `sd-${Date.now()}`, date: new Date().toISOString().slice(0, 10), chantier: '', label: '', qtyExpr: '1', unitCostExpr: '0', note: '' },
                  ])
                }
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Ajouter une ligne
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 uppercase text-[11px] text-left">
                    <th className="p-2.5">Date</th>
                    <th className="p-2.5">Chantier / Projet</th>
                    <th className="p-2.5">Désignation / Poste</th>
                    <th className="p-2.5 text-right">Qté / Formule</th>
                    <th className="p-2.5 text-right">P.U. / Formule (FCFA)</th>
                    <th className="p-2.5 text-right">Total calculé</th>
                    <th className="p-2.5">Note</th>
                    <th className="p-2.5 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dailyRows.map((row) => {
                    const q = evaluateCellFormula(row.qtyExpr);
                    const pu = evaluateCellFormula(row.unitCostExpr);
                    const total = Math.round(q.value * pu.value);
                    return (
                      <tr key={row.id}>
                        <td className="p-2"><input type="date" value={row.date} onChange={(e) => setDailyRows((p) => p.map((r) => (r.id === row.id ? { ...r, date: e.target.value } : r)))} className="px-2 py-1 border border-slate-200 rounded" /></td>
                        <td className="p-2"><input type="text" value={row.chantier} onChange={(e) => setDailyRows((p) => p.map((r) => (r.id === row.id ? { ...r, chantier: e.target.value } : r)))} className="w-40 px-2 py-1 border border-slate-200 rounded" /></td>
                        <td className="p-2"><input type="text" value={row.label} onChange={(e) => setDailyRows((p) => p.map((r) => (r.id === row.id ? { ...r, label: e.target.value } : r)))} placeholder="Acier, études BIM, pose..." className="w-52 px-2 py-1 border border-slate-200 rounded" /></td>
                        <td className="p-2 text-right">
                          <input type="text" value={row.qtyExpr} onChange={(e) => setDailyRows((p) => p.map((r) => (r.id === row.id ? { ...r, qtyExpr: e.target.value } : r)))} className="w-24 px-2 py-1 border border-slate-200 rounded text-right font-mono" />
                          {q.isFormula && <div className="text-[10px] font-bold text-emerald-700">= {q.display}</div>}
                        </td>
                        <td className="p-2 text-right">
                          <input type="text" value={row.unitCostExpr} onChange={(e) => setDailyRows((p) => p.map((r) => (r.id === row.id ? { ...r, unitCostExpr: e.target.value } : r)))} className="w-28 px-2 py-1 border border-slate-200 rounded text-right font-mono" />
                          {pu.isFormula && <div className="text-[10px] font-bold text-emerald-700">= {pu.display}</div>}
                        </td>
                        <td className="p-2 text-right font-mono font-black text-slate-950 whitespace-nowrap">{formatFCFA(total)}</td>
                        <td className="p-2"><input type="text" value={row.note} onChange={(e) => setDailyRows((p) => p.map((r) => (r.id === row.id ? { ...r, note: e.target.value } : r)))} className="w-36 px-2 py-1 border border-slate-200 rounded" /></td>
                        <td className="p-2 text-center">
                          <button type="button" onClick={() => setDailyRows((p) => p.filter((r) => r.id !== row.id))} className="text-rose-500 hover:text-rose-700 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-50 border-t-2 border-slate-900 font-black">
                    <td colSpan={5} className="p-3 text-right">TOTAL SUIVI JOURNALIER</td>
                    <td className="p-3 text-right font-mono text-red-600">
                      {formatFCFA(dailyRows.reduce((s, r) => s + Math.round(evaluateCellFormula(r.qtyExpr).value * evaluateCellFormula(r.unitCostExpr).value), 0))}
                    </td>
                    <td colSpan={2}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {/* ================= 2. CAISSE 2026 (CRUD + EXCEL FORMATÉ) ================= */}
        {activeTab === 'caisse' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-wider text-red-600">
                  CAISSE 2026.xlsx · Caisse tenue par : {settings.rafManager}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950 mt-0.5">
                  Journal de caisse · {MONTHS_2026.find((m) => m.code === selectedMonth)?.label} 2026
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  exportStyledExcel(
                    `CAISSE_2026_${selectedMonth}_SERMA_BTP.xls`,
                    `Journal de caisse - ${selectedMonth} 2026`,
                    `Caisse tenue par : ${settings.rafManager} | Report solde initial : ${formatFCFA(currentMonthData.opening)}`,
                    ['Date', 'Libellé de l’opération', 'Encaissement', 'Décaissement', 'Solde', 'Observation'],
                    [
                      ['-', 'Report solde mois précédent', '-', '-', formatFCFA(currentMonthData.opening), ''],
                      ...currentMonthData.rows.map((r) => [
                        r.date,
                        r.label,
                        r.encaissement > 0 ? formatFCFA(r.encaissement) : '-',
                        r.decaissement > 0 ? formatFCFA(r.decaissement) : '-',
                        formatFCFA(r.solde),
                        r.note || '',
                      ]),
                    ],
                    ['TOTAL', `${selectedMonth} 2026`, formatFCFA(currentMonthData.totalIn), formatFCFA(currentMonthData.totalOut), formatFCFA(currentMonthData.closing), '']
                  )
                }
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer self-start"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exporter {selectedMonth} en Excel (.xls)</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {MONTHS_2026.map((m) => (
                <button
                  key={m.code}
                  type="button"
                  onClick={() => {
                    setSelectedMonth(m.code);
                    setEditingCaisseId(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedMonth === m.code ? 'bg-red-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {m.code}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmitCaisse}
              className={`grid grid-cols-1 md:grid-cols-12 gap-3 p-4 rounded-2xl border ${
                editingCaisseId ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <input
                type="date"
                required
                value={caisseForm.date}
                onChange={(e) => setCaisseForm({ ...caisseForm, date: e.target.value })}
                className="md:col-span-2 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-semibold"
              />
              <input
                type="text"
                required
                value={caisseForm.label}
                onChange={(e) => setCaisseForm({ ...caisseForm, label: e.target.value })}
                placeholder="Libellé de l'opération *"
                className="md:col-span-4 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs"
              />
              <input
                type="number"
                min="0"
                value={caisseForm.encaissement}
                onChange={(e) => setCaisseForm({ ...caisseForm, encaissement: e.target.value })}
                placeholder="Encaissement FCFA"
                className="md:col-span-2 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs"
              />
              <input
                type="number"
                min="0"
                value={caisseForm.decaissement}
                onChange={(e) => setCaisseForm({ ...caisseForm, decaissement: e.target.value })}
                placeholder="Décaissement FCFA"
                className="md:col-span-2 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs"
              />
              <div className="md:col-span-2 flex gap-1.5">
                <button
                  type="submit"
                  className="flex-1 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  {editingCaisseId ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  <span>{editingCaisseId ? 'Valider' : 'Ajouter'}</span>
                </button>
                {editingCaisseId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCaisseId(null);
                      setCaisseForm({ date: caisseForm.date, label: '', encaissement: '', decaissement: '', note: '' });
                    }}
                    className="px-2.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-600 text-xs font-bold cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </form>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] tracking-wider text-slate-500">
                    <th className="py-3 px-3">Date</th>
                    <th className="py-3 px-3">Libellé de l’opération</th>
                    <th className="py-3 px-3 text-right">Encaissement</th>
                    <th className="py-3 px-3 text-right">Décaissement</th>
                    <th className="py-3 px-3 text-right">Solde</th>
                    <th className="py-3 px-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="bg-amber-50/60 font-semibold text-slate-700">
                    <td className="py-2.5 px-3">-</td>
                    <td className="py-2.5 px-3">Report solde mois précédent</td>
                    <td className="py-2.5 px-3 text-right">-</td>
                    <td className="py-2.5 px-3 text-right">-</td>
                    <td className="py-2.5 px-3 text-right font-black tabular-nums">{formatFCFA(currentMonthData.opening)}</td>
                    <td />
                  </tr>
                  {currentMonthData.rows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-medium text-slate-600 whitespace-nowrap">{row.date}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900">
                        {row.label}
                        {row.note && <span className="block text-[10px] text-slate-400">{row.note}</span>}
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-emerald-700 tabular-nums">
                        {row.encaissement > 0 ? formatFCFA(row.encaissement) : '-'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-red-600 tabular-nums">
                        {row.decaissement > 0 ? formatFCFA(row.decaissement) : '-'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-black text-slate-950 tabular-nums">{formatFCFA(row.solde)}</td>
                      <td className="py-2.5 px-3 text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCaisseId(row.id);
                            setCaisseForm({
                              date: row.date,
                              label: row.label,
                              encaissement: row.encaissement || '',
                              decaissement: row.decaissement || '',
                              note: row.note || '',
                            });
                          }}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 cursor-pointer mr-1"
                          title="Modifier"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            requestDelete(
                              `Opération de caisse (${row.date})`,
                              row.label,
                              () => {
                                setCaisseEntries((prev) => prev.filter((e) => e.id !== row.id));
                                notify('Opération supprimée du journal de caisse.');
                              }
                            )
                          }
                          className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-slate-900 bg-slate-50 font-black">
                    <td colSpan={2} className="py-3 px-3 text-slate-950">Total {selectedMonth} 2026</td>
                    <td className="py-3 px-3 text-right text-emerald-700 tabular-nums">{formatFCFA(currentMonthData.totalIn)}</td>
                    <td className="py-3 px-3 text-right text-red-600 tabular-nums">{formatFCFA(currentMonthData.totalOut)}</td>
                    <td className="py-3 px-3 text-right text-slate-950 tabular-nums">{formatFCFA(currentMonthData.closing)}</td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {/* ================= 3. FACTURES & DEVIS (CRUD + PDF 1 PAGE + EXCEL) ================= */}
        {activeTab === 'factures' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-wider text-red-600">
                  FACTURES_SERMA_BTP.xlsm · TVA 18% &amp; BRS SYSCOHADA
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                  Factures, devis &amp; décomptes ({invoices.length})
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    exportStyledExcel(
                      'FACTURES_DEVIS_SERMA_BTP_2026.xls',
                      'Registre des Factures & devis · Exercice 2026',
                      `RCCM : ${settings.rccm} | NINEA : ${settings.ninea} | RIB BIS : ${settings.bankCode} ${settings.branchCode} ${settings.accountNumber} ${settings.ribKey}`,
                      ['N° Pièce', 'Type', 'Date', 'Client', 'Objet', 'Total HT', 'TVA', 'Net à payer', 'Mode', 'Statut'],
                      invoices.map((i) => {
                        const t = calcInvoiceTotals(i);
                        return [i.id, i.docType, i.date, i.clientName, i.projectTitle, formatFCFA(t.totalHT), formatFCFA(t.tvaAmount), formatFCFA(t.netToPay), i.paymentMethod, i.status];
                      })
                    )
                  }
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Exporter Excel (.xls)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingInvoiceId(null);
                    setInvoiceForm(emptyInvoiceForm);
                    setShowInvoiceForm(!showInvoiceForm);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showInvoiceForm ? 'Fermer' : 'Nouvelle facture / devis'}</span>
                </button>
              </div>
            </div>

            {showInvoiceForm && (
              <form
                onSubmit={handleSubmitInvoice}
                className="bg-white rounded-3xl border border-red-200 p-6 space-y-5 shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-slate-950">
                    {editingInvoiceId ? `Modifier la pièce ${editingInvoiceId}` : 'Créer une nouvelle Facture / Devis'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setShowInvoiceForm(false);
                      setEditingInvoiceId(null);
                    }}
                    className="p-1.5 rounded-lg bg-slate-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">Type</label>
                    <select
                      value={invoiceForm.docType}
                      onChange={(e) => {
                        const nextType = e.target.value;
                        setInvoiceForm({
                          ...invoiceForm,
                          docType: nextType,
                          tvaRate: nextType === 'Reçu de paiement' ? 0 : invoiceForm.tvaRate,
                        });
                      }}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value="Facture">Facture / décompte</option>
                      <option value="Devis">Devis</option>
                      <option value="Reçu de paiement">Reçu de paiement (Hors Taxe)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">Client</label>
                    <select
                      value={invoiceForm.clientId}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, clientId: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      {clients.map((c) => (
                        <option key={c.id} value={c.id}>{c.id} · {c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">Règlement</label>
                    <select
                      value={invoiceForm.paymentMethod}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, paymentMethod: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      {settings.paymentMethods.map((pm) => (
                        <option key={pm} value={pm}>{pm}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">Objet / Projet *</label>
                    <input
                      type="text"
                      required
                      value={invoiceForm.projectTitle}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, projectTitle: e.target.value })}
                      placeholder="Ex. : Étude structure & plans EXE · Décompte N°2"
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">TVA</label>
                    <select
                      value={invoiceForm.tvaRate}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, tvaRate: Number(e.target.value) })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value={0.18}>Avec TVA 18% (TTC)</option>
                      <option value={0}>Sans TVA 0% (Hors Taxe)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">Retenue BRS</label>
                    <select
                      value={invoiceForm.brsRate}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, brsRate: Number(e.target.value) })}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                    >
                      <option value={0}>0% (Sans BRS)</option>
                      <option value={0.05}>5% (BRS SYSCOHADA)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600">Lignes de facturation</span>
                    <button
                      type="button"
                      onClick={() =>
                        setInvoiceForm({
                          ...invoiceForm,
                          lines: [...invoiceForm.lines, { ref: 'M0001', description: '', qty: 1, unitPriceHT: 0 }],
                        })
                      }
                      className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                    >
                      + Ajouter une ligne
                    </button>
                  </div>
                  {invoiceForm.lines.map((line, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                      <select
                        value={line.ref}
                        onChange={(e) => {
                          const p = prestations.find((x) => x.ref === e.target.value);
                          const next = [...invoiceForm.lines];
                          next[idx] = {
                            ...next[idx],
                            ref: e.target.value,
                            description: p ? p.description : next[idx].description,
                            unitPriceHT: p ? p.priceHT : next[idx].unitPriceHT,
                          };
                          setInvoiceForm({ ...invoiceForm, lines: next });
                        }}
                        className="sm:col-span-2 px-2.5 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                      >
                        {prestations.map((p) => (
                          <option key={p.ref} value={p.ref}>{p.ref}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        required
                        value={line.description}
                        onChange={(e) => {
                          const next = [...invoiceForm.lines];
                          next[idx].description = e.target.value;
                          setInvoiceForm({ ...invoiceForm, lines: next });
                        }}
                        placeholder="Désignation"
                        className="sm:col-span-5 px-3 py-2 rounded-lg border border-slate-300 text-xs"
                      />
                      <input
                        type="number"
                        min="1"
                        value={line.qty}
                        onChange={(e) => {
                          const next = [...invoiceForm.lines];
                          next[idx].qty = Number(e.target.value);
                          setInvoiceForm({ ...invoiceForm, lines: next });
                        }}
                        className="sm:col-span-1 px-2 py-2 rounded-lg border border-slate-300 text-xs text-center"
                      />
                      <input
                        type="number"
                        min="0"
                        value={line.unitPriceHT}
                        onChange={(e) => {
                          const next = [...invoiceForm.lines];
                          next[idx].unitPriceHT = Number(e.target.value);
                          setInvoiceForm({ ...invoiceForm, lines: next });
                        }}
                        placeholder="PU HT"
                        className="sm:col-span-3 px-3 py-2 rounded-lg border border-slate-300 text-xs"
                      />
                      <button
                        type="button"
                        disabled={invoiceForm.lines.length <= 1}
                        onClick={() =>
                          setInvoiceForm({
                            ...invoiceForm,
                            lines: invoiceForm.lines.filter((_, i) => i !== idx),
                          })
                        }
                        className="sm:col-span-1 p-2 rounded-lg text-slate-400 hover:text-red-600 disabled:opacity-30 cursor-pointer flex justify-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="text-sm font-black text-slate-900">
                    Net TTC : <span className="text-red-600">{formatFCFA(calcInvoiceTotals(invoiceForm).netToPay)}</span>
                  </div>
                  <button type="submit" className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer">
                    {editingInvoiceId ? 'Enregistrer les modifications' : 'Enregistrer la pièce'}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {invoices.map((inv) => {
                const t = calcInvoiceTotals(inv);
                const overdueDays = getOverdueDays(inv);
                const isLockedPaid = inv.status === 'Payée' && inv.docType === 'Facture';
                return (
                  <div key={inv.id} className={`bg-white rounded-2xl border p-5 flex flex-col justify-between space-y-4 shadow-2xs ${overdueDays > 0 ? 'border-red-300 ring-1 ring-red-100' : 'border-slate-200'}`}>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2.5 py-0.5 rounded-lg text-white text-[10px] font-black ${inv.docType === 'Avoir' ? 'bg-amber-600' : 'bg-slate-900'}`}>
                          {inv.docType} {inv.id}
                        </span>
                        <div className="flex items-center gap-1">
                          <select
                            value={inv.status}
                            onChange={(e) =>
                              setInvoices((prev) =>
                                prev.map((x) => (x.id === inv.id ? { ...x, status: e.target.value } : x))
                              )
                            }
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-lg border cursor-pointer ${
                              inv.status === 'Payée'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border-amber-200'
                            }`}
                          >
                            <option value="Payée">Payée</option>
                            <option value="En attente">En attente</option>
                            <option value="Envoyé">Envoyé</option>
                          </select>
                          {inv.docType === 'Devis' && (
                            <button
                              type="button"
                              onClick={() => convertDevisToInvoice(inv)}
                              className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                              title="Valider ce devis et le convertir en Facture comptabilisée"
                            >
                              <ArrowRightCircle className="w-3 h-3" /> Facturer
                            </button>
                          )}
                          {inv.docType === 'Facture' && (
                            <button
                              type="button"
                              onClick={() => printDeliveryNote(inv)}
                              className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer"
                              title="Imprimer le Bon de sortie / livraison client"
                            >
                              <FileCheck2 className="w-3 h-3" /> Bon de sortie
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => startEditInvoice(inv)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 cursor-pointer"
                            title="Modifier"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          {isLockedPaid ? (
                            <button
                              type="button"
                              onClick={() => issueCreditNote(inv)}
                              className="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-bold cursor-pointer"
                              title="SYSCOHADA : Facture payée verrouillée — cliquez pour émettre un avoir"
                            >
                              Avoir
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                requestDelete(
                                  `${inv.docType} ${inv.id} - ${inv.clientName}`,
                                  inv.projectTitle,
                                  () => {
                                    setInvoices((prev) => prev.filter((x) => x.id !== inv.id));
                                    notify(`${inv.docType} ${inv.id} supprimée.`);
                                  }
                                )
                              }
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                              title="Supprimer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                      {overdueDays > 0 && (
                        <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-red-50 border border-red-200 text-[11px]">
                          <span className="font-bold text-red-700">Échéance dépassée ({overdueDays} j)</span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => sendInvoiceReminder(inv, 'whatsapp')}
                              className="px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] cursor-pointer"
                              title="Relancer sur WhatsApp"
                            >
                              WA
                            </button>
                            <button
                              type="button"
                              onClick={() => sendInvoiceReminder(inv, 'email')}
                              className="px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-white font-bold text-[10px] cursor-pointer"
                              title="Relancer par E-mail"
                            >
                              Mail
                            </button>
                          </div>
                        </div>
                      )}
                      <h3 className="font-black text-slate-950 text-base">{inv.clientName}</h3>
                      <p className="text-xs text-slate-600 line-clamp-2">{inv.projectTitle}</p>
                      <div className="pt-2 border-t border-slate-100 text-xs space-y-1">
                        <div className="flex justify-between text-slate-500"><span>Total HT</span><span className="font-semibold text-slate-800">{formatFCFA(t.totalHT)}</span></div>
                        <div className="flex justify-between text-slate-500"><span>TVA ({Math.round((inv.tvaRate || 0) * 100)}%)</span><span>{formatFCFA(t.tvaAmount)}</span></div>
                        {t.brsAmount > 0 && <div className="flex justify-between text-amber-700"><span>BRS ({Math.round(inv.brsRate * 100)}%)</span><span>- {formatFCFA(t.brsAmount)}</span></div>}
                        <div className="flex justify-between font-black text-slate-950 pt-1 border-t border-slate-100"><span>Net à payer</span><span className="text-red-600">{formatFCFA(t.netToPay)}</span></div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setPreviewInvoice(inv)}
                        className="flex-1 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Aperçu / PDF A4</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => archiveInvoiceQuick(inv)}
                        className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <FolderArchive className="w-3.5 h-3.5" />
                        <span>Archiver</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= 4. OFFRES BTP (CRUD + PDF 1 PAGE) ================= */}
        {activeTab === 'offres' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-wider text-red-600">
                  Modèle officiel OFFRE SERMA BTP N°007-2026 (.docx)
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">Offres techniques &amp; financières ({offers.length})</h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingOfferId(null);
                  setOfferForm(emptyOfferForm);
                  setShowOfferForm(!showOfferForm);
                }}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer self-start"
              >
                <Plus className="w-4 h-4" />
                <span>{showOfferForm ? 'Fermer' : 'Créer une offre BTP'}</span>
              </button>
            </div>

            {showOfferForm && (
              <form onSubmit={handleSubmitOffer} className="bg-white rounded-3xl border border-red-200 p-6 space-y-4 shadow-md">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-slate-950">
                    {editingOfferId ? `Modifier l’offre ${offerForm.number}` : 'Nouvelle Offre Technique & Financière'}
                  </h3>
                  <button type="button" onClick={() => setShowOfferForm(false)} className="p-1.5 rounded-lg bg-slate-100 cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <input type="text" required value={offerForm.number} onChange={(e) => setOfferForm({ ...offerForm, number: e.target.value })} placeholder="N°008/2026" className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-bold" />
                  <input type="text" required value={offerForm.clientName} onChange={(e) => setOfferForm({ ...offerForm, clientName: e.target.value })} placeholder="Client" className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm" />
                  <input type="number" required value={offerForm.amountHT} onChange={(e) => setOfferForm({ ...offerForm, amountHT: e.target.value })} placeholder="Montant HT" className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm" />
                  <input type="text" value={offerForm.deliveryDelay} onChange={(e) => setOfferForm({ ...offerForm, deliveryDelay: e.target.value })} placeholder="Délai" className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm" />
                </div>
                <input type="text" required value={offerForm.projectTitle} onChange={(e) => setOfferForm({ ...offerForm, projectTitle: e.target.value })} placeholder="Intitulé du projet *" className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">I. À la charge de SERMA BTP</label>
                    <textarea rows={4} value={offerForm.sermaScopeText} onChange={(e) => setOfferForm({ ...offerForm, sermaScopeText: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">II. À la charge du client</label>
                    <textarea rows={4} value={offerForm.clientScopeText} onChange={(e) => setOfferForm({ ...offerForm, clientScopeText: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
                  </div>
                </div>
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer">
                  {editingOfferId ? 'Enregistrer les modifications' : 'Enregistrer l’offre'}
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offers.map((off) => (
                <div key={off.id} className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black">Offre {off.number}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-500 mr-1">Délai : {off.deliveryDelay}</span>
                      <button type="button" onClick={() => startEditOffer(off)} className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 cursor-pointer" title="Modifier">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          requestDelete(
                            `Offre ${off.number} - ${off.clientName}`,
                            off.projectTitle,
                            () => {
                              setOffers((prev) => prev.filter((x) => x.id !== off.id));
                              notify(`Offre ${off.number} supprimée.`);
                            }
                          )
                        }
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-red-600">{off.clientName}</span>
                    <h3 className="text-base font-black text-slate-950 mt-0.5">{off.projectTitle}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                    <div>
                      <span className="font-bold text-slate-800 block mb-1">I. Charge SERMA BTP :</span>
                      <ul className="space-y-0.5 text-slate-600 list-disc pl-4">
                        {off.sermaScope.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 block mb-1">II. Charge Client :</span>
                      <ul className="space-y-0.5 text-slate-600 list-disc pl-4">
                        {off.clientScope.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div>
                      <span className="text-[11px] text-slate-400 block">Forfait HT</span>
                      <span className="text-base font-black text-slate-950">{formatFCFA(off.amountHT)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewOffer(off)}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Aperçu / PDF A4</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 5. CAUTIONS & FISCALITÉ (CRUD COMPLET) ================= */}
        {activeTab === 'cautions' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold tracking-wider text-red-600">Suivi bancaire (BIS SN079)</span>
                  <h2 className="text-xl font-black text-slate-950">Cautions de marché ({cautions.length})</h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    exportStyledExcel(
                      'CAUTIONS_MARCHE_SERMA_BTP.xls',
                      'Registre des Cautions de Marché',
                      `SERMA BTP SARL • Banque : ${settings.bankName}`,
                      ['Marché', 'Client', 'Type de caution', 'Banque', 'Montant', 'Mainlevée', 'Statut'],
                      cautions.map((c) => [c.marketRef, c.clientName, c.type, c.bank, formatFCFA(c.amount), c.releaseDate || '-', c.status])
                    )
                  }
                  className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Excel
                </button>
              </div>

              <form onSubmit={handleSubmitCaution} className={`grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl border ${editingCautionId ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'}`}>
                <input type="text" required value={cautionForm.marketRef} onChange={(e) => setCautionForm({ ...cautionForm, marketRef: e.target.value })} placeholder="Référence marché *" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <input type="text" required value={cautionForm.clientName} onChange={(e) => setCautionForm({ ...cautionForm, clientName: e.target.value })} placeholder="Maître d’ouvrage *" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <select value={cautionForm.type} onChange={(e) => setCautionForm({ ...cautionForm, type: e.target.value })} className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs">
                  <option>Caution de soumission</option>
                  <option>Caution de bonne exécution (5%)</option>
                  <option>Caution d’avance de démarrage</option>
                  <option>Retenue de garantie</option>
                </select>
                <input type="number" required value={cautionForm.amount} onChange={(e) => setCautionForm({ ...cautionForm, amount: e.target.value })} placeholder="Montant FCFA *" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <input type="date" value={cautionForm.releaseDate} onChange={(e) => setCautionForm({ ...cautionForm, releaseDate: e.target.value })} className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <div className="flex gap-1.5">
                  <button type="submit" className="flex-1 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer">
                    {editingCautionId ? 'Enregistrer' : '+ Ajouter caution'}
                  </button>
                  {editingCautionId && (
                    <button type="button" onClick={() => { setEditingCautionId(null); setCautionForm(emptyCautionForm); }} className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold cursor-pointer">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-3">
                {cautions.map((c) => (
                  <div key={c.id} className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-black text-red-600">{c.type}</span>
                      <h3 className="text-sm font-bold text-slate-950">{c.marketRef} · {c.clientName}</h3>
                      <p className="text-xs text-slate-500">{c.bank} • Mainlevée : {c.releaseDate || 'À définir'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right mr-2">
                        <div className="text-sm font-black text-slate-950 tabular-nums">{formatFCFA(c.amount)}</div>
                        <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">{c.status}</span>
                      </div>
                      <button type="button" onClick={() => { setEditingCautionId(c.id); setCautionForm({ ...c }); }} className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 cursor-pointer" title="Modifier">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          requestDelete(c.marketRef, `${c.type} (${formatFCFA(c.amount)})`, () => {
                            setCautions((prev) => prev.filter((x) => x.id !== c.id));
                            notify('Caution supprimée.');
                          })
                        }
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-2xs">
              <div>
                <span className="text-xs font-bold tracking-wider text-red-600">Conformité DGID / CSS / IPRES</span>
                <h2 className="text-xl font-black text-slate-950">Échéancier fiscal &amp; social</h2>
              </div>

              <form onSubmit={handleSubmitFiscal} className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 rounded-2xl border ${editingFiscalId ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'}`}>
                <input type="text" required value={fiscalForm.obligation} onChange={(e) => setFiscalForm({ ...fiscalForm, obligation: e.target.value })} placeholder="Obligation fiscale / sociale *" className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <input type="text" value={fiscalForm.period} onChange={(e) => setFiscalForm({ ...fiscalForm, period: e.target.value })} placeholder="Période (ex: Mars 2026)" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <input type="number" value={fiscalForm.amount} onChange={(e) => setFiscalForm({ ...fiscalForm, amount: e.target.value })} placeholder="Montant FCFA" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <input type="date" value={fiscalForm.dueDate} onChange={(e) => setFiscalForm({ ...fiscalForm, dueDate: e.target.value })} className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <div className="flex gap-1.5">
                  <button type="submit" className="flex-1 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer">
                    {editingFiscalId ? 'Valider' : '+ Ajouter'}
                  </button>
                  {editingFiscalId && (
                    <button type="button" onClick={() => { setEditingFiscalId(null); setFiscalForm(emptyFiscalForm); }} className="px-2.5 py-2 rounded-xl bg-white border border-slate-300 text-xs cursor-pointer">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-3">
                {fiscalItems.map((f) => (
                  <div key={f.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-950">{f.obligation}</h3>
                        <p className="text-[11px] text-slate-500">{f.period} • Échéance : {f.dueDate}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => { setEditingFiscalId(f.id); setFiscalForm({ ...f }); }} className="p-1 rounded-lg text-slate-400 hover:text-amber-600 cursor-pointer" title="Modifier">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            requestDelete(f.obligation, `Échéance ${f.dueDate}`, () => {
                              setFiscalItems((prev) => prev.filter((x) => x.id !== f.id));
                              notify('Obligation supprimée.');
                            })
                          }
                          className="p-1 rounded-lg text-slate-400 hover:text-red-600 cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-red-600">{f.amount > 0 ? formatFCFA(f.amount) : '-'}</span>
                      <select
                        value={f.status}
                        onChange={(e) =>
                          setFiscalItems((prev) => prev.map((x) => (x.id === f.id ? { ...x, status: e.target.value } : x)))
                        }
                        className="text-[11px] font-bold px-2 py-1 rounded-lg border border-slate-300 bg-white cursor-pointer"
                      >
                        <option>À déclarer</option>
                        <option>Déclaré &amp; Payé</option>
                        <option>Planifié</option>
                        <option>Valide</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= 6. BASE CLIENTS & BASE PRESTATIONS (CRUD COMPLET) ================= */}
        {activeTab === 'bases' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold tracking-wider text-red-600">Feuille « Base clients » ({clients.length})</span>
                  <h2 className="text-xl font-black text-slate-950">Répertoire clients</h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    exportStyledExcel(
                      'BASE_CLIENTS_SERMA_BTP.xls',
                      'Base Clients Officielle SERMA BTP',
                      `Total : ${clients.length} clients enregistrés`,
                      ['Code', 'Type', 'Raison sociale', 'Ville', 'Téléphone', 'Email'],
                      clients.map((c) => [c.id, c.type, c.name, c.city, c.phone, c.email])
                    )
                  }
                  className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Excel
                </button>
              </div>
              <form onSubmit={handleSubmitClient} className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl border ${editingClientId ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'}`}>
                <input type="text" required value={clientForm.name} onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })} placeholder="Raison sociale / Nom *" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <input type="text" value={clientForm.phone} onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })} placeholder="Téléphone" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <input type="email" value={clientForm.email} onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })} placeholder="E-mail" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <div className="flex gap-1.5">
                  <button type="submit" className="flex-1 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer">
                    {editingClientId ? 'Valider' : '+ Ajouter client'}
                  </button>
                  {editingClientId && (
                    <button type="button" onClick={() => { setEditingClientId(null); setClientForm(emptyClientForm); }} className="px-2.5 py-2 rounded-xl bg-white border border-slate-300 text-xs cursor-pointer">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </form>
              <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                {clients.map((c) => (
                  <div key={c.id} className="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[10px] font-black text-red-600">{c.id} • {c.type}</span>
                      <h3 className="text-sm font-bold text-slate-950 truncate">{c.name}</h3>
                      <p className="text-[11px] text-slate-500 truncate">{c.city} • {c.phone} • {c.email}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button type="button" onClick={() => { setEditingClientId(c.id); setClientForm({ ...c }); }} className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 cursor-pointer" title="Modifier">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          requestDelete(`Client ${c.id} - ${c.name}`, c.email || c.city, () => {
                            setClients((prev) => prev.filter((x) => x.id !== c.id));
                            notify(`Client ${c.id} supprimé.`);
                          })
                        }
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold tracking-wider text-red-600">Feuille « Base prestation » ({prestations.length})</span>
                  <h2 className="text-xl font-black text-slate-950">Prestations &amp; marges</h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    exportStyledExcel(
                      'BASE_PRESTATIONS_SERMA_BTP.xls',
                      'Catalogue Prestations & Étude de Marge',
                      'Calcul automatique Coeff. marge = Prix HT / Coût achat',
                      ['Réf', 'Description', 'Prix HT', 'TVA', 'Coût achat', 'Coeff. marge'],
                      prestations.map((p) => [p.ref, p.description, formatFCFA(p.priceHT), `${Math.round(p.tvaRate * 100)}%`, formatFCFA(p.costHT), p.costHT > 0 ? `${(p.priceHT / p.costHT).toFixed(2)}x` : '-'])
                    )
                  }
                  className="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Excel
                </button>
              </div>
              <form onSubmit={handleSubmitPrestation} className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl border ${editingPrestationRef ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'}`}>
                <input type="text" required value={prestationForm.description} onChange={(e) => setPrestationForm({ ...prestationForm, description: e.target.value })} placeholder="Description prestation *" className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <input type="number" required value={prestationForm.priceHT} onChange={(e) => setPrestationForm({ ...prestationForm, priceHT: e.target.value })} placeholder="Prix vente FCFA HT *" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <input type="number" value={prestationForm.costHT} onChange={(e) => setPrestationForm({ ...prestationForm, costHT: e.target.value })} placeholder="Coût d’achat prestation" className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs" />
                <div className="sm:col-span-2 flex gap-1.5">
                  <button type="submit" className="flex-1 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer">
                    {editingPrestationRef ? `Valider ${editingPrestationRef}` : '+ Ajouter prestation'}
                  </button>
                  {editingPrestationRef && (
                    <button type="button" onClick={() => { setEditingPrestationRef(null); setPrestationForm(emptyPrestationForm); }} className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs cursor-pointer">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </form>
              <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
                {prestations.map((p) => {
                  const coeff = p.costHT > 0 ? (p.priceHT / p.costHT).toFixed(2) : '-';
                  return (
                    <div key={p.ref} className="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[10px] font-black text-red-600">{p.ref} • TVA {Math.round(p.tvaRate * 100)}%</span>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-950">{p.description}</h3>
                        <p className="text-[11px] text-slate-500">Coût : {formatFCFA(p.costHT)} • Marge : <strong className="text-emerald-700">{coeff}x</strong></p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="font-black text-xs sm:text-sm text-slate-950 tabular-nums mr-1">{formatFCFA(p.priceHT)}</span>
                        <button type="button" onClick={() => { setEditingPrestationRef(p.ref); setPrestationForm({ ...p }); }} className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 cursor-pointer" title="Modifier">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            requestDelete(`Prestation ${p.ref}`, p.description, () => {
                              setPrestations((prev) => prev.filter((x) => x.ref !== p.ref));
                              notify(`Prestation ${p.ref} supprimée.`);
                            })
                          }
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= 7. ARCHIVES & partage inter-entités (CRUD COMPLET) ================= */}
        {activeTab === 'archives' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold tracking-wider text-red-600">
                  Coffre-fort documentaire &amp; partage écosystème Magatte NIANG
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-950">
                  Archivage des dossiers &amp; partage inter-entités ({archives.length})
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={exportFullGedBackup}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  title="Exporter toute la base SERMA BTP pour la GED MNDA 10 To"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Sauvegarde GED / MNDA</span>
                </button>
                <label className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Restaurer</span>
                  <input type="file" accept="application/json" onChange={importFullGedBackup} className="hidden" />
                </label>
                <div className="relative w-full sm:w-56">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input type="text" value={archiveSearch} onChange={(e) => setArchiveSearch(e.target.value)} placeholder="Rechercher un dossier..." className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs" />
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmitArchive} className={`grid grid-cols-1 md:grid-cols-12 gap-3 p-5 rounded-2xl border ${editingArchiveId ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'}`}>
              <input type="text" required value={archiveForm.title} onChange={(e) => setArchiveForm({ ...archiveForm, title: e.target.value })} placeholder="Intitulé du dossier / document *" className="md:col-span-4 px-3 py-2.5 rounded-xl bg-white border border-slate-300 text-xs font-semibold" />
              <select value={archiveForm.folder} onChange={(e) => setArchiveForm({ ...archiveForm, folder: e.target.value })} className="md:col-span-2 px-3 py-2.5 rounded-xl bg-white border border-slate-300 text-xs">
                <option>Offres &amp; marchés 2026</option>
                <option>Facturation &amp; décomptes</option>
                <option>Comptabilité &amp; trésorerie</option>
                <option>Cautions &amp; contrats</option>
                <option>Fiscalité &amp; institutionnel</option>
              </select>
              <label className="md:col-span-3 px-3 py-2.5 rounded-xl bg-white border border-dashed border-red-300 text-xs text-slate-600 flex items-center gap-2 cursor-pointer hover:bg-red-50/40 truncate">
                <Upload className="w-4 h-4 text-red-600 shrink-0" />
                <span className="truncate">{archiveForm.fileName || 'Joindre fichier (PDF, Excel, Word)'}</span>
                <input type="file" onChange={handleArchiveFileSelect} className="hidden" />
              </label>
              <div className="md:col-span-3 flex gap-1.5">
                <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  <FolderArchive className="w-4 h-4" />
                  <span>{editingArchiveId ? 'Enregistrer' : 'Archiver'}</span>
                </button>
                {editingArchiveId && (
                  <button type="button" onClick={() => { setEditingArchiveId(null); setArchiveForm(emptyArchiveForm); }} className="px-3 py-2.5 rounded-xl bg-white border border-slate-300 text-xs cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>

            <div className="flex flex-wrap gap-2">
              {archiveFolders.map((f) => (
                <button key={f} type="button" onClick={() => setArchiveFolderFilter(f)} className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${archiveFolderFilter === f ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                  {f}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredArchives.map((doc) => (
                <div key={doc.id} className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-red-300 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-red-50 text-red-700 text-[10px] font-bold border border-red-100">{doc.folder}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] text-slate-400 font-semibold mr-1">{doc.date}</span>
                        <button type="button" onClick={() => { setEditingArchiveId(doc.id); setArchiveForm({ ...emptyArchiveForm, ...doc }); }} className="p-1 rounded-lg text-slate-400 hover:text-amber-600 cursor-pointer" title="Modifier">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            requestDelete(doc.title, doc.fileName, () => {
                              setArchives((prev) => prev.filter((x) => x.id !== doc.id));
                              notify('Dossier supprimé des archives.');
                            })
                          }
                          className="p-1 rounded-lg text-slate-400 hover:text-red-600 cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-sm font-black text-slate-950 leading-snug">{doc.title}</h3>
                    <p className="text-xs text-slate-500 font-mono truncate">{doc.fileName}</p>
                    {doc.notes && <p className="text-xs text-slate-600">{doc.notes}</p>}

                    <div className="pt-2 border-t border-slate-100 space-y-1.5">
                      <span className="text-[10px] font-bold tracking-wider text-slate-400 block">Partagé avec :</span>
                      <div className="flex flex-wrap gap-1.5">
                        {(doc.sharedWith || []).length === 0 ? (
                          <span className="text-[11px] text-slate-400 italic">Interne SERMA BTP uniquement</span>
                        ) : (
                          doc.sharedWith.map((entId) => {
                            const ent = ECOSYSTEM_ENTITIES.find((e) => e.id === entId);
                            return (
                              <span key={entId} className="px-2 py-0.5 rounded-md text-[10px] font-bold text-white" style={{ backgroundColor: ent?.color || '#334155' }}>
                                {ent?.name.split(' (')[0] || entId}
                              </span>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                    <button type="button" onClick={() => openShareModal(doc)} className="flex-1 py-2 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Partager (Entités / Email / WA)</span>
                    </button>
                    <button type="button" onClick={() => copyShareSummary(doc)} className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
                      {copiedId === doc.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Bordereau</span>
                    </button>
                    {doc.fileDataUrl && (
                      <a href={doc.fileDataUrl} download={doc.fileName} className="py-2 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1">
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 8. PARAMÈTRES (VOS DONNÉES / RIB BIS) ================= */}
        {activeTab === 'parametres' && (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6 max-w-4xl">
            <div>
              <span className="text-xs font-bold tracking-wider text-red-600">Feuille « Vos données » de FACTURES_SERMA_BTP.xlsm</span>
              <h2 className="text-xl font-black text-slate-950">Coordonnées officielles, fiscales &amp; bancaires SERMA BTP</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                { label: 'Raison sociale', key: 'companyName' },
                { label: 'Forme juridique', key: 'legalForm' },
                { label: 'Adresse siège social', key: 'address' },
                { label: 'R.C.C.M', key: 'rccm' },
                { label: 'NINEA', key: 'ninea' },
                { label: 'Email officiel', key: 'email' },
                { label: 'Banque', key: 'bankName' },
                { label: 'Code banque', key: 'bankCode' },
                { label: 'Code guichet', key: 'branchCode' },
                { label: 'Numéro de compte', key: 'accountNumber' },
                { label: 'Clé RIB', key: 'ribKey' },
                { label: 'Responsable RAF', key: 'rafManager' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">{field.label}</label>
                  <input type="text" value={settings[field.key] || ''} onChange={(e) => setSettings({ ...settings, [field.key]: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold" />
                </div>
              ))}
            </div>
            {/* Cachet électronique officiel SERMA BTP */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-sm font-black text-slate-900">Cachet électronique officiel SERMA BTP</h3>
                <p className="text-xs text-slate-600">
                  Apposé automatiquement sur vos factures, devis et offres PDF. Vous pouvez utiliser le sceau certifié par défaut ou importer votre propre cachet PNG transparent.
                </p>
                <div className="flex flex-wrap gap-2 pt-1.5">
                  <label className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Importer un cachet (PNG/JPG)</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={(ev) => {
                        const f = ev.target.files?.[0];
                        if (!f) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          setSettings({ ...settings, stampImageUrl: String(reader.result || '') });
                          notify('Cachet électronique personnalisé enregistré.');
                        };
                        reader.readAsDataURL(f);
                      }}
                    />
                  </label>
                  {settings.stampImageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setSettings({ ...settings, stampImageUrl: '' });
                        notify('Cachet vectoriel certifié par défaut rétabli.');
                      }}
                      className="px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      Rétablir sceau par défaut
                    </button>
                  )}
                </div>
              </div>
              <div
                className="shrink-0 bg-white p-3 rounded-xl border border-slate-200"
                dangerouslySetInnerHTML={{ __html: buildSermaElectronicStampSvg(settings, 'SERMA-2026') }}
              />
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Modifications enregistrées automatiquement pour toutes vos Factures, devis et offres A4.</span>
            </div>
          </div>
        )}
      </div>

      {/* ================= POPUP CONFIRMATION SUPPRESSION (OUI / NON) ================= */}
      {deleteConfirm && (
        <div
          className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDeleteConfirm(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 space-y-5 shadow-2xl border border-slate-200 animate-page-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black text-slate-950">Confirmer la suppression</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Êtes-vous sûr(e) de vouloir supprimer définitivement cette donnée ?
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-0.5">
              <div className="font-black text-slate-950">{deleteConfirm.label}</div>
              {deleteConfirm.detail && <div className="text-slate-500">{deleteConfirm.detail}</div>}
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
              >
                Non, annuler
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md shadow-red-600/25 cursor-pointer"
              >
                Oui, supprimer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODALE Partage inter-entités (compacte, en-tête & pied toujours visibles) ================= */}
      {typeof document !== 'undefined' &&
        shareModalDoc &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setShareModalDoc(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* En-tête toujours visible */}
              <div className="shrink-0 px-6 py-4 border-b border-slate-100 flex items-start justify-between gap-3 bg-white">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold tracking-wider text-red-600 block">
                    Partage inter-entités · Écosystème Magatte NIANG
                  </span>
                  <h3 className="text-base font-black text-slate-950 mt-0.5 line-clamp-2 leading-snug">
                    {shareModalDoc.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShareModalDoc(null)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Corps compact 2 colonnes avec scroll interne si besoin */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ECOSYSTEM_ENTITIES.map((ent) => {
                    const checked = shareEntities.includes(ent.id);
                    return (
                      <label
                        key={ent.id}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-all ${
                          checked ? 'border-red-500 bg-red-50/50' : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setShareEntities((prev) =>
                              prev.includes(ent.id) ? prev.filter((x) => x !== ent.id) : [...prev, ent.id]
                            )
                          }
                          className="accent-red-600 w-4 h-4 shrink-0"
                        />
                        <Building2 className="w-4 h-4 shrink-0" style={{ color: ent.color }} />
                        <span className="text-xs font-bold text-slate-800 leading-tight">{ent.name}</span>
                      </label>
                    );
                  })}
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Note de transmission</label>
                  <textarea
                    rows={2}
                    value={shareNote}
                    onChange={(e) => setShareNote(e.target.value)}
                    placeholder="Ex. : Pour visa direction générale ou transmission client..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-red-600"
                  />
                </div>

                {/* Partage externe : sociétés & personnes hors des 7 entités */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div>
                    <span className="text-[11px] font-black text-slate-900 block">
                      Partage externe (sociétés &amp; personnes hors des 7 entités)
                    </span>
                    <span className="text-[10.5px] text-slate-500">
                      Transmettez directement par e-mail ou WhatsApp à un client, partenaire, bureau de contrôle ou sous-traitant.
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="flex gap-1.5">
                      <input
                        type="email"
                        value={shareExternalEmail}
                        onChange={(e) => setShareExternalEmail(e.target.value)}
                        placeholder="email@societe-externe.sn"
                        className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900"
                      />
                      <button
                        type="button"
                        onClick={handleExternalShareEmail}
                        className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        title="Partager par e-mail"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>E-mail</span>
                      </button>
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="tel"
                        value={shareExternalWhatsapp}
                        onChange={(e) => setShareExternalWhatsapp(e.target.value)}
                        placeholder="+221 77 000 00 00"
                        className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                      <button
                        type="button"
                        onClick={handleExternalShareWhatsapp}
                        className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        title="Partager par WhatsApp"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </div>
                  {(shareModalDoc.externalShares || []).length > 0 && (
                    <div className="pt-2 border-t border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Envois externes tracés :</span>
                      <div className="flex flex-wrap gap-1.5">
                        {shareModalDoc.externalShares.slice(0, 6).map((ex, i) => (
                          <span
                            key={i}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                              ex.channel === 'whatsapp'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {ex.channel === 'whatsapp' ? 'WA' : 'Email'} · {ex.target}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Pied de page toujours visible */}
              <div className="shrink-0 px-6 py-3.5 border-t border-slate-100 bg-slate-50/80 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShareModalDoc(null)}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleSaveShare}
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-sm cursor-pointer"
                >
                  Valider le partage
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* ================= APERÇU EXÉCUTIF FACTURE / DEVIS (IMPRESSION 1 PAGE A4 PROPRE) ================= */}
      {previewInvoice && (() => {
        const t = calcInvoiceTotals(previewInvoice);
        return (
          <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setPreviewInvoice(null)}>
            <div className="bg-white rounded-3xl max-w-2xl w-full p-7 sm:p-9 space-y-5 shadow-2xl my-auto border border-slate-200" onClick={(e) => e.stopPropagation()}>
              <div className="h-1.5 rounded-full bg-gradient-to-r from-red-700 via-red-600 to-slate-950" />
              <div className="flex items-start justify-between border-b-2 border-red-600 pb-4 gap-4">
                <div className="flex items-center gap-3">
                  <img src="/img/LOGO.png" alt="SERMA BTP" className="h-20 w-auto object-contain" />
                  <div>
                    <h3 className="text-xl font-black text-slate-950">{settings.companyName} <span className="text-red-600">{settings.legalForm}</span></h3>
                    <p className="text-[11px] text-slate-900 font-bold">{settings.address}</p>
                    <p className="text-[10.5px] text-slate-500">Tél : {settings.phones} • {settings.email}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black">
                    {previewInvoice.docType} N° {previewInvoice.id}
                  </span>
                  <p className="text-xs text-slate-600 mt-1.5 font-semibold">Date : {previewInvoice.date}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3.5 rounded-xl border-l-4 border-slate-900">
                  <span className="font-bold text-slate-400 text-[10px] block">Client / Maître d’ouvrage</span>
                  <strong className="text-sm text-slate-950">{previewInvoice.clientName}</strong>
                </div>
                <div className="bg-red-50/60 p-3.5 rounded-xl border-l-4 border-red-600">
                  <span className="font-bold text-red-700 text-[10px] block">Objet</span>
                  <span className="font-bold text-slate-900">{previewInvoice.projectTitle}</span>
                </div>
              </div>

              <table className="w-full text-xs border-collapse border border-slate-200">
                <thead>
                  <tr className="bg-slate-950 text-white text-[10px]">
                    <th className="py-2.5 px-3 text-left">Réf</th>
                    <th className="py-2.5 px-3 text-left">Désignation</th>
                    <th className="py-2.5 px-3 text-center">Qté</th>
                    <th className="py-2.5 px-3 text-right">PU HT</th>
                    <th className="py-2.5 px-3 text-right">Montant HT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {previewInvoice.lines.map((l, i) => (
                    <tr key={i} className={i % 2 === 1 ? 'bg-slate-50/70' : ''}>
                      <td className="py-2.5 px-3 font-bold text-red-700">{l.ref}</td>
                      <td className="py-2.5 px-3 text-slate-900">{l.description}</td>
                      <td className="py-2.5 px-3 text-center font-semibold">{l.qty}</td>
                      <td className="py-2.5 px-3 text-right">{formatFCFA(l.unitPriceHT)}</td>
                      <td className="py-2.5 px-3 text-right font-bold">{formatFCFA(l.qty * l.unitPriceHT)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                <div className="sm:col-span-7 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-700 leading-relaxed">
                  <span className="text-[10px] font-bold text-slate-400 block mb-1">
                    {previewInvoice.docType === 'Reçu de paiement' ? 'Quittance de règlement' : 'Arrêté en toutes lettres (SYSCOHADA)'}
                  </span>
                  {previewInvoice.docType === 'Reçu de paiement' ? 'Reçu la somme totale de :' : 'Arrêté le présent document à la somme de :'}<br />
                  <strong className="text-slate-950 capitalize">
                    {numberToFrenchWords(t.netToPay)} francs CFA {Number(previewInvoice.tvaRate || 0) > 0 ? 'TTC' : 'HT'}
                  </strong>.
                </div>
                <div className="sm:col-span-5 rounded-xl border border-slate-200 overflow-hidden text-xs">
                  <div className="flex justify-between px-3 py-2 border-b border-slate-100"><span>Total HT</span><strong>{formatFCFA(t.totalHT)}</strong></div>
                  {Number(previewInvoice.tvaRate || 0) > 0 ? (
                    <div className="flex justify-between px-3 py-2 border-b border-slate-100"><span>TVA ({Math.round((previewInvoice.tvaRate || 0) * 100)}%)</span><strong>{formatFCFA(t.tvaAmount)}</strong></div>
                  ) : (
                    <div className="flex justify-between px-3 py-2 border-b border-slate-100 text-slate-500"><span>TVA (Hors Taxe)</span><strong>Non applicable</strong></div>
                  )}
                  {t.brsAmount > 0 && <div className="flex justify-between px-3 py-2 border-b border-slate-100 text-amber-700"><span>BRS</span><strong>- {formatFCFA(t.brsAmount)}</strong></div>}
                  <div className="flex justify-between px-3 py-2.5 bg-red-600 text-white font-black text-sm">
                    <span>
                      {previewInvoice.docType === 'Reçu de paiement'
                        ? `Montant reçu (${Number(previewInvoice.tvaRate || 0) > 0 ? 'TTC' : 'HT'})`
                        : `Net à payer (${Number(previewInvoice.tvaRate || 0) > 0 ? 'TTC' : 'HT'})`}
                    </span>
                    <span>{formatFCFA(t.netToPay)}</span>
                  </div>
                </div>
              </div>

              {/* QR Code d'authenticité + Cachet électronique officiel SERMA BTP (sans Bon pour accord) */}
              <div className="flex flex-wrap items-end justify-between gap-4 pt-2">
                <div dangerouslySetInnerHTML={{ __html: buildInvoiceQrHtml(previewInvoice, settings, t) }} />
                <div className="text-right">
                  <div className="text-xs font-extrabold text-slate-900">Pour {settings.companyName} {settings.legalForm}</div>
                  <div className="text-[10.5px] font-bold text-red-600 mb-1">La Direction / Service RAF ({settings.rafManager})</div>
                  <div dangerouslySetInnerHTML={{ __html: buildSermaElectronicStampSvg(settings, previewInvoice.id) }} />
                </div>
              </div>

              {/* Pied de page : Coordonnées bancaires + NINEA & RCCM uniquement en pied de page */}
              <div className="border-t-2 border-slate-900 pt-3 space-y-2">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[10.5px] text-slate-700 text-center">
                  <strong>Coordonnées bancaires — {settings.bankName} :</strong> Code <strong>{settings.bankCode}</strong> • Guichet <strong>{settings.branchCode}</strong> • Compte <strong>{settings.accountNumber}</strong> • Clé RIB <strong>{settings.ribKey}</strong>
                </div>
                <div className="text-center text-[10px] text-slate-500">
                  <strong>{settings.companyName} {settings.legalForm}</strong> • RCCM : <strong>{settings.rccm}</strong> • NINEA : <strong>{settings.ninea}</strong>
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <button type="button" onClick={() => setPreviewInvoice(null)} className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer">
                  Fermer
                </button>
                <button
                  type="button"
                  onClick={() => openShareForInvoice(previewInvoice)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" /> Partager (Entités / Email / WA)
                </button>
                <button
                  type="button"
                  onClick={() => printInvoiceDocument(previewInvoice, settings, t)}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md shadow-red-600/20 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Imprimer / Enregistrer PDF (1 page A4)
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ================= APERÇU EXÉCUTIF OFFRE (IMPRESSION 1 PAGE A4 PROPRE) ================= */}
      {previewOffer && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setPreviewOffer(null)}>
          <div className="bg-white rounded-3xl max-w-2xl w-full p-7 sm:p-9 space-y-5 shadow-2xl my-auto border border-slate-200" onClick={(e) => e.stopPropagation()}>
            <div className="h-1.5 rounded-full bg-gradient-to-r from-red-700 via-red-600 to-slate-950" />
            <div className="text-center border-b-2 border-red-600 pb-4 space-y-1">
              <img src="/img/LOGO.png" alt="SERMA BTP" className="h-12 mx-auto" />
              <h3 className="text-lg font-black text-slate-950">Offre technique &amp; financière SERMA BTP {previewOffer.number}</h3>
              <p className="text-xs font-bold text-red-600">Client : {previewOffer.clientName}</p>
              <p className="text-sm font-black text-slate-900">Projet : {previewOffer.projectTitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="font-black text-red-700 mb-1.5">I. À la charge de SERMA BTP</h4>
                <ul className="list-disc pl-4 space-y-1 text-slate-700">
                  {previewOffer.sermaScope.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <h4 className="font-black text-slate-900 mb-1.5">II. À la charge du client</h4>
                <ul className="list-disc pl-4 space-y-1 text-slate-700">
                  {previewOffer.clientScope.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-red-50/70 border border-red-200 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-slate-800 block">Délai de livraison : {previewOffer.deliveryDelay}</span>
                <span className="text-[11px] text-slate-600">Validité : {previewOffer.validityDays} jours · Prix forfaitaire</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-slate-500 block">Forfait HT</span>
                <strong className="text-lg text-red-600">{formatFCFA(previewOffer.amountHT)}</strong>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPreviewOffer(null)} className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer">
                Fermer
              </button>
              <button
                type="button"
                onClick={() => printOfferDocument(previewOffer, settings)}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md shadow-red-600/20 cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Imprimer / Enregistrer PDF (1 page A4)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
