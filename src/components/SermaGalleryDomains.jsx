import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Layers,
  Radio,
  Fuel,
  Factory,
  Building2,
  ClipboardCheck,
  Droplets,
  Cpu,
  X,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';

export const SERMA_DOMAINS = [
  {
    id: 'modelisation',
    number: '01',
    title: 'Modélisation 3D & BIM',
    shortDesc: 'Maquettes numériques BIM, simulations aux éléments finis (FEM) et descentes de charges RSA.',
    coverImage: '/images/realisations/serma-modelisation-structurelle-3d-eurocodes.jpg',
    hasVideo: true,
    iconName: 'Layers',
    accentHex: '#DC2626',
    accentLabel: 'Pôle BIM & FEM',
    examples: [
      {
        title: 'Immeuble IGH R+11 Sadio Digue · ACI 2000 à Bamako (Mali)',
        location: 'ACI 2000, Bamako (Mali)',
        type: 'video',
        src: '/videos/serma-modelisation-r11-sadio-digue-bamako.mp4',
        description:
          'Modélisation structurelle 3D intégrale et simulation numérique réalisées par SERMA BTP pour un immeuble IGH R+11 : analyse modale, descentes de charges RSA et vérification des déformations.',
        softwareOrNorm: 'Robot Structural Analysis (RSA) · Revit BIM · Eurocodes 2 & 8',
        deliverable: 'Modèle 3D complet, notes de calcul et plans EXE BA',
      },
      {
        title: 'Analyse aux éléments finis (FEM) d’ossature métallique',
        location: 'Dakar, Sénégal',
        type: 'image',
        src: '/images/realisations/serma-modelisation-structurelle-3d-eurocodes.jpg',
        description:
          'Simulation numérique 3D d’une structure métallique sous sollicitations combinées et vent extrême côtier.',
        softwareOrNorm: 'Robot Structural Analysis (RSA) · Tekla Structures · Eurocode 3',
        deliverable: 'Cartographie des contraintes et carnets d’assemblages HR',
      },
      {
        title: 'Maquette 3D de charpente industrielle grande portée',
        location: 'Zone industrielle de Dakar',
        type: 'image',
        src: '/images/realisations/serma-charpente-modele-structure-3d.jpg',
        description:
          'Modélisation paramétrique 3D des portiques S355JR, fermes treillis et pannes Z avant usinage.',
        softwareOrNorm: 'Tekla Structures · AutoCAD 3D · NF EN 1993',
        deliverable: 'Plans de repérage 3D, nomenclatures acier et fichiers CNC',
      },
      {
        title: 'Jumeau numérique du Hangar logistique AGL',
        location: 'Rocade Bel Air, Dakar',
        type: 'image',
        src: '/images/serma/hangar-agl-bel-air-01.jpg',
        description:
          'Modélisation géométrique et calcul des travées métalliques grande hauteur pour plateforme logistique.',
        softwareOrNorm: 'BIM Structure · RSA · Eurocode 3',
        deliverable: 'Dossier d’exécution complet EXE',
      },
    ],
  },
  {
    id: 'pylone',
    number: '02',
    title: 'Pylônes télécoms & HT/MT',
    shortDesc: 'Calcul au vent et dimensionnement de pylônes télécoms (15 m à 75 m) et supports HT/MT.',
    coverImage: '/images/realisations/serma-structure-metallique-etages.jpg',
    iconName: 'Radio',
    accentHex: '#0284C7',
    accentLabel: 'Pôle grande hauteur',
    examples: [
      {
        title: 'Pylônes autoportants en treillis galvanisé (65 m à 75 m)',
        location: 'Sénégal & UEMOA',
        type: 'image',
        src: '/images/realisations/serma-structure-metallique-etages.jpg',
        description:
          'Étude de stabilité au vent extrême, cornières en acier galvanisé ISO 1461 et platines d’ancrage sur massif BA.',
        softwareOrNorm: 'RSA · Eurocode 1 (Vent) & Eurocode 3 Partie 3-1',
        deliverable: 'Note de calcul au vent, plans de tronçons et massif BA',
      },
      {
        title: 'Mâts d’éclairage grande hauteur & structures verticales',
        location: 'Plateformes portuaires & minières',
        type: 'image',
        src: '/images/sbs-presentation/sbs-page29-img25.jpeg',
        description:
          'Dimensionnement dynamique des mâts supportant des projecteurs lourds ou antennes en zone exposée.',
        softwareOrNorm: 'Calcul dynamique · NF EN 1993-3-1',
        deliverable: 'Plans de fût, couronne de tête et tiges d’ancrage',
      },
      {
        title: 'Supports d’énergie HT / MT & portiques de postes',
        location: 'Corridors énergétiques nationaux',
        type: 'image',
        src: '/images/energie.jpg',
        description:
          'Études d’ingénierie pour supports de lignes HT/MT et structures métalliques de postes électriques.',
        softwareOrNorm: 'CAO / DAO · Normes CENELEC & Eurocodes',
        deliverable: 'Plans d’exécution CM et carnets de boulonnerie HR',
      },
    ],
  },
  {
    id: 'station-service',
    number: '03',
    title: 'Stations-service & ICPE',
    shortDesc: 'Auvents métalliques PRS, chéneaux en tôle Inox pliée, cuves d’hydrocarbures et pistes VRD.',
    coverImage: '/images/realisations/serma-auvent-station-service.jpg',
    iconName: 'Fuel',
    accentHex: '#E11D48',
    accentLabel: 'Pôle hydrocarbures',
    examples: [
      {
        title: 'Auvent métallique de station-service & chéneau Inox',
        location: 'Réseau national, Sénégal',
        type: 'image',
        src: '/images/realisations/serma-auvent-station-service.jpg',
        description:
          'Modélisation 3D de l’auvent : poteaux encastrés, poutres PRS, résistance au soulèvement et évacuation EP en Inox.',
        softwareOrNorm: 'RSA · AutoCAD · Eurocode 3 · CM66',
        deliverable: 'Plans de charpente d’auvent, bâtiment BAIE et fondations BA',
      },
      {
        title: 'Pistes bétonnées BA & séparateur d’hydrocarbures ICPE',
        location: 'Dakar, Sénégal',
        type: 'image',
        src: '/images/reelles/projet-secaa-aire-lavage-01.jpg',
        description:
          'Génie civil pour pistes poids lourds, fosses de visite et décanteurs-séparateurs d’hydrocarbures.',
        softwareOrNorm: 'Eurocode 2 · Normes ICPE',
        deliverable: 'Plans EXE des fosses, dallages et réseaux VRD',
      },
      {
        title: 'Dallage industriel armé sous essieux 13T',
        location: 'Dépôts logistiques',
        type: 'image',
        src: '/images/realisations/sbs-voirie-beton-plateforme.jpg',
        description:
          'Dimensionnement des dalles BA pour aires de dépotage et circulation de camions-citernes.',
        softwareOrNorm: 'DTU 13.3 · Eurocode 2',
        deliverable: 'Coupe de chaussée BA, plan de joints et ferraillage',
      },
    ],
  },
  {
    id: 'charpente-metallique',
    number: '04',
    title: 'Charpente métallique (CM)',
    shortDesc: 'Hangars grande portée (> 42 m), halles 6 000 m² et usines selon le métal (S235/S355, Galvanisé, Inox).',
    coverImage: '/images/serma/hangar-agl-bel-air-01.jpg',
    iconName: 'Factory',
    accentHex: '#334155',
    accentLabel: 'Pôle Acier & CM',
    examples: [
      {
        title: 'Hangar logistique AGL · Rocade Bel Air (Acier S355JR)',
        location: 'Rocade Bel Air, Dakar',
        type: 'image',
        src: '/images/serma/hangar-agl-bel-air-01.jpg',
        description:
          'Structure métallique grande hauteur : portiques treillis S355JR, lisses de bardage et travées logistiques.',
        softwareOrNorm: 'Tekla Structures · RSA · Eurocode 3',
        deliverable: 'Modèle 3D, notes de calcul et plans EXE',
      },
      {
        title: 'Fermes treillis grande portée & contreventements',
        location: 'Rocade Bel Air, Dakar',
        type: 'image',
        src: '/images/serma/hangar-agl-bel-air-02.jpg',
        description:
          'Dimensionnement des fermes de toiture et optimisation du ratio d’acier au m².',
        softwareOrNorm: 'NF EN 1993-1-1 · Assemblages HR',
        deliverable: 'Plans d’atelier et détails de boulonnerie HR',
      },
      {
        title: 'Coordination levage & sécurité montage HSE',
        location: 'Rocade Bel Air, Dakar',
        type: 'image',
        src: '/images/serma/hangar-agl-bel-air-03.jpg',
        description:
          'Suivi du levage des palées et de la pose de la charpente sur soubassement BA.',
        softwareOrNorm: 'Norme NF EN 1090 · HSE',
        deliverable: 'Carnet de phasage et contrôle géométrique',
      },
      {
        title: 'Pieds de poteaux & massifs d’ancrage BA',
        location: 'Rocade Bel Air, Dakar',
        type: 'image',
        src: '/images/serma/hangar-agl-bel-air-04.jpg',
        description:
          'Calcul des platines d’ancrage, tiges préscellées et longrines de redressement BA.',
        softwareOrNorm: 'Eurocode 2 & Eurocode 3 (NF EN 1993-1-8)',
        deliverable: 'Plans de préscellement et ferraillage des massifs',
      },
    ],
  },
  {
    id: 'batiment-igh',
    number: '05',
    title: 'Bâtiment BA & immeuble IGH',
    shortDesc: 'Béton armé résidentiel, commercial & industriel : tours IGH (R+11), sièges et ERP.',
    coverImage: '/images/reelles/projet-polytech-bureaux-sococim-01.jpg',
    hasVideo: true,
    iconName: 'Building2',
    accentHex: '#991B1B',
    accentLabel: 'Pôle Béton Armé & IGH',
    examples: [
      {
        title: 'Immeuble IGH R+11 Sadio Digue · ACI 2000 Bamako',
        location: 'ACI 2000, Bamako (Mali)',
        type: 'video',
        src: '/videos/serma-modelisation-r11-sadio-digue-bamako.mp4',
        description:
          'Modélisation 3D des 12 niveaux, radier général de 90 cm anti-poinçonnement et tenue au feu 4h/2h.',
        softwareOrNorm: 'RSA · Revit Structure · Eurocode 2',
        deliverable: 'Modèle 3D, notes IGH et plans EXE',
      },
      {
        title: 'Immeuble tertiaire & bureaux industriels R+',
        location: 'Rufisque, Dakar',
        type: 'image',
        src: '/images/reelles/projet-polytech-bureaux-sococim-01.jpg',
        description:
          'Conception structurelle béton armé (BA) et lots techniques pour bureaux en site industriel.',
        softwareOrNorm: 'AutoCAD · RSA · BAEL 91 / Eurocode 2',
        deliverable: 'Plans EXE fondations, poteaux-poutres et dalles',
      },
      {
        title: 'Plateaux tertiaires libres sans poteaux intermédiaires',
        location: 'Dakar, Sénégal',
        type: 'image',
        src: '/images/architecture-moderne.jpg',
        description:
          'Optimisation des trames porteuses BA pour immeubles commerciaux et sièges sociaux.',
        softwareOrNorm: 'BIM Structure · Dalles pleines · Eurocode 2',
        deliverable: 'Dossier d’exécution gros œuvre BA',
      },
    ],
  },
  {
    id: 'maitrise-oeuvre-amo',
    number: '06',
    title: 'Maîtrise d’œuvre · AMO · OPC',
    shortDesc: 'Assistance AMO, direction de l’exécution (DET), pilotage OPC et contrôle qualité HSE.',
    coverImage: '/images/reelles/sbs-labo-reel-003.jpg',
    iconName: 'ClipboardCheck',
    accentHex: '#059669',
    accentLabel: 'Pôle MOE / AMO / HSE',
    examples: [
      {
        title: 'Supervision MOE du Hangar logistique AGL',
        location: 'Rocade Bel Air, Dakar',
        type: 'image',
        src: '/images/serma/hangar-agl-bel-air-03.jpg',
        description:
          'Contrôle du serrage des boulons HR, verticalité au théodolite et conformité aux plans EXE.',
        softwareOrNorm: 'MOE / VISA / DET / AOR · NF EN 1090',
        deliverable: 'PV de réception et contrôle géométrique',
      },
      {
        title: 'Assistance à maîtrise d’ouvrage (AMO)',
        location: 'Dakar & Régions',
        type: 'image',
        src: '/images/reelles/sbs-labo-reel-003.jpg',
        description:
          'Rédaction CCTP / DAO / DCE, analyse des offres, visa des plans EXE et maîtrise des délais.',
        softwareOrNorm: 'MS Project · Qualité ISO 9001',
        deliverable: 'Rapports d’avancement et validation des décomptes',
      },
      {
        title: 'Audit NDT & réception technique d’immeubles R+',
        location: 'Dakar, Sénégal',
        type: 'image',
        src: '/images/reelles/sbs-labo-reel-006.jpg',
        description:
          'Réception contradictoire des ferraillages HA, suivi des résistances béton (MPa) et dossier DOE.',
        softwareOrNorm: 'Eurocode 2 · DTU 21 · NDT',
        deliverable: 'Certificat de conformité et DOE',
      },
    ],
  },
  {
    id: 'ouvrages-hydrauliques',
    number: '07',
    title: 'Ouvrages hydrauliques & VRD',
    shortDesc: 'Châteaux d’eau surélevés BA, cuvelages étanches, ponts, dalots et assainissement VRD.',
    coverImage: '/images/sbs-presentation/sbs-page23-img01.jpeg',
    iconName: 'Droplets',
    accentHex: '#0891B2',
    accentLabel: 'Pôle Hydraulique & OA',
    examples: [
      {
        title: 'Bassin de rétention BA grande profondeur (9 m)',
        location: 'Région de Kédougou',
        type: 'image',
        src: '/images/sbs-presentation/sbs-page23-img01.jpeg',
        description:
          'Reprise des poussées hydrostatiques, maîtrise de la fissuration et étanchéité dans la masse.',
        softwareOrNorm: 'Eurocode 2 Partie 3 · Fascicule 74',
        deliverable: 'Note d’étanchéité et plans BA haute densité',
      },
      {
        title: 'Ponts routiers & dalots hydrauliques',
        location: 'Axes routiers nationaux',
        type: 'image',
        src: '/images/realisations/pont-franchissement-eau.jpg',
        description:
          'Étude hydrologique et dimensionnement dynamique des culées, piles, tabliers et dalots BA.',
        softwareOrNorm: 'HEC-RAS · RSA · Eurocodes 2 & 4',
        deliverable: 'Dossier d’ouvrage d’art et plans EXE',
      },
      {
        title: 'Drainage pluvial EP & caniveaux lourds VRD',
        location: 'Mbao & Diamniadio',
        type: 'image',
        src: '/images/sbs-presentation/sbs-page20-img01.jpeg',
        description:
          'Profils en long hydrauliques et dimensionnement des caniveaux BA sous trafic poids lourds.',
        softwareOrNorm: 'AutoCAD Civil 3D',
        deliverable: 'Plans VRD d’assainissement EP',
      },
    ],
  },
  {
    id: 'lots-techniques',
    number: '08',
    title: 'Lots techniques (MEP & SSI)',
    shortDesc: 'Fluides CVC, plomberie sanitaire, électricité CFO / CFA, sécurité incendie SSI et synthèse BIM.',
    coverImage: '/images/reelles/projet-dlm-usine-oxygene-mako-01.jpg',
    iconName: 'Cpu',
    accentHex: '#4F46E5',
    accentLabel: 'Pôle CFO/CFA, CVC & SSI',
    examples: [
      {
        title: 'Réseaux de fluides industriels & unité PSA',
        location: 'Mako, Kédougou',
        type: 'image',
        src: '/images/reelles/projet-dlm-usine-oxygene-mako-01.jpg',
        description:
          'Réseaux sous pression, ventilation mécanique, massifs vibrants BA et alimentation CFO.',
        softwareOrNorm: 'Revit MEP · ISO & CODETI',
        deliverable: 'Plans de synthèse fluides et isométriques',
      },
      {
        title: 'Électricité CFO / CFA, postes HT / BT & groupes',
        location: 'IGH & sites industriels',
        type: 'image',
        src: '/images/engins/groupe-electrogene.jpg',
        description:
          'Bilans de puissance, transformateurs HT/BT, schémas unifilaires TGBT et courants faibles CFA.',
        softwareOrNorm: 'Caneco BT · NF C 15-100',
        deliverable: 'Schémas unifilaires et plans CFO/CFA',
      },
      {
        title: 'Synthèse technique 3D BIM multi-lots',
        location: 'Dakar, Sénégal',
        type: 'image',
        src: '/images/realisations/serma-decoupe-plasma-cnc.jpg',
        description:
          'Superposition des maquettes BA, CM, CVC, Plomberie, CFO/CFA et SSI (clash detection).',
        softwareOrNorm: 'Navisworks · Revit BIM · ISO 19650',
        deliverable: 'Plans de synthèse et réservations validés',
      },
    ],
  },
];

