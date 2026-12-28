export const SITE_URL = 'https://www.sermabtp.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/img/hero-bim-hd.jpg`;

export const ORGANIZATION_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'SERMA BTP SARL',
  alternateName: ['SERMA BTP Sénégal', 'Bureau d’Études Techniques SERMA BTP'],
  url: SITE_URL,
  logo: `${SITE_URL}/img/LOGO.png`,
  image: DEFAULT_OG_IMAGE,
  description:
    'Bureau d’études techniques BTP, génie civil, modélisation 3D/BIM, calcul de structures béton armé IGH, charpente métallique grande portée, ouvrages d’art, pylônes télécoms et maîtrise d’œuvre (MOE/AMO) au Sénégal, en Afrique de l’Ouest et à l’international.',
  foundingDate: '2012',
  telephone: '+221788321279',
  email: 'serma@sermabtp.com',
  priceRange: '$$$',
  founder: {
    '@type': 'Person',
    name: 'Magatte NIANG',
    jobTitle: 'Directeur Général & Ingénieur Génie Civil',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'HLM Hann Mariste, Lot Z/22 (Villa N° 101)',
    addressLocality: 'Dakar',
    addressRegion: 'Dakar',
    addressCountry: 'SN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 14.7456,
    longitude: -17.4314,
  },
  areaServed: [
    { '@type': 'Country', name: 'Sénégal' },
    { '@type': 'Country', name: 'Côte d’Ivoire' },
    { '@type': 'Country', name: 'Mali' },
    { '@type': 'Country', name: 'Guinée' },
    { '@type': 'Country', name: 'Mauritanie' },
    { '@type': 'Country', name: 'Burkina Faso' },
    { '@type': 'Country', name: 'Bénin' },
    { '@type': 'Country', name: 'Togo' },
    { '@type': 'Continent', name: 'Afrique' },
  ],
  sameAs: [
    'https://www.magatteniang-expert.sn',
    'https://www.sbs-group.sn',
  ],
  knowsAbout: [
    'Modélisation 3D BIM',
    'Calcul de structures Eurocodes et BAEL',
    'Charpente métallique industrielle',
    'Béton armé et Immeubles de Grande Hauteur (IGH)',
    'Ouvrages d’art et ponts',
    'Pylônes télécoms 15m à 75m',
    'Stations-service et installations ICPE',
    'Ouvrages hydrauliques et châteaux d’eau',
    'Maîtrise d’œuvre BTP (MOE / AMO)',
  ],
};

export const FAQ_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Quels services propose le bureau d’études techniques SERMA BTP au Sénégal et en Afrique ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'SERMA BTP réalise des études techniques complètes en génie civil : modélisation 3D/BIM, notes de calcul structures aux normes Eurocodes et BAEL, charpente métallique grande portée (> 42 m), bâtiments IGH, pylônes télécoms (15 à 75 m), stations-service ICPE, ouvrages hydrauliques et maîtrise d’œuvre (MOE/AMO).',
      },
    },
    {
      '@type': 'Question',
      name: 'SERMA BTP intervient-il en dehors du Sénégal ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Oui. Basé à Dakar depuis 2012, SERMA BTP accompagne des maîtres d’ouvrage publics, industriels et privés au Sénégal, en Côte d’Ivoire, au Mali, en Guinée, en Mauritanie, dans tout l’espace UEMOA/CEDEAO et sur des projets internationaux grâce aux workflows BIM collaboratifs.',
      },
    },
    {
      '@type': 'Question',
      name: 'Comment obtenir un devis d’études techniques BTP ou charpente métallique avec SERMA BTP ?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Vous pouvez utiliser notre simulateur en ligne sur https://www.sermabtp.com/devis ou contacter directement notre direction technique à Dakar au +221 78 832 12 79 / serma@sermabtp.com.',
      },
    },
  ],
};

