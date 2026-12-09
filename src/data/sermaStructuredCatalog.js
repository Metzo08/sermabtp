/**
 * Catalogue structuré SERMA BTP :
 * - Chiffres clés officiels (organisation conforme à la maquette validée)
 * - Types de prestations structurés
 * - Domaines & moyens d'utilisation du Béton & Béton armé (Résidentiel, Commercial, Industriel)
 * - Catégorisation de la Charpente métallique selon le métal concerné
 * - Données officielles issues de https://www.magatteniang-expert.sn/entites/serma-btp
 */

export const KPI_HIGHLIGHTS = [
  {
    id: 'expertise',
    icon: 'Award',
    label: 'Expertise depuis 2012',
    value: '14 ans',
  },
  {
    id: 'bim',
    icon: 'Layers',
    label: 'Études 3D & BIM',
    value: '120+',
  },
  {
    id: 'acier',
    icon: 'Factory',
    label: 'Capacité acier',
    value: '4 500 T/an',
  },
  {
    id: 'marches',
    icon: 'Flag',
    label: 'Référentiel certifié',
    value: '+32 marchés',
  },
];

export const PRESTATION_TYPES = [
  {
    code: '01',
    acronym: 'APS · APD · PRO · EXE · DAO / DCE',
    title: 'Études de conception & dossiers d’exécution',
    summary:
      'Avant-projet sommaire (APS), Avant-projet détaillé (APD), études de projet (PRO), plans d’exécution (EXE) visés par les bureaux de contrôle et Dossiers de consultation des entreprises (DAO / DCE, CCTP, BPU, DQE).',
    deliverables: [
      'Notes d’hypothèses générales & descentes de charges',
      'Plans de coffrage, ferraillage BA & carnets d’assemblages CM',
      'Pièces écrites techniques (CCTP, cadres BPU / DQE, DAO / DCE)',
    ],
  },
  {
    code: '02',
    acronym: 'BIM 3D · RSA · FEM · TEKLA · REVIT',
    title: 'Modélisation 3D / BIM & simulations aux éléments finis',
    summary:
      'Maquettes numériques collaboratives 3D, simulations statiques, dynamiques, thermiques (ΔT = 30 °C) et au vent extrême selon les Eurocodes 1 à 8, BAEL 91, CM66, NF, ACI et ASTM.',
    deliverables: [
      'Modèles 3D analytiques (Robot Structural Analysis, CBS, Expert BA)',
      'Maquettes Tekla Structures & Revit MEP avec synthèse multi-lots',
      'Fichiers CNC d’usinage acier, nomenclatures & plans de repérage',
    ],
  },
  {
    code: '03',
    acronym: 'NDT · FERROSCAN · SCLÉROMÈTRE · STATION TOTALE',
    title: 'Diagnostic pathologique, auscultation NDT & réhabilitation',
    summary:
      'Inspections structurelles non destructives in situ, vérification de capacité portante, relevés géométriques laser / GPS / station totale et études de renforcement ou de surélévation.',
    deliverables: [
      'Campagnes sclérométriques (digital & Schmidt, MPa) et détection Ferroscan',
      'Relevés laser mètre, niveau optique, niveau laser, station totale & GPS',
      'Protocoles de reprise en sous-œuvre, chemisage BA & confortement acier',
    ],
  },
  {
    code: '04',
    acronym: 'MOE · AMO · OPC · DET · HSE',
    title: 'Maîtrise d’œuvre, AMO, pilotage OPC & supervision travaux',
    summary:
      'Direction de l’exécution des travaux (DET), Assistance à maîtrise d’ouvrage (AMO), Ordonnancement-pilotage-coordination (OPC), contrôle qualité et conformité HSE jusqu’à la réception DOE.',
    deliverables: [
      'Réception contradictoire des fouilles, coffrages, ferraillages & couples HR',
      'Suivi des résistances béton (7j / 28j) en liaison avec SB-S LABO (C2 & A3)',
      'Rapports hebdomadaires, validation des décomptes, PV & dossier DOE',
    ],
  },
];

