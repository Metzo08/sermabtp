/**
 * Cerveau conversationnel intelligent de l'Assistant technique SERMA BTP
 * - Maîtrise temporelle totale (heure GMT Dakar, ouverture des bureaux)
 * - Connaissance exhaustive des 8 domaines de la Galerie SERMA, des 32 marchés officiels et des 23 moyens techniques
 * - Abréviations uniformisées en MAJUSCULES
 */

export function getTemporalContext() {
  const now = new Date();

  const dakarFormatter = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Africa/Dakar',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = dakarFormatter.formatToParts(now);
  const partMap = {};
  parts.forEach((p) => {
    partMap[p.type] = p.value;
  });

  const hour = parseInt(partMap.hour, 10);
  const minute = partMap.minute;
  const dayName = partMap.weekday
    ? partMap.weekday.charAt(0).toUpperCase() + partMap.weekday.slice(1)
    : "Aujourd'hui";
  const fullDate = `${dayName} ${partMap.day} ${partMap.month} ${partMap.year}`;
  const timeString = `${hour}h${minute}`;

  let timeOfDay = 'journée';
  let greeting = 'Bonjour';

  if (hour >= 5 && hour < 12) {
    timeOfDay = 'matin';
    greeting = 'Bonjour et bienvenue';
  } else if (hour >= 12 && hour < 18) {
    timeOfDay = 'après-midi';
    greeting = 'Bon après-midi';
  } else {
    timeOfDay = 'soirée';
    greeting = 'Bonsoir';
  }

  const dayIndex = now.getDay();
  let isOpenNow = false;
  let statusText = '';

  if (dayIndex >= 1 && dayIndex <= 5) {
    if (hour >= 8 && hour < 18) {
      isOpenNow = true;
      statusText = 'Nos bureaux de HLM Hann Mariste (Lot Z/22) sont ouverts jusqu’à 18h00.';
    } else {
      statusText = 'Nos bureaux sont fermés actuellement (ouverture du lundi au vendredi de 08h00 à 18h00). Permanence chantiers 24/7.';
    }
  } else if (dayIndex === 6) {
    if (hour >= 9 && hour < 13) {
      isOpenNow = true;
      statusText = 'Nos bureaux assurent la permanence du samedi matin jusqu’à 13h00.';
    } else {
      statusText = 'Nos bureaux sont fermés pour le week-end (réouverture lundi dès 08h00).';
    }
  } else {
    statusText = 'Nos bureaux administratifs sont fermés ce dimanche (réouverture lundi à 08h00).';
  }

  return {
    hour,
    minute,
    dayName,
    fullDate,
    timeString,
    timeOfDay,
    greeting,
    isOpenNow,
    statusText,
  };
}