function getDomainIcon(iconName) {
  switch (iconName) {
    case 'Layers':
      return Layers;
    case 'Radio':
      return Radio;
    case 'Fuel':
      return Fuel;
    case 'Factory':
      return Factory;
    case 'Building2':
      return Building2;
    case 'ClipboardCheck':
      return ClipboardCheck;
    case 'Droplets':
      return Droplets;
    case 'Cpu':
      return Cpu;
    default:
      return Layers;
  }
}

export default function SermaGalleryDomains({ showHeader = true, showFeaturedMedia = false }) {
  const [activeDomainId, setActiveDomainId] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const activeDomain = SERMA_DOMAINS.find((d) => d.id === activeDomainId) || null;
  const currentSlide = activeDomain ? activeDomain.examples[slideIndex] || activeDomain.examples[0] : null;

  const openDomain = (domainId, initialSlide = 0) => {
    setActiveDomainId(domainId);
    setSlideIndex(initialSlide);
  };

  const closeCarousel = useCallback(() => {
    setActiveDomainId(null);
    setSlideIndex(0);
  }, []);

  const prevSlide = useCallback(() => {
    if (!activeDomain) return;
    setSlideIndex((prev) => (prev - 1 + activeDomain.examples.length) % activeDomain.examples.length);
  }, [activeDomain]);

  const nextSlide = useCallback(() => {
    if (!activeDomain) return;
    setSlideIndex((prev) => (prev + 1) % activeDomain.examples.length);
  }, [activeDomain]);

  useEffect(() => {
    if (!activeDomain) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'Escape') closeCarousel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDomain, prevSlide, nextSlide, closeCarousel]);

  return (
    <div className="space-y-10">
      {showHeader && (
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-red-600" />
            <span className="text-xs font-bold tracking-widest text-red-600">
              Galerie SERMA · 8 domaines
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Nos 8 domaines d&apos;ingénierie et de modélisation
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Sélectionnez un domaine pour explorer ses études, maquettes 3D / BIM et réalisations supervisées.
          </p>
        </div>
      )}

      {/* Grille épurée et aérée des 8 domaines avec effet 3D au survol */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {SERMA_DOMAINS.map((domain) => {
          const IconComp = getDomainIcon(domain.iconName);
          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => openDomain(domain.id, 0)}
              className="modern-card group text-left rounded-2xl overflow-hidden border border-slate-200/85 bg-white hover:border-red-300 transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div className="w-full">
                <div className="h-1 w-full" style={{ backgroundColor: domain.accentHex }} />
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                  <img
                    src={domain.coverImage}
                    alt={domain.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span
                    className="absolute top-3 left-3 w-7 h-7 rounded-md text-white text-xs font-bold flex items-center justify-center shadow-xs"
                    style={{ backgroundColor: domain.accentHex }}
                  >
                    {domain.number}
                  </span>
                  {domain.hasVideo && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/95 text-slate-900 text-[10px] font-bold">
                      <Play className="w-2.5 h-2.5 fill-red-600 text-red-600" />
                      Vidéo
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <IconComp className="w-4 h-4 shrink-0" style={{ color: domain.accentHex }} />
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                      {domain.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {domain.shortDesc}
                  </p>
                </div>

                <div
                  className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold"
                  style={{ color: domain.accentHex }}
                >
                  <span>Explorer ({domain.examples.length})</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bloc média détaillé affiché uniquement dans l'onglet dédié du Portfolio */}
      {showFeaturedMedia && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-3">
            <span className="text-[11px] font-bold tracking-wider text-red-600">
              Simulation numérique 3D · IGH R+11
            </span>
            <h3 className="text-base font-bold text-slate-900">
              Immeuble IGH R+11 Sadio Digue · ACI 2000 Bamako
            </h3>
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-black">
              <video
                src="/videos/serma-modelisation-r11-sadio-digue-bamako.mp4"
                controls
                playsInline
                preload="metadata"
                className="w-full max-h-[300px] object-contain"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-3">
            <span className="text-[11px] font-bold tracking-wider text-slate-600">
              Charpente métallique S355JR &amp; supervision MOE
            </span>
            <h3 className="text-base font-bold text-slate-900">
              Hangar logistique AGL · Rocade Bel Air (Dakar)
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                '/images/serma/hangar-agl-bel-air-01.jpg',
                '/images/serma/hangar-agl-bel-air-02.jpg',
                '/images/serma/hangar-agl-bel-air-03.jpg',
                '/images/serma/hangar-agl-bel-air-04.jpg',
              ].map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => openDomain('charpente-metallique', idx)}
                  className="h-34 rounded-lg overflow-hidden border border-slate-200 cursor-pointer"
                >
                  <img src={url} alt={`Hangar AGL ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modale Carrousel */}
      {typeof document !== 'undefined' &&
        activeDomain &&
        currentSlide &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
            onClick={closeCarousel}
          >
            <div
              className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden text-slate-900 my-auto border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="px-6 py-4 text-white flex items-center justify-between gap-4"
                style={{ backgroundColor: activeDomain.accentHex }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded bg-white/20 text-white text-xs font-bold">
                    {activeDomain.number} / 08
                  </span>
                  <h3 className="font-bold text-base sm:text-lg text-white">
                    {activeDomain.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeCarousel}
                  className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 relative bg-slate-950 flex items-center justify-center min-h-[280px] sm:min-h-[400px]">
                  {currentSlide.type === 'video' ? (
                    <video
                      key={currentSlide.src}
                      src={currentSlide.src}
                      controls
                      autoPlay
                      playsInline
                      className="w-full max-h-[420px] object-contain"
                    />
                  ) : (
                    <img
                      key={currentSlide.src}
                      src={currentSlide.src}
                      alt={currentSlide.title}
                      className="w-full max-h-[420px] object-contain"
                    />
                  )}

                  <button
                    type="button"
                    onClick={prevSlide}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-red-600 text-slate-900 hover:text-white flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-red-600 text-slate-900 hover:text-white flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="lg:col-span-5 p-6 flex flex-col justify-between space-y-5 bg-white">
                  <div className="space-y-3">
                    <span
                      className="text-xs font-bold tracking-wider block"
                      style={{ color: activeDomain.accentHex }}
                    >
                      {activeDomain.accentLabel} · {slideIndex + 1}/{activeDomain.examples.length}
                    </span>
                    <h4 className="font-bold text-lg text-slate-900 leading-snug">
                      {currentSlide.title}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium">{currentSlide.location}</p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {currentSlide.description}
                    </p>

                    <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                      <p className="text-slate-600">
                        <strong className="text-slate-900">Normes &amp; outils :</strong> {currentSlide.softwareOrNorm}
                      </p>
                      <p className="text-slate-600 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                        <span><strong className="text-slate-900">Livrable :</strong> {currentSlide.deliverable}</span>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-100">
                    {activeDomain.examples.map((ex, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        className={`relative aspect-[4/3] rounded overflow-hidden border-2 cursor-pointer ${
                          idx === slideIndex ? 'border-red-600' : 'border-slate-200 opacity-60 hover:opacity-100'
                        }`}
                      >
                        {ex.type === 'video' ? (
                          <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                            <Play className="w-4 h-4 fill-red-500 text-red-500" />
                          </div>
                        ) : (
                          <img src={ex.src} alt={ex.title} className="w-full h-full object-cover" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