export const ROUTE_SEO = {
  '/': {
    title: 'SERMA BTP · Bureau d’Études Techniques, BIM 3D & Charpente Métallique | Sénégal & Afrique',
    description:
      'SERMA BTP (Dakar, depuis 2012) : ingénierie BTP, modélisation 3D/BIM, calculs Eurocodes/BAEL, charpente métallique > 42 m, bâtiments IGH, pylônes télécoms, stations-service ICPE et maîtrise d’œuvre au Sénégal, en Afrique de l’Ouest et à l’international.',
    keywords:
      'SERMA BTP, bureau d’études techniques Sénégal, ingénierie BTP Dakar, bureau études génie civil Afrique, modélisation BIM 3D Sénégal, charpente métallique Dakar, calcul structure Eurocodes BAEL, maîtrise d’œuvre MOE AMO Sénégal, Magatte Niang',
    breadcrumb: 'Accueil',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/a-propos': {
    title: 'À propos de SERMA BTP · 14 ans d’Ingénierie Génie Civil & BIM au Sénégal et en Afrique',
    description:
      'Découvrez l’histoire, la vision et l’écosystème de SERMA BTP SARL (RC SN DKR-2012-B-2619), dirigé par Magatte NIANG : expertise structurale, moyens logiciels BIM de pointe et synergies industrielles en Afrique de l’Ouest.',
    keywords:
      'à propos SERMA BTP, Magatte Niang ingénieur génie civil, bureau études Dakar Hann Mariste, ingénierie structure Afrique de l’Ouest, cabinet génie civil Sénégal',
    breadcrumb: 'À propos',
    ogImage: `${SITE_URL}/img/serma-supervision-chantier.jpg`,
  },
  '/services': {
    title: 'Nos Services d’Ingénierie BTP · BIM 3D, Charpente Métallique, Béton Armé & MOE | SERMA BTP',
    description:
      'Études de structures béton armé & métal, modélisation 3D/BIM, pylônes télécoms 15–75 m, stations-service ICPE, ouvrages hydrauliques, lots techniques CFO/CFA/CVC et maîtrise d’œuvre en Afrique.',
    keywords:
      'services bureau études BTP Sénégal, calcul béton armé Eurocodes, études charpente métallique Afrique, études pylônes télécoms Sénégal, ingénierie stations-service ICPE, maîtrise d’œuvre Dakar',
    breadcrumb: 'Services',
    ogImage: `${SITE_URL}/img/hero-bim-hd.jpg`,
  },
  '/realisations': {
    title: 'Réalisations BTP & Projets BIM 3D · Immeubles, Usines, Ouvrages d’Art | SERMA BTP',
    description:
      'Explorez nos 120+ projets réalisés au Sénégal et en Afrique de l’Ouest : immeubles R+11, usines industrielles, hangars métalliques grande portée, ouvrages hydrauliques et réhabilitations.',
    keywords:
      'réalisations SERMA BTP, projets BIM 3D Sénégal, construction hangar industriel Dakar, immeuble grande hauteur Dakar, ouvrages génie civil UEMOA',
    breadcrumb: 'Réalisations',
    ogImage: `${SITE_URL}/img/hero-realisations.jpg`,
  },
  '/equipe': {
    title: 'Notre Équipe d’Ingénieurs & Projeteurs BIM · SERMA BTP Dakar',
    description:
      'Rencontrez les ingénieurs génie civil, spécialistes charpente métallique, projeteurs BIM 3D et responsables techniques de SERMA BTP au service de vos projets en Afrique et à l’international.',
    keywords:
      'équipe ingénieurs génie civil Sénégal, projeteurs BIM Dakar, organigramme SERMA BTP, experts structures Eurocodes Afrique',
    breadcrumb: 'Équipe',
    ogImage: `${SITE_URL}/img/serma-supervision-chantier.jpg`,
  },
  '/devis': {
    title: 'Simulateur & Demande de Devis Études BTP / BIM / Charpente | SERMA BTP',
    description:
      'Estimez gratuitement votre projet d’études techniques, modélisation 3D/BIM, calcul de structure béton armé ou charpente métallique au Sénégal et en Afrique de l’Ouest.',
    keywords:
      'devis bureau études BTP Dakar, prix étude structure béton armé Sénégal, devis charpente métallique Afrique, simulateur ingénierie BTP',
    breadcrumb: 'Devis',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/contact': {
    title: 'Contacter SERMA BTP · Bureau d’Études Techniques à Dakar, Sénégal',
    description:
      'Contactez SERMA BTP à HLM Hann Mariste, Dakar (Sénégal) : +221 78 832 12 79, serma@sermabtp.com. Réponse rapide pour vos appels d’offres, DAO et études techniques en Afrique.',
    keywords:
      'contact SERMA BTP Dakar, téléphone bureau études génie civil Sénégal, adresse SERMA BTP Hann Mariste, appel d’offres BTP Sénégal',
    breadcrumb: 'Contact',
    ogImage: DEFAULT_OG_IMAGE,
  },
  '/admin': {
    title: 'Espace Administration RAF · SERMA BTP',
    description: 'Console de gestion interne RAF SERMA BTP.',
    keywords: '',
    breadcrumb: 'Administration',
    noindex: true,
    ogImage: DEFAULT_OG_IMAGE,
  },
};
