import React, { useState } from 'react';
import { Layers, CheckCircle2, ArrowRight, Cpu } from 'lucide-react';
import { Link } from '../context/RouterContext';

const layers = [
  {
    id: 'fondations',
    step: 'PHASE 01',
    title: 'Géotechnique amont, fondations spéciales & radiers BA',
    subtitle: 'Ancrage structurel & Eurocode 7',
    image: '/img/real-projects/fondations-reelles.jpg',
    specs: [
      'Radiers généraux de 90 cm anti-poinçonnement (IGH Mandela R+9 Dakar & R+11 Bamako)',
      'Pieux forés, semelles filantes et modélisation calée sur les essais SB-S LABO (C2 & A3)',
      'Massifs spéciaux pour cuves d’hydrocarbures de 5 000 m³ et pylônes de 75 m',
    ],
    desc: 'Tout ouvrage pérenne repose sur une reconnaissance rigoureuse des sols. SERMA BTP dimensionne les fondations profondes et radiers de grande épaisseur pour éliminer tout risque de tassement différentiel.',
  },
  {
    id: 'structure',
    step: 'PHASE 02',
    title: 'Superstructure en béton armé (BA) & sécurité incendie IGH',
    subtitle: 'Usage résidentiel, commercial ERP/IGH & industriel',
    image: '/img/real-projects/immeuble-sow-3d.jpg',
    specs: [
      'Tenue au feu 4h en sous-sol et 2h en superstructure selon la réglementation IGH',
      'Grandes portées et contrôle des contre-flèches (amphithéâtre 250 places IRMAP / ARMP)',
      'Plans EXE de coffrage et ferraillage HA modélisés sous RSA, CBS, Expert BA et Revit BIM',
    ],
    desc: 'Les poteaux, voiles de contreventement, noyaux d’ascenseurs et planchers font l’objet de notes de calcul Eurocode 2 / BAEL 91 approuvées par les bureaux de contrôle agréés.',
  },
  {
    id: 'metal',
    step: 'PHASE 03',
    title: 'Charpente métallique (CM) par nuance d’acier & pylônes',
    subtitle: 'Acier S235/S355, Galvanisé ISO 1461 & Inox 304L/316L',
    image: '/images/serma/hangar-agl-bel-air-01.jpg',
    specs: [
      'Acier laminé S235/S355 : hangars > 42 m (AGL) et marchés couverts 6 000 m²',
      'Acier galvanisé ISO 1461 : pylônes télécoms de 15 m, 65 m et 75 m (SONATEL, FREE)',
      'Profilés PRS & tôle Inox pliée : 25+ stations-service (SHELL, OLA, ORYX) et cuves 5 000 m³',
    ],
    desc: 'Modélisées sous Tekla Structures et RSA selon l’Eurocode 3 et les règles CM66, nos charpentes garantissent légèreté, rapidité de montage et résistance au vent côtier.',
  },
  {
    id: 'finitions',
    step: 'PHASE 04',
    title: 'Lots techniques (MEP / SSI), supervision MOE & réception DOE',
    subtitle: 'VRD, CFO/CFA, CVC, OPC & auscultation NDT',
    image: '/img/real-projects/project-bg2.jpg',
    specs: [
      'Synthèse BIM 3D des lots techniques : électricité CFO/CFA, CVC, plomberie et SSI',
      'Pilotage MOE / AMO / OPC et contrôle HSE jusqu’au Dossier des Ouvrages Exécutés (DOE)',
      'Campagnes d’auscultation NDT (Pundit Lab, scléromètre MPa, Ferroscan HA)',
    ],
    desc: 'De la synthèse multi-lots jusqu’aux procès-verbaux de réception contradictoire, SERMA BTP sécurise chaque interface technique de votre chantier.',
  },
];

export default function InteractiveBIMViewer() {
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);
  const currentLayer = layers[activeLayerIndex];

  return (
    <section className="py-14 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Méthodologie séquentielle SERMA BTP</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Anatomie technique d&apos;un ouvrage en 4 phases
          </h2>
        </div>

        {/* Sélecteur sobre des 4 phases */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {layers.map((layer, idx) => {
            const isSelected = idx === activeLayerIndex;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveLayerIndex(idx)}
                className={`p-4 rounded-xl text-left transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-red-600 text-white border-red-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-red-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-black tracking-wider ${isSelected ? 'text-red-100' : 'text-red-600'}`}>
                    {layer.step}
                  </span>
                  <Layers className="w-4 h-4 opacity-75" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold line-clamp-2 leading-snug">
                  {layer.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Détail aéré */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block px-3 py-1 rounded-md bg-red-50 text-red-700 text-xs font-bold">
              {currentLayer.subtitle}
            </span>

            <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
              {currentLayer.title}
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed">
              {currentLayer.desc}
            </p>

            <div className="space-y-2 pt-1">
              {currentLayer.specs.map((spec, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/realisations"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-red-600 hover:text-red-700 group"
              >
                <span>Voir les réalisations associées</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200">
              <img
                src={currentLayer.image}
                alt={currentLayer.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
