import { authenticPartnerLogos } from "./partnerLogosData.js";

const EIFFAGE_SENEGAL_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 80">
      <rect width="260" height="80" rx="10" fill="#ffffff"/>
      <rect x="14" y="16" width="48" height="48" rx="6" fill="#DC2626"/>
      <path d="M26 28h24v6H33v7h15v6H33v7h17v6H26V28z" fill="#ffffff"/>
      <text x="74" y="43" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="900" fill="#0F172A" letter-spacing="0.5">EIFFAGE</text>
      <text x="74" y="61" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="700" fill="#DC2626" letter-spacing="2">SÉNÉGAL</text>
    </svg>`
  );

export const companyInfo = {
  name: "SERMA BTP",
  rc: "SN DKR-2012-B-2619",
  fullName:
    "Société d'Étude, de Réalisation des Ouvrages Métalliques et Ouvrages d'Art, du Bâtiment et des Travaux Publics",
  tagline:
    "Études techniques, modélisation logicielle 3D / BIM, simulations numériques & maîtrise d'œuvre",
  founded: 2012,
  founder:
    "Mr. Magatte NIANG · Ingénieur polytechnicien (EPT), ingénieur CHEM calcul des structures (Paris), enseignant à l'EPT, l'ESP et SUP TP",
  description:
    "Créée le 02 mars 2012 à Dakar (RC : SN DKR-2012-B-2619), SERMA BTP est une société d'ingénierie spécialisée dans le bâtiment (BA & IGH), les travaux publics (VRD), les constructions métalliques (CM & chaudronnerie), les ouvrages d'art, l'hydraulique, l'assainissement, l'énergie et les lots techniques (CVC, CFO/CFA, SSI). Nous intervenons de la conception (APS, APD, PRO, EXE, DAO/DCE) jusqu'à la réalisation, la maîtrise d'œuvre (MOE / AMO) et la supervision HSE des travaux.",
  referentielDomains: [
    "Modélisation 3D / BIM & simulations aux éléments finis (RSA)",
    "Pylônes télécoms (15 m à 75 m) & supports d'énergie HT/MT",
    "Stations-service, dépôts d'hydrocarbures & pistes VRD",
    "Charpente métallique grande portée (> 42 m) & chaudronnerie",
    "Bâtiment, béton armé (BA) & immeubles de grande hauteur (IGH)",
    "Maîtrise d'œuvre (MOE / AMO), pilotage OPC & supervision HSE",
    "Ouvrages hydrauliques, châteaux d'eau, cuvelages & dalots",
    "Lots techniques : plomberie, CVC, électricité CFO/CFA & SSI",
  ],
  dgMessage: {
    title: "Mot du Directeur général",
    author: "Mr. Magatte NIANG",
    role: "Directeur général · Ingénieur polytechnicien (EPT & CHEM Paris)",
    photo: "/img/team/magatte-niang.jpg",
    paragraphs: [
      "Depuis sa création en 2012, SERMA BTP se distingue par une approche fondée sur l'écoute, la rigueur scientifique et la maîtrise opérationnelle. Notre équipe d'ingénieurs et d'enseignants-chercheurs conçoit des solutions structurelles fiables et économiques, conformes aux référentiels internationaux (Eurocodes, BAEL 91, CM66, ACI, ASTM) et aux exigences HSE.",
      "Nous accompagnons nos maîtres d'ouvrage depuis les études préliminaires (APS, APD, DAO / DCE) et la modélisation 3D / BIM en synergie avec le laboratoire géotechnique SB-S LABO (agréé LNR-BTP C2 & A3), jusqu'aux plans d'exécution (EXE), au suivi des chantiers et à la réception finale des ouvrages.",
      "Engagée auprès des grandes écoles d'ingénieurs et centres de formation professionnelle (EPT, ESP, SUP TP, ONFP), SERMA BTP contribue activement à la formation pratique des futurs cadres techniques du BTP au Sénégal et en Afrique de l'Ouest.",
    ],
  },
  stats: [
    { label: "Expertise depuis 2012", value: "14 ans", suffix: "d'ingénierie" },
    { label: "Études 3D & BIM", value: "120+", suffix: "modèles" },
    { label: "Capacité acier", value: "4 500 T/an", suffix: "dimensionnés" },
    { label: "Portée libre charpente", value: "> 42 m", suffix: "sans appui" },
    { label: "Référentiel certifié", value: "32 marchés", suffix: "officiels" },
  ],
  contact: {
    address: "HLM Hann Mariste, Lot Z/22 (Villa N° 101)",
    city: "Dakar",
    country: "Sénégal",
    whatsapp: "+221 78 832 12 79",
    phones: [
      "+221 78 832 12 79",
      "+221 77 575 21 36",
      "+221 33 832 13 33",
      "+221 76 312 04 85",
      "+221 77 267 16 17",
    ],
    email: "serma@sermabtp.com",
    secondaryEmail: "sermabtp@gmail.com",
    emails: ["serma@sermabtp.com", "sermabtp@gmail.com"],
    website: "https://www.magatteniang-expert.sn/entites/serma-btp",
    hours: "Lundi · Vendredi : 08h00 – 18h00 | Samedi : 09h00 – 13h00",
  },
};

export const historyMilestones = [
  {
    year: "2012–2014",
    title: "Fondation & grands dépôts pétroliers",
    description:
      "Création de SERMA BTP à Dakar (RC : SN DKR-2012-B-2619), premières études ONFP et dimensionnement chaudronnerie des réservoirs de 1 000 à 5 000 m³.",
  },
  {
    year: "2016",
    title: "AIBD, immeubles IGH R+9 / R+11 & pylônes",
    description:
      "Charpentes ETDM et ASECNA à l'AIBD Diass, immeubles IGH Mandela R+9 (Dakar Plateau) et R+11 (Bamako), halles de 6 000 m² et pylônes SONATEL.",
  },
  {
    year: "2017–2018",
    title: "Ouvrages d'art AGÉROUTE & réseau pétrolier",
    description:
      "Conception dynamique de ponts-cadres, ponts à poutres et dalots routiers/portuaires (AGÉROUTE, SMP Bargny), audits TCE et stations-service.",
  },
  {
    year: "2019–2021",
    title: "Ports, unités industrielles & stations-service",
    description:
      "Études APS / APD / EXE au Port Autonome de Dakar (PAD), unité industrielle OLEOSEN / COPEOL au KM4 et déploiement multi-sites d'auvents métalliques.",
  },
  {
    year: "2022–2026",
    title: "Pylônes 75 m, hangars grande portée & BIM 3D",
    description:
      "Pylônes télécoms de 65 m et 75 m, Hangar AGL Rocade Bel Air, complexe COPEOL Niaguiss, lycées ADM et intégration 3D/BIM avec SB-S LABO et SB-S GROUP.",
  },
];

// Présentation sobre des partenaires : uniquement logo, nom officiel et secteur général (SANS détail des projets réalisés)
export const partners = [
  {
    name: "EIFFAGE SÉNÉGAL",
    sector: "BTP, Génie civil & Infrastructures",
    logo: EIFFAGE_SENEGAL_SVG,
  },
  {
    name: "VIVO ENERGY (SHELL)",
    sector: "Énergie & Réseau de distribution",
    logo: "/img/partners/VIVO-SENEGAL.webp",
  },
  {
    name: "SONATEL",
    sector: "Télécommunications & Infrastructures numériques",
    logo: "/img/partners/Orange-SONATEL.jpeg",
  },
  {
    name: "BUREAU VERITAS",
    sector: "Contrôle technique & Certification",
    logo: "/img/partners/Logo_Bureau_Veritas.HD_.png",
  },
  {
    name: "SOCOTEC",
    sector: "Contrôle technique & Conformité normative",
    logo: authenticPartnerLogos.SOCOTEC,
  },
  {
    name: "SGS",
    sector: "Inspection, Audit & Certification",
    logo: "/img/partners/SGS.png",
  },
  {
    name: "ORYX ENERGIES",
    sector: "Énergie & hydrocarbures",
    logo: "/img/partners/Oryx-Senegal.jpg",
  },
  {
    name: "OLA ENERGY",
    sector: "Énergie & mobilité",
    logo: authenticPartnerLogos.OLA_ENERGY,
  },
  {
    name: "AGÉROUTE",
    sector: "Infrastructures routières & ouvrages d'art",
    logo: authenticPartnerLogos.AGEROUTE,
  },
  {
    name: "AGETIP",
    sector: "Maîtrise d'ouvrage déléguée",
    logo: authenticPartnerLogos.AGETIP,
  },
  {
    name: "ONFP",
    sector: "Formation professionnelle & équipements publics",
    logo: authenticPartnerLogos.ONFP,
  },
  {
    name: "AIBD",
    sector: "Infrastructures aéroportuaires",
    logo: authenticPartnerLogos.AIBD,
  },
  {
    name: "HYDROCONCEPT",
    sector: "Ingénierie hydraulique & ouvrages d'art",
    logo: "/img/partners/HYDRO-CONCEPT.png",
  },
  {
    name: "COPEOL / OLEOSEN",
    sector: "Industrie & transformation agroalimentaire",
    logo: "/img/partners/OLEOSEN-HD.jpg",
  },
  {
    name: "SCAT INTERNATIONAL",
    sector: "Aménagement urbain & infrastructures",
    logo: "/img/partners/LOGO_SCAT_INTERNATIONAL.png",
  },
  {
    name: "AGTS",
    sector: "Ingénierie & travaux spécialisés",
    logo: "/img/partners/AGTS-HD.jpg",
  },
];

export const technicalMeans = {
  software: [
    {
      name: "Autodesk Robot Structural Analysis (RSA)",
      code: "LOG-01",
      category: "Calcul aux éléments finis (FEM)",
      norm: "Eurocodes 1–8 • BAEL 91 • CM66",
      image: "/img/moyens/moyen-01-robot.jpg",
      description:
        "Modélisation 3D par éléments finis (FEM), descentes de charges pour immeubles IGH (R+7 à R+11), analyse dynamique des ponts et calcul au vent des pylônes et charpentes métalliques.",
    },
    {
      name: "Autodesk Concrete Building Structures (CBS)",
      code: "LOG-02",
      category: "Modélisation Béton armé (BA)",
      norm: "BAEL 91 révisé 99 • Eurocode 2",
      image: "/img/moyens/log-cbs.jpg",
      description:
        "Modélisation globale rapide de bâtiments multi-étagés en béton armé, descente de charges automatisée et pré-dimensionnement des éléments porteurs.",
    },
    {
      name: "Expert BA",
      code: "LOG-03",
      category: "Calcul & ferraillage BA",
      norm: "BAEL 91 révisé 99 • Plans EXE visés",
      image: "/img/moyens/log-expert-ba.jpg",
      description:
        "Dimensionnement détaillé des éléments en béton armé (poteaux, poutres, dalles, semelles, radiers) et édition des carnets de ferraillage d'exécution conformes.",
    },
    {
      name: "Autodesk AutoCAD",
      code: "LOG-04",
      category: "DAO 2D / 3D & plans EXE",
      norm: "Plans EXE visés bureau de contrôle",
      image: "/img/moyens/moyen-05-autocad.jpg",
      description:
        "Dessin assisté par ordinateur (DAO) pour les plans de coffrage, cahiers de ferraillage, plans de charpente métallique, détails d'exécution et plans de récolement DOE.",
    },
    {
      name: "ArchiCAD",
      code: "LOG-05",
      category: "Architecture & BIM 3D",
      norm: "Modélisation BIM architecturale • IFC",
      image: "/img/moyens/log-archicad.jpg",
      description:
        "Conception architecturale BIM 2D/3D, plans de niveaux, coupes, façades et maquettes numériques collaboratives intégrées aux études structurelles BA et CM.",
    },
    {
      name: "Lumion",
      code: "LOG-06",
      category: "Rendu 3D photoréaliste",
      norm: "Visualisation architecturale HD",
      image: "/img/moyens/moyen-08-lumion.jpg",
      description:
        "Production de rendus 3D photoréalistes haute définition et animations immersives pour la validation architecturale et l'intégration environnementale des ouvrages.",
    },
    {
      name: "Microsoft Office 2010",
      code: "LOG-07",
      category: "Bureautique, métrés & reporting",
      norm: "Notes de calcul • DQE / BPU",
      image: "/img/moyens/log-office.jpg",
      description:
        "Rédaction des mémoires techniques, notes de calcul, rapports d'auscultation, bordereaux de métrés (DQE / BPU) et suivi contractuel des projets.",
    },
    {
      name: "SolidWorks",
      code: "LOG-08",
      category: "Conception 3D CAO & métal",
      norm: "Modélisation paramétrique 3D",
      image: "/img/moyens/moyen-03-tekla.jpg",
      description:
        "Conception mécanique 3D paramétrique des pièces de chaudronnerie, platines d'ancrage, supports métalliques et détails d'assemblage pour fabrication en atelier.",
    },
  ],
  equipment: [
    {
      name: "Scléromètre digital",
      code: "AUSC-01",
      category: "Auscultation non destructive (NDT)",
      spec: "Lecture numérique directe (MPa)",
      image: "/img/moyens/ausc-sclerometre-digital.jpg",
      description:
        "Mesure électronique non destructive de la dureté superficielle du béton durci avec enregistrement numérique et évaluation directe de la résistance à la compression (MPa).",
    },
    {
      name: "Scléromètre de Schmidt",
      code: "AUSC-02",
      category: "Essai de résistance béton in situ",
      spec: "Contrôle mécanique in situ (MPa)",
      image: "/img/moyens/moyen-10-sclerometre.jpg",
      description:
        "Campagnes d'essais sclérométriques mécaniques sur poteaux, voiles, poutres, radiers et dallages industriels pour le diagnostic structurel des ouvrages en béton armé.",
    },
    {
      name: "Ferroscan",
      code: "AUSC-03",
      category: "Détection électromagnétique d'armatures",
      spec: "Position, enrobage & diamètre aciers HA",
      image: "/img/moyens/moyen-11-profoscope.jpg",
      description:
        "Localisation non destructive des barres d'armatures haute adhérence (HA) dans le béton existant, mesure précise de l'enrobage et estimation du diamètre des aciers.",
    },
    {
      name: "Laser mètre",
      code: "AUSC-04",
      category: "Relevé dimensionnel laser",
      spec: "Mesure instantanée haute précision",
      image: "/img/moyens/moyen-15-telemetre-leica.jpg",
      description:
        "Relevés dimensionnels rapides des portées, hauteurs sous poutres, ouvertures et géométries d'ouvrages lors des diagnostics et états des lieux avant réhabilitation.",
    },
    {
      name: "Station totale",
      code: "AUSC-05",
      category: "Topographie & implantation d'ouvrages",
      spec: "Précision angulaire & millimétrique",
      image: "/img/moyens/moyen-13-station-leica.jpg",
      description:
        "Implantation précise des axes d'ouvrages, levés topographiques de terrain et contrôle de verticalité des structures, pylônes et bâtiments sur chantier.",
    },
    {
      name: "Niveau optique",
      code: "AUSC-06",
      category: "Nivellement géométrique",
      spec: "Contrôle altimétrique de chantier",
      image: "/img/moyens/moyen-16-niveau-optique.jpg",
      description:
        "Nivellement géométrique des plateformes, contrôle des cotes de fonds de fouilles, radiers, voiries VRD et réseaux d'assainissement.",
    },
    {
      name: "Niveau laser",
      code: "AUSC-07",
      category: "Planimétrie & alignement 360°",
      spec: "Plan laser rotatif auto-niveleur",
      image: "/img/moyens/ausc-niveau-laser.jpg",
      description:
        "Contrôle d'horizontalité et d'aplomb des coffrages, dallages industriels, charpentes métalliques et vérification des pentes d'évacuation.",
    },
    {
      name: "GPS",
      code: "AUSC-08",
      category: "Repérage & localisation terrain",
      spec: "Positionnement par satellite",
      image: "/img/moyens/ausc-gps.jpg",
      description:
        "Récepteur GPS de terrain utilisé pour le repérage des sites d'intervention, la localisation des ouvrages et le suivi des points de mesure lors des missions d'auscultation.",
    },
  ],
  safety: [
    {
      name: "Chaussures de sécurité",
      code: "EPI-01",
      norm: "Norme EN ISO 20345 S3",
      image: "/img/moyens/epi-01-chaussures.jpg",
      description:
        "Chaussures à embout de protection renforcé et semelle anti-perforation obligatoires sur tous les chantiers de gros œuvre BA, usines et sites industriels.",
    },
    {
      name: "Gants de protection",
      code: "EPI-02",
      norm: "Norme NF EN 388",
      image: "/img/moyens/epi-02-gants.jpg",
      description:
        "Protection mécanique et thermique des mains lors du contrôle des aciers haute adhérence (HA), de la manutention d'éléments métalliques et des essais sur site.",
    },
    {
      name: "Casque de protection auditive",
      code: "EPI-03",
      norm: "Norme NF EN 352",
      image: "/img/moyens/epi-03-casque-auditif.jpg",
      description:
        "Atténuation acoustique indispensable lors des interventions en environnement industriel bruyant, bétonnage vibré, meulage et boulonnage à choc.",
    },
    {
      name: "Lunettes de protection",
      code: "EPI-04",
      norm: "Norme NF EN 166",
      image: "/img/moyens/epi-04-lunettes.jpg",
      description:
        "Protection oculaire polycarbonate anti-impacts contre les poussières de chantier, éclats de béton et projections lors des opérations d'auscultation et de contrôle.",
    },
    {
      name: "Harnais de sécurité",
      code: "EPI-05",
      norm: "Norme NF EN 361 · Travaux en hauteur",
      image: "/img/moyens/epi-05-harnais.jpg",
      description:
        "Dispositif antichute complet avec longe absorbeur indispensable pour l'inspection des pylônes, le montage de charpentes métalliques et les châteaux d'eau.",
    },
    {
      name: "Casque de sécurité",
      code: "EPI-06",
      norm: "Norme NF EN 397",
      image: "/img/moyens/epi-06-casque-securite.jpg",
      description:
        "Protection crânienne réglementaire avec jugulaire portée par tous les ingénieurs, contrôleurs MOE et techniciens sur l'ensemble des chantiers.",
    },
    {
      name: "Gilet haute visibilité",
      code: "EPI-07",
      norm: "Norme EN ISO 20471 Classe 2",
      image: "/img/moyens/epi-07-gilet-hv.jpg",
      description:
        "Signalisation fluorescente haute visibilité exigée en zone de manœuvre d'engins, sur axes routiers, sites pétroliers, portuaires et aéroportuaires.",
    },
  ],
};

export const services = [
  {
    id: "charpente-chaudronnerie",
    title: "Charpente métallique (CM), chaudronnerie & pylônes",
    badge: "Pôle CM, acier & pylônes",
    category: "Construction métallique",
    prestationTypes: ["APS / APD / EXE", "Modélisation Tekla & RSA 3D", "Supervision de levage"],
    usageDomains: [
      "Acier laminé à chaud (S235JR / S275JR / S355JR) : hangars grande portée (> 42 m), marchés couverts 6 000 m² & tribunes ERP",
      "Acier galvanisé à chaud (ISO 1461 / C4) : pylônes télécoms de 15 m à 75 m & ouvrages côtiers",
      "Profilés formés à froid (PRS, Z/C) & Inox 304L/316L : 25+ stations-service, chéneaux inox & bacs pétroliers 5 000 m³",
    ],
    relatedProjectIds: [
      "hangar-agl-bel-air",
      "stations-vivo-ola-oryx",
      "pylones-telecoms-sonatel-free-algua",
      "marches-thies-boubess-syndicat",
      "tribune-stade-saraya",
      "charpentes-aibd-depot-total",
    ],
    icon: "Wrench",
    image: "/img/chantiers/chantier-15-levage-charpente.jpg",
    desc: "Études, notes de calcul Eurocode 3 / CM66 et suivi d'auvents de stations-service, hangars de 6 000 m², cuves de 5 000 m³ et pylônes jusqu'à 75 m.",
    detailedText:
      "Pôle d'excellence historique de SERMA BTP : nous concevons et dimensionnons les structures métalliques selon la nuance de métal adaptée à chaque usage · acier laminé S235/S355 pour les portiques de grande portée, acier galvanisé à chaud ISO 1461 pour les pylônes de 15 m à 75 m en atmosphère marine, et profilés PRS / tôle inox pliée / chaudronnerie acier pour plus de 25 stations-service et dépôts d'hydrocarbures.",
    features: [
      "Stations-service : auvents bipodes/multipodes, bâtiments BAIE et chéneaux en tôle inox pliée",
      "Charpentes grande portée (> 42 m) et tridimensionnelles sur 6 000 m² avec gradient thermique ΔT = 30 °C",
      "Chaudronnerie lourde ICPE : réservoirs fioul/gasoil de 1 000 m³, 3 000 m³ et 5 000 m³ + réseau incendie",
      "Pylônes télécoms (15 m, 65 m, 75 m) : modélisation au vent extrême sous charges d'antennes et fondations BA",
    ],
  },
  {
    id: "etudes-beton-arme",
    title: "Études béton & béton armé (BA), immeubles IGH & lots techniques",
    badge: "Pôle Béton armé (BA) & TCE",
    category: "Bureau d'études techniques",
    prestationTypes: ["APS / APD / PRO / EXE", "DAO / DCE & BPU / DQE", "Synthèse BIM MEP"],
    usageDomains: [
      "Résidentiel : villas contemporaines R+1 / R+2, résidences haut standing & piscines BA banchées",
      "Commercial & Tertiaire : immeubles IGH R+5 à R+11 (radier 90 cm, feu 4h/2h), sièges, marchés & lycées ADM",
      "Industriel : usines COPEOL / OLEOSEN, dallages lourds essieux 13T (DTU 13.3) & massifs de machines",
    ],
    relatedProjectIds: [
      "immeubles-igh-r7-r8-r9-r11",
      "immeuble-r5-massire-sylla-yoff",
      "lycee-derkle-adm",
      "marche-odobere",
      "villa-diagne-fatou-kane",
      "usine-copeol-niaguiss",
    ],
    icon: "Calculator",
    image: "/img/real-projects/project-bg1.jpg",
    desc: "Modélisation RSA / BIM 3D pour ouvrages résidentiels, commerciaux (IGH R+11) et industriels, radiers de 90 cm et lots techniques CFO/CFA, CVC et SSI.",
    detailedText:
      "Notre bureau d'études BA réalise les descentes de charges sous Robot Structural Analysis (RSA) et CBS, le dimensionnement des fondations spéciales calées sur les essais géotechniques SB-S LABO (radiers généraux anti-poinçonnement, pieux, semelles), les plans EXE coffrage/ferraillage et l'ingénierie complète des lots techniques.",
    features: [
      "Domaine Résidentiel : villas R+1/R+2 à grandes portées, résidences collectives et bassins BA étanches",
      "Domaine Commercial & IGH : immeubles R+5 à R+11, radier 90 cm, stabilité au feu 4h/2h et établissements ERP",
      "Domaine Industriel : dallages armés sous charges roulantes 13T, halls agro-industriels et fosses techniques",
      "Lots techniques TCE : électricité CFO/CFA, climatisation CVC/VRF, plomberie sanitaire et sécurité incendie SSI",
    ],
  },
  {
    id: "ouvrages-art-hydraulique",
    title: "Ouvrages d'art, ponts, dalots & génie hydraulique",
    badge: "Ponts, VRD & Hydraulique",
    category: "Infrastructures & génie civil",
    prestationTypes: ["Études hydrologiques & VRD", "Calcul dynamique RSA", "Réception radier & coque"],
    usageDomains: [
      "Franchissements routiers & portuaires : ponts-cadres, ponts à poutres & dalots sous convois lourds",
      "Stockage & rétention hydraulique : châteaux d'eau surélevés BA (150 m³+), puisards 9 m & cuvelages étanches",
      "Assainissement & VRD : drainage pluvial EP, caniveaux béton armé & voiries lourdes",
    ],
    relatedProjectIds: [
      "ponts-dalots-ageroute-bargny",
      "chateaux-deau-onfp-richard-toll",
      "parking-depot-sde-vivo",
    ],
    icon: "Bridge",
    image: "/img/real-projects/chateau-deau-onfp.png",
    desc: "Modélisation 3D et calcul dynamique de ponts-cadres, ponts à poutres, dalots routiers/portuaires, cuvelages et châteaux d'eau surélevés.",
    detailedText:
      "SERMA BTP accompagne les maîtres d'ouvrage publics et industriels (AGÉROUTE, HYDROCONCEPT, SMP Bargny, ONFP, SDE) dans le dimensionnement aux Eurocodes 2, 4 et Fascicule 74 des ouvrages de franchissement, réservoirs surélevés et réseaux d'assainissement VRD.",
    features: [
      "Ponts routiers (AGÉROUTE / HYDROCONCEPT) : ponts-cadres et ponts à poutres sous convois réglementaires",
      "Dalots hydrauliques routiers et portuaires : axes nationaux et Port minéralier de Bargny (SMP)",
      "Châteaux d'eau surélevés en BA (Fascicule 74) et bassins de rétention enterrés grande profondeur (DTU 14.1)",
      "Travaux maritimes, quais de pêche et plateformes VRD à séparateurs d'hydrocarbures",
    ],
  },
  {
    id: "diagnostic-expertise",
    title: "Diagnostic pathologique, auscultation NDT & réhabilitation",
    badge: "Audit NDT & réhabilitation",
    category: "Auscultation & réhabilitation",
    prestationTypes: ["Campagnes NDT in situ", "Audit de capacité portante", "Études de surélévation"],
    usageDomains: [
      "Immeubles tertiaires & sièges sociaux : vérification normative BA, CM et 6 lots techniques",
      "Équipements publics ERP : réhabilitation d'amphithéâtres 250 places (contre-flèches) & surélévation RDC → R+1",
      "Ouvrages métalliques & télécoms : vérification de flèches (consoles 9 m) & stabilité de pylônes sous nouvelles antennes",
    ],
    relatedProjectIds: [
      "rehabilitation-imperial-brands-irmap",
      "mosquee-darou-mousty",
      "pylones-telecoms-sonatel-free-algua",
    ],
    icon: "Hammer",
    image: "/img/real-projects/imperial-brands-1.jpg",
    desc: "Essais non destructifs (Ferroscan, Pundit Lab, scléromètre MPa), audits de solidité, plans de récolement et réhabilitations lourdes.",
    detailedText:
      "Grâce à son parc d'auscultation non destructive (NDT) étalonné et ses outils de recalcul aux éléments finis (RSA), SERMA BTP diagnostique l'état réel des ouvrages existants et prescrit les solutions de confortement, de rénovation architecturale ou de surélévation en toute sécurité.",
    features: [
      "Auscultation NDT complète : ultrasons Pundit Lab, scléromètre Schmidt (MPa), Ferroscan HA et fissuromètres",
      "Audit normatif global TCE d'immeubles existants (structure BA/CM, CFO/CFA, CVC, SSI, plomberie)",
      "Études de réhabilitation lourde, reprise en sous-œuvre et surélévation d'agences et sièges sociaux",
      "Relevés laser / station totale Leica TS16 et établissement des plans d'état des lieux et de récolement",
    ],
  },
  {
    id: "supervision-suivi-travaux",
    title: "Maîtrise d'œuvre (MOE / AMO), pilotage OPC & supervision HSE",
    badge: "MOE, AMO, OPC & HSE",
    category: "Management de projet",
    prestationTypes: ["Mission MOE / VISA / DET / AOR", "Assistance AMO", "Contrôle qualité & HSE"],
    usageDomains: [
      "Chantiers industriels & logistiques : contrôle de montage CM, serrage boulons HR & verticalité théodolite",
      "Programmes immobiliers R+ : réception contradictoire des fouilles, coffrages, ferraillages & essais béton 7j/28j",
      "Coordination multi-entités : pilotage OPC entre SB-S LABO, SB-S GROUP, SB-S LOGISTIK, SB-S INDUSTRIES & P2M",
    ],
    relatedProjectIds: [
      "hangar-agl-bel-air",
      "usine-anacarde-copeol",
      "chateaux-deau-onfp-richard-toll",
    ],
    icon: "ClipboardCheck",
    image: "/img/chantiers/chantier-02-poutre.jpg",
    desc: "Direction de l'exécution des travaux (DET), visa des plans EXE, contrôle ferraillage/béton/acier, rigueur HSE et validation des décomptes.",
    detailedText:
      "En prolongement direct des études d'ingénierie, SERMA BTP assure la supervision quotidienne sur site (MOE, AMO, OPC) afin de garantir la conformité stricte des travaux aux plans visés par les bureaux de contrôle (BUREAU VERITAS, SOCOTEC), le respect des délais et le zéro accident HSE.",
    features: [
      "Visa des plans d'exécution (VISA) et réception sur site des fondations, poteaux, voiles, poutres et dalles",
      "Contrôle des résistances béton (C25/30 à C40/50) et nuances d'aciers (FeE500, S235/S355, boulonnerie HR)",
      "Application stricte du Plan Général de Coordination (PGC) et port obligatoire des EPI normes EN / ISO",
      "Suivi financier, validation des attachements et décomptes, rapports hebdomadaires, PV et dossier DOE",
    ],
  },
  {
    id: "batiment-industrie-formation",
    title: "Unités industrielles clé en main & partenariat grandes écoles",
    badge: "Industrie & Formation BTP",
    category: "Ingénierie industrielle",
    prestationTypes: ["Conception-Réalisation industrielle", "Centres de formation ERP", "Insertion ingénieurs EPT / ESP"],
    usageDomains: [
      "Agro-industrie : usines de transformation d'anacarde, savonneries industrielles & halls de stockage",
      "Éducation & Formation : lycées techniques professionnels, centres horticoles & pôles ONFP / ADM",
      "Édifices communautaires & résidentiels : grandes mosquées, marchés régionaux & résidences contemporaines",
    ],
    relatedProjectIds: [
      "usine-copeol-niaguiss",
      "usine-anacarde-copeol",
      "lycee-liberte-adm",
      "mosquee-darou-mousty",
    ],
    icon: "Building2",
    image: "/img/real-projects/usine-anacarde-copeol.jpg",
    desc: "Ingénierie globale de complexes agro-industriels (COPEOL, OLEOSEN, SINE AGRO), lycées techniques et encadrement de jeunes ingénieurs.",
    detailedText:
      "SERMA BTP conçoit et supervise des complexes industriels structurants ainsi que des infrastructures éducatives modernes, tout en formant sur des projets réels les élèves-ingénieurs et techniciens supérieurs issus de l'EPT, de l'ESP, de SUP TP et de l'ONFP.",
    features: [
      "Complexes agro-industriels : usines COPEOL Niaguiss, unité OLEOSEN KM4 Dakar et usine SINE AGRO Sokone",
      "Infrastructures éducatives : lycées ADM (Derklé, Liberté), centres ONFP et Lycée Technique de Sandiara",
      "Grands édifices religieux et marchands : Grande Mosquée de Darou Mousty et Marché d'Odobéré",
      "Encadrement académique et stages de fin d'études (PFE) en calcul de structures Eurocodes et BIM 3D",
    ],
  },
];

export const officialReferences = [
  {
    id: "ref-01",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "VIVO ENERGY (SHELL)",
    project: "Conception et étude de 18+ stations-service SHELL au Sénégal",
    locations:
      "Vélingara, Liberté 5, AIBD, Diourbel, Mboro, Yeba, Diamalaye, Passy RN5 & RN9, KFC Pikine FSC, Mariste, Ross Béthio, Fatick, Joal, Keur Massar, Keur Madaro, Koussanar, DOT",
    year: "2017 à nos jours",
    funding: "VIVO ENERGY",
    missions: [
      "Auvent métallique : plan de charpente CM, détails et évacuation EP",
      "Bâtiment BAIE : toiture en charpente et chéneau en tôle inox pliée",
      "Local groupe électrogène, auvent et boutique",
      "Note de calcul Eurocode 3 / CM66 des éléments et assemblages",
    ],
  },
  {
    id: "ref-02",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "OLA ENERGY",
    project: "Étude et conception des stations-service OLA ENERGY",
    locations: "Ouagou Niayes, Golf, DOT Yarakh, Diamniadio, Diacksao",
    year: "2019–2021",
    funding: "OLA ENERGY / SGS",
    missions: [
      "Auvent métallique (plan de charpente, détails, chéneau et évacuation EP)",
      "Bâtiment BAIE : toiture en charpente et chéneau en tôle inox pliée",
      "Local groupe électrogène et auvent boutique",
      "Note de calcul des éléments de structure et des assemblages",
    ],
  },
  {
    id: "ref-03",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "ORYX ENERGIES",
    project: "Réfection du quai de pêche de Mbour & études multi-sites ORYX",
    locations: "Mbour, Ziguinchor, Brusubi (Gambie), Niangol · Djiffer",
    year: "2020–2023",
    funding: "ORYX ENERGIES",
    missions: [
      "Réfection du quai de pêche de Mbour",
      "Étude électricité CFO/CFA ORYX Ziguinchor · Brusubi (Gambie)",
      "Étude de la station ORYX Niangol · Djiffer",
      "Étude du mur de clôture BA à Ziguinchor",
    ],
  },
  {
    id: "ref-04",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "API",
    project: "Conception et étude de la station API Thiès (auvent bipode CM)",
    locations: "Thiès, Sénégal",
    year: "2016",
    funding: "API",
    missions: [
      "Étude de l'auvent bipode métallique",
      "Plan de charpente métallique (CM)",
      "Plan béton armé (BA) des fondations",
      "Carnets de détails d'assemblage",
    ],
  },
  {
    id: "ref-05",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "SOS PÉTROLE",
    project: "Conception et étude des stations SOS PÉTROLES Sicap Mbao",
    locations: "Sicap Mbao, Dakar",
    year: "2016–2018",
    funding: "SOS PÉTROLE / MARELA CONSTRUCTION",
    missions: [
      "Auvent métallique (plan de charpente, détails, chéneau et évacuation EP)",
      "Bâtiment BAIE : toiture en charpente et chéneau en tôle inox pliée",
      "Local groupe électrogène, auvent et boutique",
      "Note de calcul des éléments de structure et des assemblages",
    ],
  },
  {
    id: "ref-06",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "TECH INDUSTRIES (Dépôt TOTAL Kayes)",
    project: "Dimensionnement de réservoirs de stockage 5 000 m³, 3 000 m³ et 1 000 m³",
    locations: "Dépôt TOTAL Kayes",
    year: "2014",
    funding: "TOTAL / TECH INDUSTRIES",
    missions: [
      "Conception et dimensionnement de réservoirs fioul et gasoil de 5 000 m³, 3 000 m³ et 1 000 m³",
      "Dimensionnement du réservoir de stockage d'eau incendie",
      "Dimensionnement de la tuyauterie et de la passerelle métallique",
      "Dimensionnement de la piste VRD, de la voirie et du bâtiment annexe",
    ],
  },
  {
    id: "ref-07",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "ICOS / REBOTECH",
    project: "Charpente des abris de repos de Yoff & Place de Yoff (console de 9 m)",
    locations: "Yoff, Dakar",
    year: "Février 2016",
    funding: "REBOTECH",
    missions: [
      "Contrôle des plans de charpente CM et détails d'assemblage",
      "Vérification des flèches des poutres treillis en console de 9 mètres",
    ],
  },
  {
    id: "ref-08",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "BECO / RENOV INDUSTRIES",
    project: "Études APS, APD et EXE au Port Autonome de Dakar (PAD)",
    locations: "PAD · Dakar",
    year: "2021",
    funding: "RENOV INDUSTRIES",
    missions: [
      "Élaboration de l'Avant-projet sommaire (APS)",
      "Élaboration de l'Avant-projet détaillé (APD)",
      "Étude technique d'exécution complète (EXE)",
    ],
  },
  {
    id: "ref-09",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "AIBD",
    project: "Charpente de la Brigade de Gendarmerie ETDM à l'AIBD",
    locations: "Diass (AIBD)",
    year: "Mars 2016",
    funding: "AIBD",
    missions: [
      "Conception et étude d'une charpente de toiture avec variation de température ΔT = 30 °C",
      "Conception et calcul réglementaire des assemblages métalliques HR",
    ],
  },
  {
    id: "ref-10",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "CL CONSTRUCTION / ASECNA",
    project: "Charpentes des bâtiments A, B et C du Garage ASECNA à l'AIBD",
    locations: "Diass (AIBD)",
    year: "Mai 2016",
    funding: "AIBD",
    missions: [
      "Dimensionnement des charpentes de toiture des bâtiments A, B et C (ΔT = 30 °C)",
      "Conception et calcul des assemblages boulonnés et soudés",
    ],
  },
  {
    id: "ref-11",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "CABINET PATHÉ GAYE / ONFP",
    project: "Centre Horticole de Dakar · Charpente de toiture et réservoir",
    locations: "Dakar, Sénégal",
    year: "Octobre 2016",
    funding: "ONFP",
    missions: [
      "Conception et dimensionnement des charpentes de toiture et du réservoir",
      "Élaboration du dossier d'Avant-projet détaillé (APD)",
    ],
  },
  {
    id: "ref-12",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "CABINET PATHÉ GAYE / AGETIP",
    project: "Charpente du Marché Bou Bess (portique mixte sur 6 000 m²)",
    locations: "Dakar, Sénégal",
    year: "Octobre 2016",
    funding: "AGETIP",
    missions: [
      "Conception et étude des hangars poissons, légumes et fruits en portique mixte sur 6 000 m²",
      "Élaboration de l'APD et du Dossier d'Appel d'Offres (DAO)",
    ],
  },
  {
    id: "ref-13",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "ICOS / AGETIP",
    project: "Toiture métallique du Stade de Yoff",
    locations: "Yoff, Dakar",
    year: "Avril 2016",
    funding: "AGETIP",
    missions: [
      "Supervision et contrôle technique de la charpente métallique de couverture du stade",
    ],
  },
  {
    id: "ref-14",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "CABINET PATHÉ GAYE / AGETIP",
    project: "Marché Syndicat · Charpente métallique tridimensionnelle sur 6 000 m²",
    locations: "Dakar, Sénégal",
    year: "Juillet · Août 2018",
    funding: "AGETIP",
    missions: [
      "Conception et étude de la structure BA et de la toiture en charpente métallique 3D (6 000 m²)",
      "Élaboration de l'APD et du DAO",
    ],
  },
  {
    id: "ref-15",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "HYDROCONCEPT / AGÉROUTE",
    project: "Dimensionnement d'ouvrages hydrauliques (dalots) sur 3 axes routiers nationaux",
    locations: "Routes Ourossogui–Hamady Ounaré, Léona–Potou–Gandiol et Ndioum–Golléré",
    year: "2017–2018",
    funding: "AGÉROUTE",
    missions: [
      "Modélisation 3D des dalots routiers",
      "Chargement et calcul dynamique sous convois réglementaires",
      "Plans de coffrage et de ferraillage BA et suivi de validation VISA",
    ],
  },
  {
    id: "ref-16",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "HYDROCONCEPT / AGÉROUTE",
    project: "Conception et dimensionnement de deux ponts (pont-cadre et ponts à poutres)",
    locations: "Réseau routier national, Sénégal",
    year: "2017–2018",
    funding: "AGÉROUTE",
    missions: [
      "Dimensionnement d'un pont-cadre et de ponts à poutres avec et sans travée intermédiaire",
      "Modélisation 3D des ponts, chargement et calcul dynamique",
      "Plans de coffrage et ferraillage BA et suivi de validation",
    ],
  },
  {
    id: "ref-17",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "LABOSOL / SENEGAL MINERGY PORT (SMP)",
    project: "Ouvrages hydrauliques (dalots) du Port minéralier de Bargny",
    locations: "Bargny, Sénégal",
    year: "2018",
    funding: "SMP",
    missions: [
      "Modélisation 3D des dalots portuaires",
      "Chargement et calcul dynamique sous charges lourdes",
      "Plans de coffrage et ferraillage BA et suivi de validation",
    ],
  },
  {
    id: "ref-18",
    section: "Structures métalliques & ouvrages d'art",
    beneficiary: "SGS / BP & KOSMOS",
    project: "Expertise normative complète TCE d'un immeuble R+5 à Mermoz",
    locations: "Mermoz, Dakar",
    year: "2017",
    funding: "BP / KOSMOS",
    missions: [
      "Modélisation globale et vérification normative de la structure BA et CM",
      "Vérification des lots techniques : CFO/CFA, CVC, SSI, plomberie, vidéosurveillance et alarme",
    ],
  },
  {
    id: "ref-19",
    section: "Béton armé & lots techniques",
    beneficiary: "C2K / CHALLENGE 2000 (PAMECAS)",
    project: "Réhabilitation de l'agence PAMECAS de Bargny (RDC en R+1)",
    locations: "Bargny, Dakar",
    year: "Février 2016",
    funding: "PAMECAS",
    missions: [
      "Étude de réhabilitation et surélévation du RDC de l'agence en R+1",
      "Établissement des plans EXE de coffrage et de ferraillage BA",
    ],
  },
  {
    id: "ref-20",
    section: "Béton armé & lots techniques",
    beneficiary: "CABINET PATHÉ GAYE / ONFP",
    project: "Centres de formation ONFP (Marché Syndicat, Bou Bess & Centre Horticole)",
    locations: "Dakar, Sénégal",
    year: "2013 & 2017",
    funding: "ONFP",
    missions: [
      "Plans de béton armé (BA) et plans de charpente métallique (CM)",
      "Étude des lots techniques : électricité CFO/CFA, plomberie et CVC",
      "Élaboration de l'APD et du Dossier de Consultation des Entreprises (DCE)",
    ],
  },
  {
    id: "ref-21",
    section: "Béton armé & lots techniques",
    beneficiary: "SINE AGRO",
    project: "Conception et étude d'une usine agroalimentaire à Sokone",
    locations: "Sokone, Région de Fatick",
    year: "Mars 2016",
    funding: "SINE AGRO",
    missions: [
      "Conception et étude complète de l'usine agro-industrielle",
      "Plans de béton armé (BA) et plans de charpente métallique (CM)",
    ],
  },
  {
    id: "ref-22",
    section: "Béton armé & lots techniques",
    beneficiary: "SETCO / COSEC",
    project: "Bâtiments COSEC de Diourbel et Ziguinchor",
    locations: "Diourbel & Ziguinchor",
    year: "Mars 2016",
    funding: "COSEC Dakar",
    missions: [
      "Études d'exécution BA : plans de coffrage et de ferraillage complets",
    ],
  },
  {
    id: "ref-23",
    section: "Béton armé & lots techniques",
    beneficiary: "INGENIUM GROUP",
    project: "Immeuble R+7 à la Pyrotechnique (radier & évacuation EP)",
    locations: "Pyrotechnique, Dakar",
    year: "Avril 2016",
    funding: "Maîtrise d'ouvrage privée",
    missions: [
      "Descente de charges sur Robot Structural Analysis (RSA)",
      "Conception et dimensionnement du radier par la méthode des tranches",
      "Plans de coffrage et ferraillage BA de tous niveaux et réseau EP",
    ],
  },
  {
    id: "ref-24",
    section: "Béton armé & lots techniques",
    beneficiary: "ROBOTECH / ARMP",
    project: "Réhabilitation de l'IRMAP (ARMP) & amphithéâtre 250 places",
    locations: "Dakar, Sénégal",
    year: "Novembre 2016",
    funding: "ARMP",
    missions: [
      "Plans d'état des lieux et plans de récolement DOE",
      "Conception et étude d'un amphithéâtre ERP de 250 places",
      "Prise en compte des contre-flèches sur la structure de grande portée",
    ],
  },
  {
    id: "ref-25",
    section: "Béton armé & lots techniques",
    beneficiary: "SCI WOLLE",
    project: "Immeuble IGH Mandela R+9 à Dakar Plateau (radier 90 cm & feu 4h/2h)",
    locations: "Dakar Plateau",
    year: "Décembre 2016",
    funding: "SCI WOLLE",
    missions: [
      "Modélisation 3D et descente de charges sur logiciel RSA",
      "Radier général de 90 cm avec renforts anti-poinçonnement sous poteaux",
      "Plans de coffrage et ferraillage BA avec tenue au feu (4h sous-sol, 2h étages)",
    ],
  },
  {
    id: "ref-26",
    section: "Béton armé & lots techniques",
    beneficiary: "SADIO NDJIGUE",
    project: "Immeuble de grande hauteur IGH R+11 à l'ACI 2000 de Bamako",
    locations: "ACI 2000, Bamako, Mali",
    year: "Juin 2016",
    funding: "SADIO NDJIGUE",
    missions: [
      "Modélisation 3D et descente de charges sur logiciel RSA",
      "Dimensionnement du radier général de 90 cm anti-poinçonnement",
      "Plans de coffrage et ferraillage BA tous niveaux (tenue au feu 4h / 2h)",
    ],
  },
  {
    id: "ref-27",
    section: "Béton armé & lots techniques",
    beneficiary: "SBS / CSTP-ACBEP & BORAX",
    project: "Lots techniques du Lycée Technique de Sandiara & Résidence Malick Sy",
    locations: "Sandiara & Dakar",
    year: "2015–2016",
    funding: "CSTP / ACBEP & BORAX",
    missions: [
      "Études des lots techniques du Lycée Technique de Sandiara : CFO/CFA, CVC et plomberie",
      "Études du lot électricité CFO/CFA des villas et de la Résidence Malick Sy à Dakar",
    ],
  },
  {
    id: "ref-28",
    section: "Béton armé & lots techniques",
    beneficiary: "BATILUX",
    project: "Immeuble R+5 à Ngor (DAO & études d'exécution EXE)",
    locations: "Ngor, Dakar",
    year: "2021",
    funding: "BATILUX AFRICA",
    missions: [
      "Élaboration du Dossier d'Appel d'Offres (DAO)",
      "Étude technique d'exécution complète EXE (coffrage et ferraillage BA)",
    ],
  },
  {
    id: "ref-29",
    section: "Supervision & suivi des travaux",
    beneficiary: "OLEOSEN / COPEOL",
    project: "Unité de production de savon dur au KM4 Dakar (APS, APD, EXE & MOE)",
    locations: "KM4 · Dakar",
    year: "2021",
    funding: "OLEOSEN / COPEOL",
    missions: [
      "Élaboration de l'APS, de l'APD, étude EXE et assistance au dépouillement",
      "Supervision MOE des travaux, suivi OPC et validation des décomptes",
      "Établissement des rapports hebdomadaires/mensuels et des PV de chantier",
    ],
  },
  {
    id: "ref-30",
    section: "Supervision & suivi des travaux",
    beneficiary: "PRESS HIGHTECH",
    project: "Supervision d'un immeuble R+4 à Petit Mbao et d'un R+2 bureaux à Cambérène",
    locations: "Petit Mbao & Cambérène, Dakar",
    year: "2016 à nos jours",
    funding: "PRESS HIGHTECH",
    missions: [
      "Validation des plans BA et réception des coffrages/ferraillages sur site",
      "Vérification des résistances béton/acier et des lots techniques (CFO/CFA, CVC, plomberie)",
      "Contrôle du respect des normes HSE (EPI) et validation des décomptes",
    ],
  },
  {
    id: "ref-31",
    section: "Supervision & suivi des travaux",
    beneficiary: "ICOS / SONATEL",
    project: "Châteaux d'eau de Richard-Toll & Ourossogui + Esplanade de Yoff",
    locations: "Richard-Toll, Ourossogui & Yoff (Dakar)",
    year: "2016–2017",
    funding: "ICOS / SONATEL",
    missions: [
      "Réception des fondations sur radier, des élévations et de la coque BA des châteaux d'eau",
      "Réception génie civil BA et charpente CM de l'esplanade de Yoff",
      "Contrôle de conformité aux plans visés et respect des consignes HSE",
    ],
  },
  {
    id: "ref-32",
    section: "Pylônes télécoms & grande hauteur",
    beneficiary: "SONATEL / FREE (SECCO) / ALGUA / NEUROTECH",
    project: "Études, vérification et réception de pylônes télécoms de 15 m, 65 m et 75 m",
    locations: "Dakar, Touba, Kaolack, Thiès, Ndangalma, Bambey, Oussouye, Tambacounda",
    year: "2016–2024",
    funding: "SONATEL, FREE (SECCO), ALGUA INTERTECH, NEUROTECH",
    missions: [
      "SONATEL : visites de sites, plans de récolement, modélisation sous nouvelles antennes et réception",
      "SECCO / FREE : vérification structurelle Eurocode 3 de six (6) pylônes de 75 m",
      "ALGUA INTERTECH : étude d'exécution complète d'un pylône autostable galvanisé de 65 m",
      "NEUROTECH : étude d'un pylône sur terrasse BA de 15 m",
    ],
  },
];

export const projects = [
  {
    id: "hangar-agl-bel-air",
    title: "Hangar logistique AGL · Rocade Bel Air (Charpente grande portée & MOE)",
    category: "Charpente métallique",
    metalCategory: "acier-lamine-chaud",
    concreteDomain: "industriel",
    metalLabel: "Acier laminé à chaud S355JR & boulonnerie HR",
    usageLabel: "Logistique portuaire & entreposage grande hauteur",
    location: "Rocade Bel Air, Dakar",
    year: "2024",
    surface: "Hangar grande portée",
    duration: "Études BIM & Supervision MOE",
    client: "AGL Sénégal",
    norms: "Tekla BIM · RSA · Eurocode 3 · NF EN 1090",
    image: "/images/serma/hangar-agl-bel-air-01.jpg",
    gallery: [
      "/images/serma/hangar-agl-bel-air-01.jpg",
      "/images/serma/hangar-agl-bel-air-02.jpg",
      "/images/serma/hangar-agl-bel-air-03.jpg",
      "/images/serma/hangar-agl-bel-air-04.jpg",
    ],
    description:
      "Modélisation 3D BIM, dimensionnement Eurocode 3 des fermes treillis grande portée en acier S355JR, massifs d'ancrage BA et supervision du montage sur la Rocade Bel Air.",
    details:
      "Étude d'ingénierie complète et suivi d'exécution MOE / VISA / DET : portiques treillis, contreventements de versant, boulons HR précontraints, contrôle géométrique au théodolite et interface acier-béton.",
  },
  {
    id: "hangar-diamniadio-aprosi-38t",
    title: "Hangar logistique grande portée 36 m (38 T d'acier galvanisé) · PAD & APROSI",
    category: "Charpente métallique",
    metalCategory: "acier-galvanise-anticorrosion",
    concreteDomain: "industriel",
    metalLabel: "Acier HLE galvanisé à chaud ISO 1461 + Polyuréthane C4",
    usageLabel: "Plateforme multimodale sans poteau intermédiaire",
    location: "Diamniadio, Dakar",
    year: "2024",
    surface: "2 400 m² · Portée 36 m",
    duration: "4 mois",
    client: "PAD & APROSI",
    norms: "Eurocode 3 · ISO 1461 · BIM 3D",
    image: "/img/chantiers/chantier-12-hangar-3d.jpg",
    gallery: [
      "/img/chantiers/chantier-12-hangar-3d.jpg",
      "/img/chantiers/chantier-15-levage-charpente.jpg",
    ],
    description:
      "Conception, usinage CNC et montage d'une charpente tubulaire allégée de 38 T avec portée libre de 36 m et protection par galvanisation à chaud intégrale en atmosphère saline.",
    details:
      "Optimisation Eurocode 3 offrant 14 % de gain de poids d'acier, couplée à 450 m³ de béton armé pour les fondations et le dallage industriel sous charges lourdes.",
  },
  {
    id: "usine-copeol-niaguiss",
    title: "Usine agro-industrielle COPEOL de Niaguiss (Modélisation 3D, BA & CM)",
    category: "Génie civil industriel",
    concreteDomain: "industriel",
    metalCategory: "acier-lamine-chaud",
    metalLabel: "Acier laminé S275JR / S355JR & Béton armé C30/37",
    usageLabel: "Complexe agro-industriel & stockage",
    location: "Niaguiss, Ziguinchor, Sénégal",
    year: "2024–2025",
    surface: "Complexe industriel",
    duration: "Études EXE & Suivi",
    client: "COPEOL Sénégal",
    norms: "Eurocode 2 · Eurocode 3 · BIM 3D",
    image: "/img/projets-serma/usine-copeol-niaguiss/01.jpg",
    gallery: [
      "/img/projets-serma/usine-copeol-niaguiss/01.jpg",
      "/img/projets-serma/usine-copeol-niaguiss/02.jpg",
      "/img/projets-serma/usine-copeol-niaguiss/03.jpg",
    ],
    description:
      "Étude d'ingénierie structurelle, modélisation 3D BIM et dimensionnement béton armé (BA) / charpente métallique (CM) du complexe agro-industriel COPEOL à Niaguiss.",
    details:
      "Conception 3D des halls de process et de stockage, fondations industrielles, dallages sous charges lourdes (DTU 13.3) et réseaux VRD.",
  },
  {
    id: "parking-depot-sde-vivo",
    title: "Parking poids lourds & Dépôt logistique SDE / VIVO ENERGY",
    category: "Génie civil industriel",
    concreteDomain: "industriel",
    metalCategory: "prs-froid-inox-chaudronnerie",
    metalLabel: "Ombrières PRS & Dallage BA armé sous essieux 13T",
    usageLabel: "Plateforme logistique hydrocarbures & VRD",
    location: "Dakar, Sénégal",
    year: "2024–2025",
    surface: "Plateforme poids lourds",
    duration: "Études APS / APD / EXE",
    client: "SDE / VIVO ENERGY Sénégal",
    norms: "Eurocode 2 · DTU 13.3 · ICPE / HSE",
    image: "/img/projets-serma/parking-depot-sde-vivo/01.jpg",
    gallery: [
      "/img/projets-serma/parking-depot-sde-vivo/01.jpg",
      "/img/projets-serma/parking-depot-sde-vivo/02.jpg",
      "/img/projets-serma/parking-depot-sde-vivo/03.jpg",
      "/img/projets-serma/parking-depot-sde-vivo/04.jpg",
    ],
    description:
      "Conception et modélisation 3D du parking et dépôt logistique : chaussées béton armé pour camions-citernes, séparateurs d'hydrocarbures VRD et auvents métalliques.",
    details:
      "Études APS, APD et EXE des voiries lourdes, réseaux d'assainissement EP, ombrières métalliques et ouvrages de sécurité incendie ICPE.",
  },
  {
    id: "marche-odobere",
    title: "Étude d'ingénierie & modélisation 3D BIM du Marché d'Odobéré",
    category: "Bâtiment & architecture",
    concreteDomain: "commercial",
    metalCategory: "acier-lamine-chaud",
    usageLabel: "Équipement commercial ERP & halles ventilées",
    location: "Odobéré, Sénégal",
    year: "2024–2025",
    surface: "Équipement marchand ERP",
    duration: "Études & Plans EXE",
    client: "Maîtrise d'ouvrage publique",
    norms: "Eurocode 2 · Eurocode 3 · BIM 3D",
    image: "/img/projets-serma/marche-odobere/01.jpg",
    gallery: [
      "/img/projets-serma/marche-odobere/01.jpg",
      "/img/projets-serma/marche-odobere/02.jpg",
      "/img/projets-serma/marche-odobere/03.jpg",
      "/img/projets-serma/marche-odobere/04.jpg",
      "/img/projets-serma/marche-odobere/05.jpg",
      "/img/projets-serma/marche-odobere/06.jpg",
    ],
    description:
      "Études techniques, rendus 3D et calcul des structures en béton armé (BA) et couverture métallique (CM) du Marché d'Odobéré.",
    details:
      "Conception globale réunissant étals couverts, cantines commerciales, circulation ventilée, blocs techniques et assainissement VRD.",
  },
  {
    id: "projet-auvent-shell",
    title: "Étude Charpente Métallique · Auvent Station-Service SHELL",
    category: "Charpente métallique",
    metalCategory: "prs-froid-inox-chaudronnerie",
    metalLabel: "Profilés PRS, pannes Z/C & chéneau tôle Inox 304L",
    usageLabel: "Station-service & distribution d'hydrocarbures",
    location: "Dakar & Régions, Sénégal",
    year: "2024",
    surface: "Auvent grande portée",
    duration: "Études EXE & Calcul au vent",
    client: "VIVO ENERGY (SHELL Sénégal)",
    norms: "Eurocode 1 · Eurocode 3 · RSA",
    image: "/img/projets-serma/projet-auvent-shell/01.jpg",
    gallery: [
      "/img/projets-serma/projet-auvent-shell/01.jpg",
      "/img/projets-serma/projet-auvent-shell/02.jpg",
      "/img/projets-serma/projet-auvent-shell/03.jpg",
      "/img/projets-serma/projet-auvent-shell/04.jpg",
    ],
    description:
      "Modélisation aux éléments finis (RSA) et dimensionnement de l'auvent métallique : poteaux, porte-à-faux, pannes Z/C, chéneaux inox et massifs d'ancrage BA.",
    details:
      "Notes de calcul sous vent côtier extrême, vérification au soulèvement, carnets de platines boulonnées HR et plans d'atelier.",
  },
  {
    id: "tribune-stade-saraya",
    title: "Étude de Structure BA & CM · Tribune du Stade de Saraya",
    category: "Charpente métallique",
    metalCategory: "acier-lamine-chaud",
    concreteDomain: "commercial",
    metalLabel: "Acier laminé S355JR en porte-à-faux sur gradins BA",
    usageLabel: "Infrastructure sportive & ERP",
    location: "Saraya, Kédougou, Sénégal",
    year: "2024",
    surface: "Tribune couverte ERP",
    duration: "Études BA & CM",
    client: "Infrastructures Sportives",
    norms: "Eurocode 2 · Eurocode 3 · ERP",
    image: "/img/projets-serma/tribune-stade-saraya/01.jpg",
    gallery: [
      "/img/projets-serma/tribune-stade-saraya/01.jpg",
      "/img/projets-serma/tribune-stade-saraya/02.jpg",
      "/img/projets-serma/tribune-stade-saraya/03.jpg",
      "/img/projets-serma/tribune-stade-saraya/04.jpg",
    ],
    description:
      "Étude béton armé (BA) des gradins et dimensionnement de la charpente métallique (CM) en console de la tribune officielle du Stade de Saraya.",
    details:
      "Modélisation 3D couplée gradins BA / couverture acier, analyse dynamique sous charge de foule et vent, fondations et plans EXE.",
  },
  {
    id: "immeuble-r5-massire-sylla-yoff",
    title: "Étude Béton Armé · Immeuble R+5 Massiré SYLLA (Yoff)",
    category: "Bâtiment & architecture",
    concreteDomain: "residentiel",
    usageLabel: "Immeuble résidentiel & commerces R+5",
    location: "Hangar Pèlerins, Yoff, Dakar",
    year: "2024",
    surface: "Immeuble R+5",
    duration: "Études BA EXE",
    client: "Promoteur privé",
    norms: "Eurocode 2 · BAEL 91 · RSA",
    image: "/img/projets-serma/immeuble-r5-massire-sylla-yoff/01.jpg",
    gallery: [
      "/img/projets-serma/immeuble-r5-massire-sylla-yoff/01.jpg",
      "/img/projets-serma/immeuble-r5-massire-sylla-yoff/02.jpg",
      "/img/projets-serma/immeuble-r5-massire-sylla-yoff/03.jpg",
    ],
    description:
      "Étude béton armé (BA) intégrale et modélisation 3D RSA d'un immeuble R+5 à Yoff : fondations côtières, poteaux, poutres, planchers et escaliers.",
    details:
      "Descente de charges complète, dimensionnement du radier/semelles en zone côtière (classe d'exposition marine XS) et plans EXE de coffrage/ferraillage.",
  },
  {
    id: "lycee-derkle-adm",
    title: "Étude Béton Armé · Construction du Lycée de Derklé (ADM)",
    category: "Bâtiment & architecture",
    concreteDomain: "commercial",
    usageLabel: "Établissement public d'enseignement ERP",
    location: "Derklé, Dakar, Sénégal",
    year: "2024",
    surface: "Complexe scolaire ADM",
    duration: "Études BA & BIM 3D",
    client: "ADM",
    norms: "Eurocode 2 · BAEL 91 · ERP Scolaire",
    image: "/img/projets-serma/lycee-derkle-adm/01.jpg",
    gallery: [
      "/img/projets-serma/lycee-derkle-adm/01.jpg",
      "/img/projets-serma/lycee-derkle-adm/02.jpg",
      "/img/projets-serma/lycee-derkle-adm/03.jpg",
      "/img/projets-serma/lycee-derkle-adm/04.jpg",
    ],
    description:
      "Études béton armé (BA) et modélisation 3D des bâtiments pédagogiques et administratifs du Lycée de Derklé dans le cadre du programme ADM.",
    details:
      "Calcul des portiques BA, dalles pleines et corps creux, fondations adaptées au rapport géotechnique, notes de calcul et plans EXE.",
  },
  {
    id: "lycee-liberte-adm",
    title: "Étude Béton Armé · Construction du Lycée Liberté (ADM)",
    category: "Bâtiment & architecture",
    concreteDomain: "commercial",
    usageLabel: "Établissement public d'enseignement ERP",
    location: "Liberté, Dakar, Sénégal",
    year: "2024",
    surface: "Établissement scolaire ADM",
    duration: "Études BA & BIM 3D",
    client: "ADM",
    norms: "Eurocode 2 · BAEL 91 · ERP Scolaire",
    image: "/img/projets-serma/lycee-liberte-adm/01.jpg",
    gallery: [
      "/img/projets-serma/lycee-liberte-adm/01.jpg",
      "/img/projets-serma/lycee-liberte-adm/02.jpg",
      "/img/projets-serma/lycee-liberte-adm/03.jpg",
    ],
    description:
      "Dimensionnement béton armé (BA) et plans d'exécution structurels pour le projet de construction du Lycée Liberté à Dakar (programme ADM).",
    details:
      "Modélisation numérique 3D des blocs scolaires, optimisation des ratios d'aciers HA et plans de coffrage/ferraillage visés.",
  },
  {
    id: "usine-anacarde-copeol",
    title: "Usine d'anacarde & Unité de savon dur (COPEOL / OLEOSEN KM4)",
    category: "Génie civil industriel",
    concreteDomain: "industriel",
    metalCategory: "acier-lamine-chaud",
    metalLabel: "Portiques acier S275JR & Génie civil industriel BA",
    usageLabel: "Unité industrielle de production & supervision MOE",
    location: "KM4 Dakar & Zone agro-industrielle",
    year: "2021–2024",
    surface: "6 800 m²",
    duration: "14 mois",
    client: "COPEOL / OLEOSEN Sénégal",
    norms: "Eurocode 2 • Eurocode 3 • APS / APD / EXE",
    image: "/img/real-projects/usine-anacarde-copeol.jpg",
    gallery: [
      "/img/real-projects/usine-anacarde-copeol.jpg",
      "/img/real-projects/usine-copeol-2.jpg",
      "/img/real-projects/usine-copeol-3.jpg",
    ],
    description:
      "Études APS, APD, EXE, assistance au dépouillement et supervision MOE des travaux pour l'unité industrielle OLEOSEN / COPEOL.",
    details:
      "Notes de calcul BA et CM, voiries poids lourds VRD, contrôle quotidien de chantier, validation des décomptes et rapports d'avancement.",
  },
  {
    id: "stations-vivo-ola-oryx",
    title: "Conception et étude de 25+ stations-service (SHELL, OLA, ORYX, API, SOS)",
    category: "Charpente métallique",
    metalCategory: "prs-froid-inox-chaudronnerie",
    metalLabel: "Profilés PRS, auvents acier & chéneaux en tôle Inox pliée",
    usageLabel: "Réseau national de stations-service ICPE",
    location: "Dakar, AIBD, Thiès, Diourbel, Fatick, Mbour, Ziguinchor, Gambie",
    year: "2016–2025",
    surface: "25+ stations étudiées",
    duration: "Programme pluriannuel",
    client: "Réseaux pétroliers nationaux",
    norms: "Eurocode 3 • CM66 • Normes ICPE",
    image: "/img/chantiers/chantier-17-station-shell.jpg",
    gallery: [
      "/img/chantiers/chantier-17-station-shell.jpg",
      "/img/chantiers/chantier-07-station-oryx.jpg",
      "/img/chantiers/chantier-08-oryx-fass-mbao.jpg",
    ],
    description:
      "Référence nationale en conception de stations-service : auvents métalliques, bâtiments BAIE avec chéneau en tôle inox pliée, boutiques et pistes béton.",
    details:
      "Plans de charpente CM, détails d'assemblages boulonnés, réseaux EP / séparateurs d'hydrocarbures et massifs d'ancrage BA.",
  },
  {
    id: "immeubles-igh-r7-r8-r9-r11",
    title: "Immeubles IGH : R+11 Bamako (ACI 2000), Mandela R+9 Plateau, R+8 & R+7 Dakar",
    category: "Bâtiment & architecture",
    concreteDomain: "commercial",
    usageLabel: "Tours tertiaires, bureaux & résidences IGH",
    location: "Dakar Plateau, Pyrotechnique, Ngor & Bamako (Mali)",
    year: "2016–2024",
    surface: "4 200 à 8 500 m²",
    duration: "12 à 18 mois",
    client: "Promoteurs institutionnels & privés",
    norms: "RSA • Radier 90 cm • Tenue au feu 4h / 2h",
    image: "/img/real-projects/project-bg1.jpg",
    gallery: [
      "/img/real-projects/project-bg1.jpg",
      "/img/chantiers/chantier-03-immeuble-ba.jpg",
      "/img/chantiers/chantier-11-immeuble-livre.jpg",
    ],
    description:
      "Modélisation 3D aux éléments finis (RSA), dimensionnement de radiers généraux de 90 cm anti-poinçonnement et plans BA avec tenue au feu 4h/2h.",
    details:
      "Études structurelles complètes des tours R+7 à R+11 incluant voiles de contreventement, cages d'ascenseurs et synthèse des lots techniques.",
  },
  {
    id: "marches-thies-boubess-syndicat",
    title: "Marché aux poissons de Thiès & marchés Bou Bess et Syndicat (6 000 m²)",
    category: "Charpente métallique",
    metalCategory: "acier-lamine-chaud",
    concreteDomain: "commercial",
    metalLabel: "Portiques mixtes BA & Charpente tridimensionnelle acier S275/S355",
    usageLabel: "Grands marchés couverts de 6 000 m²",
    location: "Thiès & Dakar, Sénégal",
    year: "2016–2024",
    surface: "6 000 m² par halle",
    duration: "10 mois",
    client: "AGETIP / Collectivités",
    norms: "Eurocode 3 • Portique mixte & Treillis 3D",
    image: "/img/real-projects/marche-poisson-thies.png",
    gallery: [
      "/img/real-projects/marche-poisson-thies.png",
      "/img/real-projects/marche-thies-2.jpg",
      "/img/chantiers/chantier-13-fermes-treillis.jpg",
    ],
    description:
      "Conception des structures BA et toitures en charpente métallique tridimensionnelle en portique mixte sur 6 000 m² (APD & DAO).",
    details:
      "Halles poissons, fruits et légumes, bâtiments administratifs R+1, chambres froides et réseaux d'assainissement VRD.",
  },
  {
    id: "pylones-telecoms-sonatel-free-algua",
    title: "Pylônes télécoms de 15 m, 65 m et 75 m (SONATEL, FREE / SECCO, ALGUA)",
    category: "Charpente métallique",
    metalCategory: "acier-galvanise-anticorrosion",
    metalLabel: "Cornières en acier HLE galvanisé à chaud ISO 1461",
    usageLabel: "Infrastructures télécoms & énergie grande hauteur",
    location: "Dakar, Touba, Kaolack, Thiès, Bambey, Oussouye, Tambacounda",
    year: "2016–2024",
    surface: "Hauteurs 15 m à 75 m",
    duration: "Missions nationales",
    client: "Opérateurs Télécoms",
    norms: "Eurocode 1 (Vent) • Eurocode 3 Partie 3-1",
    image: "/img/chantiers/chantier-06-pylone-telecom.jpg",
    gallery: ["/img/chantiers/chantier-06-pylone-telecom.jpg"],
    description:
      "Étude de pylône autostable de 65 m, vérification de 6 pylônes de 75 m, pylône terrasse de 15 m et audits sur 8 régions du Sénégal.",
    details:
      "Modélisation au vent extrême sous surcharges d'antennes et tambours, vérification des membrures galvanisées, boulons HR et massifs BA.",
  },
  {
    id: "charpentes-aibd-depot-total",
    title: "Charpentes AIBD Diass (ETDM & ASECNA) & Dépôt TOTAL Kayes (5 000 m³)",
    category: "Charpente métallique",
    metalCategory: "prs-froid-inox-chaudronnerie",
    metalLabel: "Acier laminé S275 (ΔT = 30 °C) & Viroles chaudronnées acier",
    usageLabel: "Halls aéroportuaires & bacs hydrocarbures 5 000 m³",
    location: "AIBD Diass, PAD Dakar & Kayes",
    year: "2014–2021",
    surface: "Cuves 1 000 à 5 000 m³ & Halls A, B, C",
    duration: "10 mois",
    client: "AIBD, ASECNA, TOTAL",
    norms: "Eurocode 3 • ΔT = 30 °C • CODETI / API 650",
    image: "/img/chantiers/chantier-15-levage-charpente.jpg",
    gallery: [
      "/img/chantiers/chantier-15-levage-charpente.jpg",
      "/img/chantiers/chantier-12-hangar-3d.jpg",
    ],
    description:
      "Charpentes de la Gendarmerie ETDM et des bâtiments A, B, C ASECNA à l'AIBD (ΔT = 30 °C) et réservoirs de 1 000 à 5 000 m³.",
    details:
      "Calcul des dilatations thermiques, assemblages boulonnés/soudés, bacs fioul/gasoil, réserve d'eau incendie et passerelles acier.",
  },
  {
    id: "chateaux-deau-onfp-richard-toll",
    title: "Châteaux d'eau surélevés en béton armé (ONFP, Richard-Toll & Ourossogui)",
    category: "Ouvrages d'art",
    concreteDomain: "industriel",
    usageLabel: "Stockage hydraulique surélevé & adduction d'eau",
    location: "Dakar, Richard-Toll & Ourossogui",
    year: "2016–2024",
    surface: "Cuve 150 m³ • Hauteur 25 m",
    duration: "8 mois",
    client: "ONFP & ICOS",
    norms: "Fascicule 74 • Eurocode 2 Partie 3",
    image: "/img/real-projects/chateau-deau-onfp.png",
    gallery: ["/img/real-projects/chateau-deau-onfp.png"],
    description:
      "Conception hydraulique selon le Fascicule 74 et réception du radier, du fût et de la coque étanche BA des châteaux d'eau surélevés.",
    details:
      "Maîtrise de la fissuration, étanchéité dans la masse et contrôle contradictoire des ferraillages en grande hauteur.",
  },
  {
    id: "ponts-dalots-ageroute-bargny",
    title: "Ouvrages d'art AGÉROUTE (2 ponts & dalots) et Port minéralier de Bargny (SMP)",
    category: "Ouvrages d'art",
    concreteDomain: "industriel",
    usageLabel: "Franchissements routiers nationaux & portuaires",
    location: "Ourossogui, Gandiol, Golléré & Port de Bargny",
    year: "2017–2018",
    surface: "Ponts-cadres, ponts à poutres & dalots",
    duration: "12 mois",
    client: "AGÉROUTE & SMP",
    norms: "Modélisation 3D RSA • Eurocodes 2 & 4",
    image: "/img/chantiers/chantier-18-topo-autoroute.jpg",
    gallery: [
      "/img/chantiers/chantier-18-topo-autoroute.jpg",
      "/img/chantiers/chantier-04-longrines.jpg",
    ],
    description:
      "Dimensionnement dynamique d'un pont-cadre, de ponts à poutres et de dalots routiers et portuaires sous convois lourds.",
    details:
      "Modélisation 3D RSA, calcul dynamique, plans complets de coffrage et ferraillage BA et suivi de validation VISA.",
  },
  {
    id: "rehabilitation-imperial-brands-irmap",
    title: "Diagnostic NDT & réhabilitation : Siège IMPERIAL BRANDS, IRMAP (ARMP) & R+5 Mermoz",
    category: "Diagnostic & réhabilitation",
    concreteDomain: "commercial",
    usageLabel: "Audit NDT, réhabilitation lourde & amphithéâtre 250 places",
    location: "Dakar (Hann, Mermoz, Plateau)",
    year: "2016–2023",
    surface: "3 400 m² (R+3 à R+5)",
    duration: "9 mois",
    client: "IMPERIAL BRANDS, ARMP, SGS",
    norms: "Eurocode 2 • Ferroscan & Scléromètre NDT",
    image: "/img/real-projects/imperial-brands-1.jpg",
    gallery: [
      "/img/real-projects/imperial-brands-1.jpg",
      "/img/real-projects/imperial-brands-2.jpg",
      "/img/real-projects/controle-chantier-c1.jpg",
    ],
    description:
      "Auscultation non destructive (NDT), modernisation de sièges sociaux, amphithéâtre de 250 places (contre-flèches) et expertise TCE.",
    details:
      "Relevés d'état des lieux, essais Ferroscan / Pundit Lab / scléromètre et vérification BA, CM, CFO/CFA, CVC et SSI.",
  },
  {
    id: "mosquee-darou-mousty",
    title: "Rénovation & Extension de la Grande Mosquée de Darou Mousty",
    category: "Bâtiment & architecture",
    concreteDomain: "commercial",
    usageLabel: "Édifice religieux monumental ERP",
    location: "Darou Mousty, Région de Louga",
    year: "2024",
    surface: "3 800 m²",
    duration: "12 mois",
    client: "Maîtrise d'ouvrage communautaire",
    norms: "Eurocode 2 • BAEL 91 révisé 99",
    image: "/img/real-projects/mosquee-darou-mousty.jpg",
    gallery: [
      "/img/real-projects/mosquee-darou-mousty.jpg",
      "/img/real-projects/mosquee-darou-mousty-2.png",
    ],
    description:
      "Diagnostic structurel et dimensionnement béton armé (BA) : grands portiques d'arcades, coupoles monumentales, 4 minarets et parvis.",
    details:
      "Modélisation 3D architecturale et structurelle pour l'extension et la mise en sécurité de l'édifice.",
  },
  {
    id: "villa-diagne-fatou-kane",
    title: "Villas contemporaines R+1 & R+2 et Résidence Malick Sy",
    category: "Bâtiment & architecture",
    concreteDomain: "residentiel",
    usageLabel: "Habitat résidentiel contemporain haut standing",
    location: "Dakar, Sénégal",
    year: "2016–2025",
    surface: "480 à 620 m²",
    duration: "8 à 10 mois",
    client: "Maîtrise d'ouvrage privée",
    norms: "Eurocode 2 • BAEL 91 • Lots CFO/CFA & CVC",
    image: "/img/real-projects/villa-diagne.jpg",
    gallery: [
      "/img/real-projects/villa-diagne.jpg",
      "/img/real-projects/villa-diagne-2.jpg",
      "/img/real-projects/villa-fatou-kane.jpg",
    ],
    description:
      "Conception BIM 3D, études béton armé (porte-à-faux, poutres noyées) et lots techniques pour des villas contemporaines à Dakar.",
    details:
      "Plans architecturaux, maquettes BIM 3D, notes de calcul BA, coffrage/ferraillage et études CFO/CFA, plomberie et CVC.",
  },
  {
    id: "residence-piscine-sow-pshg",
    title: "Résidences de prestige avec piscine BA banchée & Complexe PSHG",
    category: "Bâtiment & architecture",
    concreteDomain: "residentiel",
    usageLabel: "Résidentiel haut standing & ouvrages hydrauliques privés",
    location: "Dakar & Petite Côte, Sénégal",
    year: "2024",
    surface: "740 à 850 m²",
    duration: "11 mois",
    client: "Promoteurs privés & PSHG",
    norms: "Eurocode 2 • Fascicule 74 (Bassin BA)",
    image: "/img/real-projects/immeuble-sow-3d.jpg",
    gallery: [
      "/img/real-projects/immeuble-sow-3d.jpg",
      "/img/chantiers/chantier-19-piscine-ba.jpg",
      "/img/real-projects/complexe-pshg.jpg",
    ],
    description:
      "Études EXE de résidences haut standing incluant piscines en béton armé banché étanche, grandes portées et aménagements VRD.",
    details:
      "Calcul des bassins BA selon le Fascicule 74, porte-à-faux architecturaux et supervision du gros œuvre.",
  },
];

export const chantierGallery = [
  {
    id: "ch-15",
    title: "Levage à la grue d'une charpente métallique S355JR avec mezzanine",
    category: "Charpente métallique",
    image: "/img/chantiers/chantier-15-levage-charpente.jpg",
    location: "Pôle industriel, Sénégal",
    description:
      "Assemblage sur site par grue mobile de portiques en acier S355JR, pannes Z et plancher intermédiaire de mezzanine.",
  },
  {
    id: "ch-18",
    title: "Levé topographique à la station totale Leica TS16 sur axe autoroutier",
    category: "Topographie & levés",
    image: "/img/chantiers/chantier-18-topo-autoroute.jpg",
    location: "Corridor autoroutier, Sénégal",
    description:
      "Implantation géodésique et relevé altimétrique de précision réalisés par la brigade topographique de SERMA BTP.",
  },
  {
    id: "ch-20",
    title: "Implantation géodésique GPS & station totale avec EPI complets",
    category: "Topographie & levés",
    image: "/img/chantiers/chantier-20-geometre-station.jpg",
    location: "Site d'aménagement, Sénégal",
    description:
      "Matérialisation des axes d'ouvrages et polygonation de précision dans le strict respect des normes HSE / EPI.",
  },
  {
    id: "ch-06",
    title: "Audit structurel et inspection d'un pylône télécoms grande hauteur",
    category: "Auscultation & diagnostic",
    image: "/img/chantiers/chantier-06-pylone-telecom.jpg",
    location: "Réseau télécoms national, Sénégal",
    description:
      "Modélisation sous chargement d'antennes additionnelles, vérification des cornières galvanisées et des massifs BA.",
  },
  {
    id: "ch-17",
    title: "Auvent métallique, chéneau Inox et piste BA de station-service SHELL",
    category: "Charpente métallique",
    image: "/img/chantiers/chantier-17-station-shell.jpg",
    location: "Réseau VIVO ENERGY Sénégal",
    description:
      "Auvent métallique PRS, évacuation EP, bâtiment BAIE avec chéneau en tôle inox pliée et voirie lourde BA.",
  },
  {
    id: "ch-07",
    title: "Diagnostic NDT d'auvent métallique de station-service ORYX ENERGIES",
    category: "Auscultation & diagnostic",
    image: "/img/chantiers/chantier-07-station-oryx.jpg",
    location: "Sénégal",
    description:
      "Expertise structurelle et prescription du protocole de remise en conformité Eurocode 3.",
  },
  {
    id: "ch-19",
    title: "Piscine résidentielle en béton armé (BA) banché étanche",
    category: "Exécution & béton armé",
    image: "/img/chantiers/chantier-19-piscine-ba.jpg",
    location: "Dakar, Sénégal",
    description:
      "Ouvrage hydraulique étanche en BA calculé selon le Fascicule 74 pour résidence de haut standing.",
  },
  {
    id: "ch-02",
    title: "Réception contradictoire du ferraillage HA d'une poutre de grand élancement",
    category: "Exécution & béton armé",
    image: "/img/chantiers/chantier-02-poutre.jpg",
    location: "Supervision MOE, Dakar",
    description:
      "Validation des travaux de coffrage et ferraillage des poutres et planchers conformément aux plans EXE visés.",
  },
  {
    id: "ch-04",
    title: "Coulage du béton de propreté et pose des armatures de longrines et radier",
    category: "Fondations & gros œuvre",
    image: "/img/chantiers/chantier-04-longrines.jpg",
    location: "Fondations d'immeuble, Dakar",
    description:
      "Contrôle de l'enrobage réglementaire sur cales à béton et alignement des attentes de voiles et poteaux BA.",
  },
  {
    id: "ch-01",
    title: "Ferraillage de plancher à corps creux (hourdis) et réservations MEP",
    category: "Exécution & béton armé",
    image: "/img/chantiers/chantier-01-hourdis.jpg",
    location: "Dakar, Sénégal",
    description:
      "Réception du plancher BA et vérification des réservations des lots techniques (CFO/CFA, plomberie, CVC).",
  },
  {
    id: "ch-05",
    title: "Façonnage d'armatures FeE500 de semelles filantes sur site industriel",
    category: "Fondations & gros œuvre",
    image: "/img/chantiers/chantier-05-semelles.jpg",
    location: "Site industriel, Sénégal",
    description:
      "Préfabrication des cages d'armatures haute adhérence (HA FeE500) conformes aux plans EXE SERMA BTP.",
  },
  {
    id: "ch-13",
    title: "Pose de fermes treillis acier sur poteaux BA (portique mixte)",
    category: "Charpente métallique",
    image: "/img/chantiers/chantier-13-fermes-treillis.jpg",
    location: "Équipements marchands ERP, Sénégal",
    description:
      "Assemblage en portique mixte associant poteaux en béton armé et fermes treillis métalliques grande portée.",
  },
];

// Organigramme & Équipe : noms/photos retirés sur les postes en cours de réaffectation conformément aux instructions client
export const teamMembers = [
  {
    id: "magatte-niang",
    name: "Mr. Magatte NIANG",
    role: "Directeur général (DG)",
    department: "Direction générale",
    qualification:
      "Ingénieur polytechnicien (EPT) • Ingénieur CHEM calcul des structures (Paris) • Enseignant à l'EPT, l'ESP et SUP TP",
    bio: "Ingénieur en calcul des structures complexes (BA, béton précontraint et CM) et enseignant-chercheur dans les grandes écoles polytechniques, il dirige SERMA BTP depuis 2012 avec une exigence constante de rigueur scientifique.",
    image: "/img/team/magatte-niang.jpg",
  },
  {
    id: "fatoumata-balde",
    name: "Fatoumata BALDÉ",
    role: "Responsable administrative et financière (RAF)",
    department: "Administration et finances",
    qualification: "Gestion administrative, financière et comptable des marchés BTP",
    bio: "Pilote la gestion administrative, financière, fiscale et contractuelle de SERMA BTP, le suivi des cautions de marché, des décomptes et des relations institutionnelles.",
    image: "/img/team/2.jpeg",
  },
  {
    id: "fatima-ba",
    name: "Fatima BA",
    role: "Directrice technique & responsable des études (DT)",
    department: "Direction des études",
    qualification: "Ingénieure polytechnicienne · ESP (École Supérieure Polytechnique)",
    bio: "Coordonne l'ensemble du bureau d'études techniques (pôles BA, CM, hydraulique et lots techniques), valide les hypothèses Eurocodes et supervise la qualité des dossiers EXE.",
    image: "/img/team/3.jpeg",
  },
  {
    id: "ousseynou-fall",
    name: "Ousseynou FALL",
    role: "Responsable supervision, diagnostic & travaux",
    department: "Travaux et maîtrise d'œuvre",
    qualification: "Ingénieur polytechnicien · ESP (Génie civil)",
    bio: "Assure la direction opérationnelle des chantiers, le pilotage OPC, les campagnes d'auscultation NDT et la réception contradictoire des ouvrages.",
    image: "/img/team/4.jpeg",
  },
  {
    id: "adja-fatou-latouffe",
    name: "",
    role: "Chargée de projet d'étude béton armé (BA)",
    department: "Pôle béton armé (BA)",
    qualification: "Ingénieure génie civil",
    bio: "Spécialisée dans la modélisation par éléments finis (Robot Structural Analysis, CBS, Expert BA) et le dimensionnement des superstructures et fondations d'immeubles et d'ouvrages hydrauliques.",
    image: null,
  },
  {
    id: "ndeye-sokhna-bakhoum",
    name: "Ndèye Sokhna BAKHOUM",
    role: "Responsable Pôle construction métallique (CM)",
    department: "Pôle construction métallique (CM)",
    qualification: "Ingénieure polytechnicienne · ESP",
    bio: "Experte en calcul de charpentes métalliques de grande portée, hangars industriels, halles de marchés et auvents pétroliers selon l'Eurocode 3 et les règles CM66 / NV65.",
    image: "/img/team/7.jpeg",
  },
  {
    id: "abdoulaye-ka",
    name: "",
    role: "Chargé de projet d'étude construction métallique (CM)",
    department: "Pôle construction métallique (CM)",
    qualification: "",
    bio: "",
    image: null,
  },
  {
    id: "mouhamed-diallo-ing",
    name: "Mouhamed DIENG",
    role: "Chargé de projet d'étude béton armé (BA)",
    department: "Pôle béton armé (BA)",
    qualification: "Ingénieur génie civil · ESP",
    bio: "Réalise les descentes de charges, les notes de calcul béton armé aux Eurocodes et BAEL 91 ainsi que les diagnostics pathologiques au Ferroscan et scléromètre.",
    image: null,
  },
  {
    id: "mohamed-dieng",
    name: "",
    role: "Dessinateur / Projeteur BIM et DAO",
    department: "Pôle DAO et modélisation BIM",
    qualification: "",
    bio: "",
    image: null,
  },
  {
    id: "mouhamed-diallo-proj",
    name: "Mouhamed DIALLO",
    role: "Dessinateur / Projeteur génie civil",
    department: "Pôle DAO et modélisation BIM",
    qualification: "Technicien en génie civil",
    bio: "Spécialiste du dessin technique d'exécution, des plans de détails d'armatures, des relevés d'état des lieux et des rendus architecturaux 3D.",
    image: "/img/team/10.jpeg",
  },
];

export const team = teamMembers;

export const faqs = [
  {
    q: "Dans quels domaines d'ingénierie SERMA BTP intervient-elle ?",
    a: "SERMA BTP intervient sur les 8 domaines de la Galerie SERMA : Modélisation 3D / BIM, Pylônes (15 m à 75 m), Stations-service & dépôts ICPE, Charpente métallique grande portée (> 42 m), Bâtiment & immeubles IGH (R+4 à R+11), Maîtrise d'œuvre MOE / AMO / OPC, Ouvrages hydrauliques (châteaux d'eau, bassins, dalots) et Lots techniques (CFO/CFA, CVC, plomberie, SSI).",
    question: "Dans quels domaines d'ingénierie SERMA BTP intervient-elle ?",
    answer:
      "SERMA BTP intervient sur les 8 domaines de la Galerie SERMA : Modélisation 3D / BIM, Pylônes (15 m à 75 m), Stations-service & dépôts ICPE, Charpente métallique grande portée (> 42 m), Bâtiment & immeubles IGH (R+4 à R+11), Maîtrise d'œuvre MOE / AMO / OPC, Ouvrages hydrauliques (châteaux d'eau, bassins, dalots) et Lots techniques (CFO/CFA, CVC, plomberie, SSI).",
  },
  {
    q: "Comment sont structurés vos domaines d'utilisation en Béton armé (BA) et Charpente métallique (CM) ?",
    a: "Pour le Béton et Béton armé (BA), nos études et réalisations couvrent 3 sous-catégories d'utilisation : Résidentiel (villas, résidences, piscines BA), Commercial & Tertiaire (IGH R+11, marchés, lycées ERP) et Industriel (usines, dallages 13T, châteaux d'eau, ponts). Pour la Charpente métallique (CM), nous catégorisons chaque ouvrage selon le métal concerné : Acier laminé à chaud (S235JR/S275JR/S355JR), Acier galvanisé à chaud (ISO 1461) et Profilés formés à froid (PRS, Z/C) / Inox 304L-316L.",
    question: "Comment sont structurés vos domaines d'utilisation en Béton armé (BA) et Charpente métallique (CM) ?",
    answer:
      "Pour le Béton et Béton armé (BA), nos études et réalisations couvrent 3 sous-catégories d'utilisation : Résidentiel (villas, résidences, piscines BA), Commercial & Tertiaire (IGH R+11, marchés, lycées ERP) et Industriel (usines, dallages 13T, châteaux d'eau, ponts). Pour la Charpente métallique (CM), nous catégorisons chaque ouvrage selon le métal concerné : Acier laminé à chaud (S235JR/S275JR/S355JR), Acier galvanisé à chaud (ISO 1461) et Profilés formés à froid (PRS, Z/C) / Inox 304L-316L.",
  },
  {
    q: "Quels types de prestations propose votre bureau d'études ?",
    a: "Nous assurons 4 types de prestations : 1) Études de conception et d'exécution (APS, APD, PRO, EXE, DAO / DCE, BPU / DQE) ; 2) Modélisation 3D / BIM et simulation aux éléments finis (RSA, Tekla, Revit) ; 3) Diagnostic pathologique et auscultation non destructive NDT (Ferroscan, Pundit Lab, scléromètre MPa) ; 4) Maîtrise d'œuvre MOE / AMO, pilotage OPC et supervision HSE jusqu'au DOE.",
    question: "Quels types de prestations propose votre bureau d'études ?",
    answer:
      "Nous assurons 4 types de prestations : 1) Études de conception et d'exécution (APS, APD, PRO, EXE, DAO / DCE, BPU / DQE) ; 2) Modélisation 3D / BIM et simulation aux éléments finis (RSA, Tekla, Revit) ; 3) Diagnostic pathologique et auscultation non destructive NDT (Ferroscan, Pundit Lab, scléromètre MPa) ; 4) Maîtrise d'œuvre MOE / AMO, pilotage OPC et supervision HSE jusqu'au DOE.",
  },
  {
    q: "Quelle est la synergie entre SERMA BTP et les autres entités de l'écosystème Magatte NIANG ?",
    a: "SB-S LABO (agréé LNR-BTP C2 & A3) fournit les paramètres géotechniques et essais matériaux, SERMA BTP réalise sur cette base la modélisation 3D / BIM et les plans EXE, puis SB-S GROUP assure l'exécution des travaux avec l'appui de SB-S LOGISTIK (engins & grues), SB-S INDUSTRIES (BPE, briques, pavés) et P2M / PGT (carrelage, sanitaire & sourcing international).",
    question: "Quelle est la synergie entre SERMA BTP et les autres entités de l'écosystème Magatte NIANG ?",
    answer:
      "SB-S LABO (agréé LNR-BTP C2 & A3) fournit les paramètres géotechniques et essais matériaux, SERMA BTP réalise sur cette base la modélisation 3D / BIM et les plans EXE, puis SB-S GROUP assure l'exécution des travaux avec l'appui de SB-S LOGISTIK (engins & grues), SB-S INDUSTRIES (BPE, briques, pavés) et P2M / PGT (carrelage, sanitaire & sourcing international).",
  },
];
