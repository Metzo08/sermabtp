import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { PageHero, Reveal } from '../components/MotionEffects';

const projectTypes = [
  {
    id: 'batiment',
    name: 'Bâtiment Béton armé (BA) · Résidentiel, Commercial ERP ou IGH',
    basePrice: 280000,
    desc: 'Villas contemporaines, immeubles R+, bureaux, établissements ERP',
  },
  {
    id: 'hangar',
    name: 'Charpente métallique (CM) & hangar industriel',
    basePrice: 190000,
    desc: 'Acier S235 / S355, acier galvanisé ISO 1461, stations-service PRS / Inox',
  },
  {
    id: 'etude',
    name: 'Études techniques (APS / APD / EXE), BIM 3D & notes de calcul',
    basePrice: 15000,
    desc: 'Modélisation RSA / Tekla / Revit, plans de coffrage, ferraillage & DAO / DCE',
  },
  {
    id: 'vrd',
    name: 'Ouvrages hydrauliques, ponts, dalots & VRD',
    basePrice: 140000,
    desc: 'Châteaux d’eau BA, bassins, voiries lourdes et assainissement EP',
  },
  {
    id: 'renovation',
    name: 'Diagnostic NDT, réhabilitation & surélévation',
    basePrice: 120000,
    desc: 'Auscultation Ferroscan / Pundit Lab / Scléromètre et confortement BA / CM',
  },
];

export default function EstimatorPage() {
  const [selectedType, setSelectedType] = useState(projectTypes[0].id);
  const [surface, setSurface] = useState(300);
  const [finishing, setFinishing] = useState('standing');
  const [location, setLocation] = useState('dakar');

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const currentType = projectTypes.find((p) => p.id === selectedType) || projectTypes[0];

  const finishingMultiplier = finishing === 'eco' ? 0.85 : finishing === 'prestige' ? 1.35 : 1.0;
  const locationMultiplier = location === 'regions' ? 1.08 : 1.0;
  const studyAddon = selectedType !== 'etude' ? surface * 12000 : 0;

  const totalEstimate = Math.round(
    surface * currentType.basePrice * finishingMultiplier * locationMultiplier + studyAddon
  );
  const grosOeuvre = Math.round(totalEstimate * 0.58);
  const secondOeuvre = Math.round(totalEstimate * 0.32);
  const etudesPilotage = totalEstimate - (grosOeuvre + secondOeuvre);

  const formatFCFA = (val) => new Intl.NumberFormat('fr-FR').format(val) + ' FCFA';
  const formatEUR = (val) => '~ ' + new Intl.NumberFormat('fr-FR').format(Math.round(val / 655.957)) + ' €';

  const handleSubmitQuote = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          phone: contactPhone,
          projectType: currentType.name,
          surface,
          estimateTotal: totalEstimate,
          finishing,
          location,
          source: 'Simulateur de devis SERMA BTP',
        }),
      });
    } catch {
      // Mode hors-ligne
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setContactName('');
      setContactEmail('');
      setContactPhone('');
    }, 7000);
  };

  return (
    <div className="pt-16 sm:pt-20 pb-24 space-y-16 bg-white">
      <PageHero
        badge="Pré-chiffrage BPU / DQE indicatif"
        title="Simulateur de"
        highlight="devis en ligne"
        description="Estimez rapidement l’enveloppe budgétaire prévisionnelle de vos études techniques ou travaux BTP au Sénégal."
        backgroundImage="/img/illustrations/hero-devis.jpg"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Paramètres */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-8">
            <div className="space-y-3">
              <label className="block text-xs font-bold tracking-wider text-slate-700">
                1. Nature de l&apos;ouvrage ou de la prestation
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {projectTypes.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setSelectedType(pt.id)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedType === pt.id
                        ? 'bg-red-50/70 border-red-600 text-slate-900 ring-1 ring-red-600'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-bold text-sm text-slate-900">{pt.name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{pt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold tracking-wider text-slate-700">
                  2. Surface estimée du projet
                </label>
                <span className="text-base font-black text-red-700 bg-red-50 px-3.5 py-1 rounded-lg border border-red-200">
                  {surface} m²
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="5000"
                step="25"
                value={surface}
                onChange={(e) => setSurface(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
                <span>50 m²</span>
                <span>1 000 m²</span>
                <span>2 500 m²</span>
                <span>5 000 m²</span>
              </div>
            </div>

            {selectedType !== 'etude' && (
              <div className="space-y-3">
                <label className="block text-xs font-bold tracking-wider text-slate-700">
                  3. Niveau de spécifications
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'eco', label: 'Standard', desc: 'Ratios optimisés' },
                    { id: 'standing', label: 'Bon standing', desc: 'Matériaux certifiés' },
                    { id: 'prestige', label: 'Haut standing', desc: 'Prestations IGH / ERP' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFinishing(f.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        finishing === f.id
                          ? 'bg-red-600 border-red-600 text-white font-bold'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-xs font-bold">{f.label}</div>
                      <div className="text-[10px] opacity-80">{f.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <label className="block text-xs font-bold tracking-wider text-slate-700">
                4. Zone géographique
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'dakar', label: 'Dakar & Banlieue' },
                  { id: 'diamniadio', label: 'Diamniadio & Thiès' },
                  { id: 'regions', label: 'Autres régions' },
                ].map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setLocation(loc.id)}
                    className={`p-3 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                      location === loc.id
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {loc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Résultat & envoi */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 text-white border-t-4 border-red-600 shadow-lg space-y-5">
              <div>
                <span className="text-[11px] font-bold tracking-wider text-red-500">
                  Estimation budgétaire indicative HT
                </span>
                <div className="text-2xl sm:text-4xl font-black text-white mt-1 tabular-nums">
                  {formatFCFA(totalEstimate)}
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  Équivalent indicatif : {formatEUR(totalEstimate)}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-slate-800 text-center">
                <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700">
                  <span className="block text-[10px] text-slate-400">Gros œuvre BA/CM</span>
                  <span className="text-xs font-bold text-white">{formatFCFA(grosOeuvre)}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700">
                  <span className="block text-[10px] text-slate-400">Second œuvre</span>
                  <span className="text-xs font-bold text-white">{formatFCFA(secondOeuvre)}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700">
                  <span className="block text-[10px] text-slate-400">Études &amp; OPC</span>
                  <span className="text-xs font-bold text-white">{formatFCFA(etudesPilotage)}</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                * Ratio prévisionnel indicatif. Un devis contractuel DQE / BPU est établi après étude des plans architecturaux et des données géotechniques.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <h3 className="text-lg font-black text-slate-900">
                Recevoir une offre technique chiffrée
              </h3>
              <p className="text-xs text-slate-600">
                Transmettez votre simulation à la Direction Technique de SERMA BTP.
              </p>

              {submitted && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Simulation transmise. Un ingénieur SERMA BTP vous recontactera sous 24h.</span>
                </div>
              )}

              <form onSubmit={handleSubmitQuote} className="space-y-3">
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Nom complet ou société *"
                  className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="Adresse email professionnelle *"
                  className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="Téléphone / WhatsApp *"
                  className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Demander une proposition détaillée</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