export function generateIntelligentAnswer(userText) {
  const temporal = getTemporalContext();
  const q = userText.toLowerCase().trim();

  if (q.match(/^(bonjour|salut|hello|hi|bonsoir|salam|nanga def|na nga def)/i)) {
    return {
      text: `${temporal.greeting} ! Nous sommes le ${temporal.fullDate} (${temporal.timeString} à Dakar).\n\nJe suis l'assistant technique de SERMA BTP (RC : SN DKR-2012-B-2619, HLM Hann Mariste, Lot Z/22). ${temporal.statusText}\n\nComment puis-je vous orienter sur nos études BIM 3D, le béton armé (BA), la charpente métallique (CM) ou nos réalisations ?`,
      actionLinks: [
        { label: 'Nos services & prestations', path: '/services' },
        { label: 'Explorer nos réalisations', path: '/realisations' },
        { label: 'Estimer un devis', path: '/devis' },
      ],
    };
  }

  if (q.includes('heure') || q.includes('ouvert') || q.includes('horaire') || q.includes('date')) {
    return {
      text: `À Dakar, nous sommes le ${temporal.fullDate} et il est ${temporal.timeString}.\n\nHoraires officiels SERMA BTP (HLM Hann Mariste, Lot Z/22) :\n• Lundi · Vendredi : 08h00 – 18h00\n• Samedi : 09h00 – 13h00\n\n${temporal.statusText}`,
      actionLinks: [{ label: 'Prendre un RDV technique', path: '/contact' }],
    };
  }

  if (q.includes('devis') || q.includes('prix') || q.includes('coût') || q.includes('cout') || q.includes('budget')) {
    return {
      text: `Notre simulateur en ligne estime instantanément votre projet selon sa nature :\n• Bâtiment BA (Résidentiel, Commercial ERP/IGH, Industriel)\n• Charpente métallique CM (Acier S235/S355, Acier galvanisé ISO 1461, PRS & Inox)\n• Études techniques APS / APD / PRO / EXE & DAO / DCE\n• VRD, ouvrages hydrauliques & réhabilitation structurelle.`,
      actionLinks: [
        { label: 'Ouvrir le simulateur de devis', path: '/devis' },
        { label: 'Demander une offre sur mesure', path: '/contact' },
      ],
    };
  }

  if (q.includes('béton') || q.includes('beton') || q.includes('bael') || q.includes('résidentiel') || q.includes('commercial') || q.includes('industriel')) {
    return {
      text: `Chez SERMA BTP, nos études et réalisations en Béton & Béton armé (BA · Eurocode 2 & BAEL 91) s'articulent autour de 3 domaines d'utilisation :\n1. Résidentiel : villas contemporaines R+1/R+2, résidences haut standing et piscines BA banchées.\n2. Commercial & Tertiaire : immeubles IGH R+5 à R+11 (radier 90 cm, tenue au feu 4h/2h), marchés couverts et ERP scolaires ADM/ONFP.\n3. Industriel & Génie Civil : usines COPEOL/OLEOSEN, dallages sous essieux 13T (DTU 13.3), châteaux d'eau (Fascicule 74), ponts et dalots AGÉROUTE.`,
      actionLinks: [
        { label: 'Voir les domaines Béton Armé', path: '/services#beton-arme' },
        { label: 'Voir les réalisations BA', path: '/realisations' },
      ],
    };
  }

  if (q.includes('charpente') || q.includes('métal') || q.includes('metal') || q.includes('acier') || q.includes('pylône') || q.includes('station')) {
    return {
      text: `Nos ouvrages de Charpente métallique & chaudronnerie (CM · Eurocode 3 & CM66) sont catégorisés selon le métal concerné :\n• Acier laminé à chaud (S235JR / S275JR / S355JR) : portiques > 42 m, hangars AGL, AIBD, marchés 6 000 m².\n• Acier galvanisé à chaud (ISO 1461 / C4) : pylônes télécoms 15 m à 75 m (SONATEL, FREE / SECCO, ALGUA) et zones côtières.\n• Profilés formés à froid (PRS, Z/C) & Acier inoxydable (Inox 304L/316L) : 25+ stations-service (SHELL, OLA, ORYX), chéneaux inox et cuves hydrocarbures jusqu'à 5 000 m³.`,
      actionLinks: [
        { label: 'Voir les catégories Acier & CM', path: '/services#charpente-metallique' },
        { label: 'Consulter les réalisations CM', path: '/realisations' },
      ],
    };
  }

  if (q.includes('contact') || q.includes('rdv') || q.includes('rendez-vous') || q.includes('adresse') || q.includes('téléphone')) {
    return {
      text: `Coordonnées officielles SERMA BTP :\n• Siège : HLM Hann Mariste, Lot Z/22 (Villa N° 101), Dakar\n• Tél. / WhatsApp : +221 78 832 12 79 / +221 77 575 21 36 / +221 33 832 13 33 / +221 76 312 04 85\n• Emails : serma@sermabtp.com • sermabtp@gmail.com`,
      actionLinks: [{ label: 'Planifier un RDV', path: '/contact' }],
    };
  }

  return {
    text: `${temporal.greeting} !\n\nSERMA BTP (fondée en 2012, RC : SN DKR-2012-B-2619) intervient sur les 8 domaines de la Galerie SERMA : Modélisation 3D/BIM, Pylônes, Stations-service, Charpente métallique, Bâtiment & IGH, Maîtrise d'œuvre AMO/OPC, Ouvrages hydrauliques et Lots techniques.\n\nQue souhaitez-vous consulter ?`,
    actionLinks: [
      { label: 'Les 8 domaines SERMA', path: '/#galerie-serma' },
      { label: 'Services & prestations', path: '/services' },
      { label: 'Réalisations classées', path: '/realisations' },
      { label: 'Prendre RDV', path: '/contact' },
    ],
  };
}