export const CONCRETE_USAGE_DOMAINS = [
  {
    id: 'residentiel',
    title: 'Résidentiel',
    subtitle: 'Villas contemporaines, résidences haut standing & habitat collectif',
    badge: 'Béton & Béton armé · Usage Résidentiel',
    norms: 'Eurocode 2 · BAEL 91 révisé 99 · DTU 21 · Fascicule 74',
    description:
      'Dimensionnement optimisé des structures en béton et béton armé pour l’habitat individuel et collectif : villas R+1 / R+2 à porte-à-faux architecturaux, résidences collectives R+4 à R+8 et bassins de nage en béton banché étanche.',
    meansOfUse: [
      'Semelles isolées, semelles filantes et radiers adaptés aux sols côtiers et argileux',
      'Planchers à corps creux (hourdis 16/20/25 cm), dalles pleines et poutres noyées',
      'Voiles en béton armé banché hydrofuge pour piscines, bâches à eau et sous-sols',
      'Modélisation 3D sous Robot Structural Analysis (RSA), CBS, Expert BA & Revit BIM',
    ],
    productsAssociated: [
      'Béton Prêt à l’Emploi (BPE C25/30 à C30/37) & aciers haute adhérence FeE500 (HA)',
      'Agglos creux / pleins & hourdis certifiés (synergie usine SB-S INDUSTRIES)',
      'Étanchéité structurelle et réservations intégrées CFO / CFA, plomberie & CVC',
    ],
    relatedProjectIds: [
      'villa-diagne-fatou-kane',
      'residence-piscine-sow-pshg',
      'immeuble-r5-massire-sylla-yoff',
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial',
    subtitle: 'Immeubles IGH (R+5 à R+11), sièges sociaux, marchés & ERP',
    badge: 'Béton & Béton armé · Usage Commercial & Tertiaire',
    norms: 'Eurocode 2 & 8 · Sécurité incendie IGH (4h / 2h) · Normes ERP',
    description:
      'Ingénierie des grands ensembles tertiaires, commerciaux et institutionnels : tours de bureaux et immeubles de grande hauteur (IGH jusqu’à R+11), plateaux libres sans poteaux intermédiaires, marchés couverts, banques et lycées.',
    meansOfUse: [
      'Radiers généraux de 90 cm d’épaisseur avec renforts anti-poinçonnement sous poteaux',
      'Noyaux centraux d’ascenseurs, voiles de contreventement et stabilité au feu 4h / 2h',
      'Grandes portées avec maîtrise des contre-flèches (amphithéâtres 250 places, halls ERP)',
      'Auscultation NDT (Ferroscan, Pundit Lab, scléromètre) pour réhabilitation et surélévation',
    ],
    productsAssociated: [
      'Bétons hautes performances C30/37 à C40/50 contrôlés à 7j et 28j (presse 3 000 kN)',
      'Planchers dalles pleines, portiques BA élancés et coupoles monumentales',
      'Synthèse BIM 3D complète avec sécurité incendie (SSI), CVC VRF et groupes de secours',
    ],
    relatedProjectIds: [
      'immeubles-igh-r7-r8-r9-r11',
      'marche-odobere',
      'lycee-derkle-adm',
      'rehabilitation-imperial-brands-irmap',
      'mosquee-darou-mousty',
    ],
  },
  {
    id: 'industriel',
    title: 'Industriel',
    subtitle: 'Usines, dallages lourds, châteaux d’eau, cuvelages & ouvrages d’art',
    badge: 'Béton & Béton armé · Usage Industriel & Génie Civil',
    norms: 'Eurocode 2 Partie 3 · DTU 13.3 · DTU 14.1 · Fascicule 74 · Eurocode 7',
    description:
      'Conception des ouvrages en béton armé soumis aux sollicitations mécaniques, dynamiques, chimiques et hydrostatiques sévères : unités agro-industrielles, voiries poids lourds, réservoirs surélevés, bassins enterrés et ponts.',
    meansOfUse: [
      'Dallages industriels armés sur sol élastique sous charges d’essieux 13 tonnes (DTU 13.3)',
      'Massifs d’ancrage de charpentes grande portée, fosses de process et supports vibrants',
      'Châteaux d’eau surélevés (150 m³+), cuvelages étanches (9 m de profondeur) & joints waterstop',
      'Calcul dynamique sous convois routiers pour ponts-cadres, ponts à poutres et dalots VRD',
    ],
    productsAssociated: [
      'Bétons de génie civil haute compacité (classes d’exposition marine XS / chimique XA)',
      'Pieux forés, radiers nervurés, culées, tabliers BA et caniveaux lourds sous chaussée',
      'Contrôle géotechnique amont (Proctor, CBR, œdomètre, carottage) via SB-S LABO',
    ],
    relatedProjectIds: [
      'usine-copeol-niaguiss',
      'usine-anacarde-copeol',
      'parking-depot-sde-vivo',
      'chateaux-deau-onfp-richard-toll',
      'ponts-dalots-ageroute-bargny',
    ],
  },
];

export const STEEL_METAL_CATEGORIES = [
  {
    id: 'acier-lamine-chaud',
    metalBadge: 'Acier carbone laminé à chaud · S235JR / S275JR / S355JR',
    title: 'Charpente lourde & grande portée en profilés laminés (IPE, HEA, HEB)',
    norms: 'Eurocode 3 (NF EN 1993-1-1 & 1-8) · CM66 · NF EN 1090',
    description:
      'Structures principales en acier de construction laminé à chaud à haute limite élastique pour franchir de grandes portées libres (> 36 m à 42 m) sans appui intermédiaire et reprendre des charges thermiques (ΔT = 30 °C) ou roulantes.',
    meansOfUse: [
      'Portiques pleins âmes, fermes treillis tridimensionnelles (6 000 m²) et consoles de 9 m',
      'Assemblages par platines d’about et boulons Haute Résistance précontraints (HR 8.8 / 10.9)',
      'Modélisation 3D Tekla Structures & Robot Structural Analysis avec fichiers CNC plasma',
    ],
    applications: 'Hangars logistiques portuaires, usines, halles de marchés couverts, gares aéroportuaires et tribunes sportives ERP.',
    relatedProjectIds: [
      'hangar-agl-bel-air',
      'marches-thies-boubess-syndicat',
      'tribune-stade-saraya',
      'charpentes-aibd-depot-total',
    ],
  },
  {
    id: 'acier-galvanise-anticorrosion',
    metalBadge: 'Acier galvanisé à chaud · NF EN ISO 1461 & Système C4 / C5-M',
    title: 'Structures treillis galvanisées, pylônes grande hauteur & milieu côtier',
    norms: 'Eurocode 1 (Vent) · Eurocode 3 Partie 3-1 (Tours & Mâts) · ISO 1461',
    description:
      'Membrures en cornières et profilés tubulaires protégés par galvanisation à chaud par trempage intégral et complexe polyuréthane anticorrosion marine pour une durabilité maximale face aux embruns salins et aux vents extrêmes.',
    meansOfUse: [
      'Pylônes télécoms autostables et haubanés de 15 m, 65 m et 75 m sous charges d’antennes',
      'Fermes tubulaires allégées galvanisées à chaud pour entrepôts côtiers et insulaires',
      'Contrôle de verticalité au théodolite / station totale Leica TS16 et serrage contrôlé',
    ],
    applications: 'Réseaux télécoms nationaux (SONATEL, FREE / SECCO, ALGUA), mâts d’éclairage HT/MT et plateformes logistiques littorales.',
    relatedProjectIds: [
      'pylones-telecoms-sonatel-free-algua',
      'hangar-diamniadio-aprosi-38t',
    ],
  },
  {
    id: 'prs-froid-inox-chaudronnerie',
    metalBadge: 'Profilés formés à froid (PRS, Z / C), Acier chaudronné & Inox 304L / 316L',
    title: 'Ossatures secondaires, auvents pétroliers, chaudronnerie & tôle inox pliée',
    norms: 'Eurocode 3 Partie 1-3 & 4-2 · CODETI / API 650 · Normes ICPE Hydrocarbures',
    description:
      'Alliance des profilés minces formés à froid (pannes Z/C, lisses), des tôles d’acier carbone roulées-soudées pour capacité de stockage et de l’acier inoxydable austénitique (304L / 316L) pour l’évacuation pluviale et la résistance chimique.',
    meansOfUse: [
      'Auvents métalliques bipodes et multipodes de stations-service résistants au soulèvement',
      'Chéneaux et descentes EP façonnés en tôle d’acier inoxydable pliée (bâtiments BAIE)',
      'Viroles en tôle d’acier soudée pour réservoirs de stockage fioul/gasoil (1 000 à 5 000 m³) et eau incendie',
    ],
    applications: 'Plus de 25 stations-service (VIVO ENERGY SHELL, OLA ENERGY, ORYX, API, SOS PÉTROLE) et dépôts pétroliers lourds.',
    relatedProjectIds: [
      'stations-vivo-ola-oryx',
      'projet-auvent-shell',
      'charpentes-aibd-depot-total',
    ],
  },
];

export const MAGATTE_NIANG_ENTITY_SERMA = {
  id: 'serma-btp',
  officialUrl: 'https://www.magatteniang-expert.sn/entites/serma-btp',
  name: 'SERMA BTP',
  rc: 'SN DKR-2012-B-2619',
  founded: '02 mars 2012',
  badge: 'Bureau d’études, modélisation 3D/BIM & ingénierie',
  tagline: 'Études techniques, modélisation logicielle 3D/BIM, simulations & maîtrise d’œuvre',
  leader: 'Mr. Magatte NIANG',
  leaderRole: 'Directeur général · Ingénieur polytechnicien (EPT & CHEM Paris)',
  address: 'HLM Hann Mariste, Lot Z/22 (Villa N° 101), Dakar, Sénégal',
  directPhone: '+221 78 832 12 79',
  whatsapp: '+221 78 832 12 79',
  emails: ['serma@sermabtp.com', 'sermabtp@gmail.com'],
  mission:
    'Réaliser les études d’ingénierie, la modélisation logicielle 3D/BIM, les simulations de calcul structurel et la maîtrise d’œuvre (MOE / AMO / supervision) des ouvrages · pylônes, stations-service, charpentes métalliques, immeubles IGH, ouvrages hydrauliques et lots techniques · en amont de l’exécution des travaux par SB-S GROUP.',
  verifiedIndicators: [
    { value: '8 pôles', label: 'Spécialités d’ingénierie & modélisation' },
    { value: '100 %', label: 'Modélisation & simulation BIM / RSA' },
    { value: '120+ études', label: 'Études IGH, hangars & ouvrages' },
    { value: 'Eurocodes', label: 'Précision NF / ACI / BAEL / CM66' },
  ],
  synergiesChain: [
    {
      step: '01',
      entity: 'SB-S LABO',
      tag: 'Agréé LNR-BTP C2 & A3',
      role: 'Études géotechniques de sol et essais matériaux certifiés servant de base aux calculs de SERMA BTP.',
    },
    {
      step: '02',
      entity: 'SERMA BTP',
      tag: 'Pôle Ingénierie & BIM',
      role: 'Modélisation 3D/BIM, notes de calcul Eurocodes, plans EXE et supervision MOE / AMO.',
      isCurrent: true,
    },
    {
      step: '03',
      entity: 'SB-S GROUP',
      tag: 'Génie civil & Grands travaux',
      role: 'Exécution des ouvrages sur chantier conformément aux dossiers d’exécution validés par SERMA BTP.',
    },
    {
      step: '04',
      entity: 'SB-S LOGISTIK',
      tag: 'Parc de 82 engins & grues',
      role: 'Déploiement du matériel lourd, grues mobiles et logistique de levage sur les chantiers.',
    },
    {
      step: '05',
      entity: 'SB-S INDUSTRIES',
      tag: 'Centrale BPE 60 m³/h',
      role: 'Approvisionnement industriel en bétons prêts à l’emploi (BPE), agglos, hourdis et pavés.',
    },
    {
      step: '06',
      entity: 'P2M & PGT',
      tag: 'Showroom & Sourcing ISO',
      role: 'Fourniture des carrelages, sanitaires et équipements internationaux (Dubaï, Ajman & Inde).',
    },
  ],
};
