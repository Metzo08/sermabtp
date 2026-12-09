import React, { useState } from 'react';
import { Calculator, X, Check, Building, FileText, ArrowRight, ShieldAlert } from 'lucide-react';

const projectTypes = [
  { id: 'batiment', name: 'Bâtiment Résidentiel / Commercial', basePrice: 280000, unit: 'm²' },
  { id: 'hangar', name: 'Hangar Industriel / Charpente Métallique', basePrice: 190000, unit: 'm²' },
  { id: 'etude', name: 'Étude d\'Ingénierie & Calculs Structures', basePrice: 15000, unit: 'm²' },
  { id: 'vrd', name: 'Voiries & Réseaux Divers (VRD)', basePrice: 140000, unit: 'm²' },
  { id: 'renovation', name: 'Rénovation & Renforcement Structurel', basePrice: 120000, unit: 'm²' },
];

export default function CostEstimator({ isOpen, onClose, onApplyToContact }) {
  const [selectedType, setSelectedType] = useState(projectTypes[0].id);
  const [surface, setSurface] = useState(250);
  const [finishing, setFinishing] = useState('standing'); // eco (0.85), standing (1.0), prestige (1.35)
  const [needStudy, setNeedStudy] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const currentType = projectTypes.find((p) => p.id === selectedType) || projectTypes[0];

  const finishingMultiplier = finishing === 'eco' ? 0.85 : finishing === 'prestige' ? 1.35 : 1.0;
  const studyAddon = needStudy && selectedType !== 'etude' ? surface * 12000 : 0;

  const estimatedTotal = Math.round(surface * currentType.basePrice * finishingMultiplier + studyAddon);
  const grosOeuvre = Math.round(estimatedTotal * 0.58);
  const secondOeuvre = Math.round(estimatedTotal * 0.32);
  const etudesPilotage = estimatedTotal - (grosOeuvre + secondOeuvre);

  const formatFCFA = (val) => {
    return new Intl.NumberFormat('fr-FR').format(val) + ' FCFA';
  };

  const handleSendToContact = () => {
    if (onApplyToContact) {
      onApplyToContact({
        projectType: currentType.name,
        surface: `${surface} m²`,
        finishing,
        estimatedTotal: formatFCFA(estimatedTotal),
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-150 overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 sm:p-7 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold mb-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>Simulateur Prédictif BTP</span>
          </div>
          <h3 className="text-2xl font-extrabold text-white">
            Estimateur de Projet & devis Prévisionnel
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Obtenez en 3 clics une estimation budgétaire indicative basée sur les ratios moyens du marché sénégalais.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Step 1: Project Type */}
          <div>
            <label className="block text-xs font-bold tracking-wider text-slate-600 mb-2">
              1. Type d'ouvrage ou de prestation
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {projectTypes.map((pt) => (
                <button
                  key={pt.id}
                  onClick={() => setSelectedType(pt.id)}
                  className={`p-3 rounded-xl text-left border text-xs sm:text-sm font-semibold transition-all ${
                    selectedType === pt.id
                      ? 'bg-red-50 border-red-500 text-slate-900 shadow-sm ring-1 ring-red-500'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold">{pt.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Surface Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold tracking-wider text-slate-600">
                2. Surface totale approximative
              </label>
              <span className="text-base font-extrabold text-red-600 bg-red-50 px-3 py-1 rounded-lg border border-red-200">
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
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>50 m²</span>
              <span>1 000 m²</span>
              <span>2 500 m²</span>
              <span>5 000 m²</span>
            </div>
          </div>

          {/* Step 3: Finishes & Options */}
          {selectedType !== 'etude' && (
            <div>
              <label className="block text-xs font-bold tracking-wider text-slate-600 mb-2">
                3. Gamme de finitions / Spécifications
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'eco', label: 'Standard', desc: 'Ratios optimisés' },
                  { id: 'standing', label: 'Moyen / Bon Standing', desc: 'Matériaux certifiés' },
                  { id: 'prestige', label: 'Haut Standing', desc: 'Finitions de luxe' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFinishing(f.id)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      finishing === f.id
                        ? 'bg-slate-900 border-slate-900 text-white'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold">{f.label}</div>
                    <div className="text-[10px] opacity-75">{f.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results Summary Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
              <div>
                <span className="text-[11px] tracking-wider text-red-500 font-bold">
                  Estimation Globale Indicative (TTC)
                </span>
                <div className="text-2xl sm:text-3xl font-black text-red-500">
                  {formatFCFA(estimatedTotal)}
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400">Équivalent devises</span>
                <div className="text-sm font-semibold text-slate-300">
                  ~ {new Intl.NumberFormat('fr-FR').format(Math.round(estimatedTotal / 655.957))} €
                </div>
              </div>
            </div>

            {/* Breakdown */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <span className="block text-[10px] text-slate-400">Gros Œuvre / Structure</span>
                <span className="text-xs font-bold text-white">{formatFCFA(grosOeuvre)}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <span className="block text-[10px] text-slate-400">Second Œuvre & Finitions</span>
                <span className="text-xs font-bold text-white">{formatFCFA(secondOeuvre)}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                <span className="block text-[10px] text-slate-400">Études & Pilotage OPC</span>
                <span className="text-xs font-bold text-white">{formatFCFA(etudesPilotage)}</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 mt-4 leading-tight italic">
              * Ce simulateur fournit une estimation indicative basée sur les métrés moyens constatés. Seule une étude géotechnique et d'exécution permet un chiffrage contractuel précis.
            </p>
          </div>

          {/* Action Button */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
            <button
              onClick={onClose}
              className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors"
            >
              Fermer
            </button>
            <button
              onClick={handleSendToContact}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
            >
              <span>Valider et Demander un Devis Précis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
