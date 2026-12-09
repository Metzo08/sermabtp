import React, { useState } from 'react';
import { SlidersHorizontal, CheckCircle2, ShieldCheck, Layers, Sparkles } from 'lucide-react';

const comparisonCases = [
  {
    id: 'rehabilitation-facade-dakar',
    title: 'Réhabilitation siège social · Mur-rideau & Alucobond',
    subtitle: 'Diagnostic NDT, reprise en sous-œuvre BA et modernisation architecturale de façade.',
    beforeImg: '/img/illustrations/rehab-avant.jpg',
    beforeLabel: 'AVANT : Façade existante fissurée',
    afterImg: '/img/illustrations/rehab-apres.jpg',
    afterLabel: 'APRÈS : Mur-rideau & Alucobond',
    details: [
      { label: 'Diagnostic NDT', value: 'Auscultation béton & aciers HA (Scléromètre MPa / Ferroscan)' },
      { label: 'Reprise structurelle', value: 'Renforcement des porteurs BA, balcons & étanchéité' },
      { label: 'Enveloppe moderne', value: 'Mur-rideau double vitrage & panneaux composites Alucobond' },
      { label: 'Parvis & VRD', value: 'Auvent vitré en console & reprise complète du parvis' },
    ],
  },
  {
    id: 'imperial-brands',
    title: 'Siège IMPERIAL BRANDS (ex-MTOA) à Dakar',
    subtitle: 'Expertise structurelle TCE, renforcement de planchers BA et restructuration complète.',
    beforeImg: '/img/real-projects/imperial-brands-before.jpg',
    beforeLabel: 'AVANT : Bâtiment existant',
    afterImg: '/img/real-projects/imperial-brands-1.jpg',
    afterLabel: 'APRÈS : Siège IMPERIAL BRANDS réhabilité',
    details: [
      { label: 'Auscultation in situ', value: 'Essais Pundit Lab, sondages & vérification portance' },
      { label: 'Consolidation BA', value: 'Renforcement poutres/poteaux selon Eurocode 2' },
      { label: 'Façade contemporaine', value: 'Habillage architectural & performance thermique' },
      { label: 'Conformité SSI', value: 'Validation bureau de contrôle & sécurité incendie' },
    ],
  },
  {
    id: 'marche-odobere-3d',
    title: 'Marché d’Odobéré · Modélisation BIM 3D / Rendu EXE',
    subtitle: 'De la maquette d’étude structurelle 3D aux plans d’exécution livrés par SERMA BTP.',
    beforeImg: '/img/projets-serma/marche-odobere/09.jpg',
    beforeLabel: 'ÉTUDE : Modèle structurel BIM 3D',
    afterImg: '/img/projets-serma/marche-odobere/01.jpg',
    afterLabel: 'LIVRABLE : Projet architectural d’exécution',
    details: [
      { label: 'Modélisation BIM', value: 'Ossature béton armé (BA) & couverture métallique (CM)' },
      { label: 'Calculs Eurocodes', value: 'Vérification au vent & descentes de charges RSA' },
      { label: 'Fonctionnalité ERP', value: 'Étals ventilés, circulations & assainissement EP' },
      { label: 'Livrables EXE', value: 'Plans de coffrage, ferraillage HA & maquette 3D' },
    ],
  },
];

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);

  const currentCase = comparisonCases[activeCaseIndex];

  const handleSliderMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPosition(Math.max(0, Math.min(100, (x / rect.width) * 100)));
  };

  const handleTouchMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
    setSliderPosition(Math.max(0, Math.min(100, (x / rect.width) * 100)));
  };

  return (
    <section id="comparateur" className="py-12 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold tracking-wider">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Diagnostic NDT &amp; Transformation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Comparateur interactif Avant / Après
          </h2>
          <p className="text-slate-600 text-sm">{currentCase.subtitle}</p>

          <div className="flex flex-wrap gap-2 pt-3">
            {comparisonCases.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveCaseIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeCaseIndex === idx
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div
            className="relative aspect-[16/9] max-h-[520px] w-full rounded-2xl overflow-hidden shadow-lg select-none cursor-ew-resize border border-slate-200 bg-slate-900"
            onMouseMove={handleSliderMove}
            onTouchMove={handleTouchMove}
          >
            <img
              src={currentCase.afterImg}
              alt={currentCase.afterLabel}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold shadow">
              {currentCase.afterLabel}
            </div>

            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={currentCase.beforeImg}
                alt={currentCase.beforeLabel}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-lg bg-slate-900/90 text-white text-xs font-bold shadow">
                {currentCase.beforeLabel}
              </div>
            </div>

            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg border-2 border-white">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {currentCase.details.map((d, i) => {
              const Icon = i === 0 ? ShieldCheck : i === 1 ? Layers : i === 2 ? Sparkles : CheckCircle2;
              return (
                <div key={d.label} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-700 mb-1">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{d.label}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{d.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
