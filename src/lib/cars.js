/**
 * Convention photos 360° — valable pour TOUTES les voitures.
 * Déposer les fichiers dans /public/360/<slug>/ :
 *   exterieur.jpg  et  interieur.jpg   (JPG équirectangulaire 2:1, ex. 7680×3840)
 * puis, dans la voiture :  media: { ..., views360: photos360('<slug>') }
 * Angle de départ de la vue (optionnel) : photos360('<slug>', ['interieur'], { interieur: { yaw: 127, pitch: -12, zoom: 5 } })
 */
export function photos360(slug, vues = ['exterieur', 'interieur'], departs = {}) {
  const LABELS = { exterieur: 'Extérieur', interieur: 'Intérieur' }
  return vues.map((v) => ({
    id: v,
    label: LABELS[v] ?? v,
    type: 'photo',
    panorama: `/360/${slug}/${v}.jpg`,
    depart: departs[v], // angle de départ : { yaw, pitch (degrés), zoom (0 à 100) }
  }))
}

/* Stock réel : ajouter ici les véhicules au fur et à mesure (voir photos360 ci-dessus).
   `enLigne: false` = fiche prête mais masquée du site (liste, Nouveautés, sitemap, page directe).
   Pour publier : supprimer la ligne `enLigne: false` du véhicule.
   `vendu: true` = badge « Vendu », `reserve: true` = badge « Réservé » (carte et fiche), la voiture reste visible. */
const toutesLesVoitures = [
  {
    id: 'citroen-ds3',
    slug: 'citroen-ds3',
    reserve: true, // affiche le badge « Réservé » (la fiche reste visible)
    dossierDrive: 'Citroën DS3', // sous-dossier Drive AUTIMMOB/voiture/ (utilisé par l'agent annonceur)
    ajoutee: '2026-12-09', // date de mise en ligne : sert à la page Nouveautés (30 jours)
    marque: 'Citroën',
    modele: 'DS3 155 Sport Chic',
    annee: 2012,
    prix: 4990,
    km: 130000,
    moteur: '1.6 THP essence',
    puissance: 155,
    boite: 'Manuelle',
    couleur: 'Blanc, toit noir',
    category: 'sportive',
    vendeur: 'autimmob',
    description:
      "Citroën DS3 155 ch en finition Sport Chic, blanche à toit noir, mise en circulation le 24 février 2012, 130 000 km, boîte manuelle.\nCitadine sportive au caractère affirmé : châssis sport rabaissé, double sortie d'échappement chromée, becquet arrière et jantes alliage 17 pouces. Historique complet. Pompe à injection remplacée à 84 000 km, kit de distribution remplacé à 97 000 km, support de filtre à huile remplacé à 103 000 km. Très bien équipée\u00a0: sièges sport en Alcantara, climatisation automatique bizone, système audio HiFi avec caisson de basses, Bluetooth, USB et prise Jack, régulateur et limiteur de vitesse, aide au stationnement arrière, allumage automatique des feux et essuie-glaces automatiques, rétroviseurs rabattables électriquement. Visite et essai sur rendez-vous à Saint-Martin-de-Crau.",
    points_forts: [
      'Historique complet',
      'Distribution remplacée à 97 000 km, pompe à injection remplacée à 84 000 km',
      'Moteur 155 ch, châssis sport rabaissé',
      'Jantes alliage 17 pouces, double sortie d\'échappement chromée, becquet arrière',
      'Sièges sport Alcantara, volant sport cuir, pédalier aluminium',
      'Climatisation automatique bizone, régulateur et limiteur de vitesse',
      'Système audio HiFi avec caisson de basses, Bluetooth, USB',
      '6 airbags, ESP, Isofix aux places arrière',
      'Essai possible sur rendez-vous à Saint-Martin-de-Crau',
    ],
    garanties: ['Garantie 12 mois offerte (valeur 290 €)', 'Historique complet'],
    media: {
      photos: [
        { url: '/cars/citroen-ds3/trois-quarts-avant.jpg', alt: 'Citroën DS3 Sport Chic, trois-quarts avant' },
        { url: '/cars/citroen-ds3/face.jpg', alt: 'Citroën DS3 Sport Chic, vue de face' },
        { url: '/cars/citroen-ds3/profil-gauche.jpg', alt: 'Citroën DS3 Sport Chic, profil gauche' },
        { url: '/cars/citroen-ds3/trois-quarts-arriere.jpg', alt: 'Citroën DS3 Sport Chic, trois-quarts arrière' },
        { url: '/cars/citroen-ds3/arriere.jpg', alt: 'Citroën DS3 Sport Chic, vue arrière' },
        { url: '/cars/citroen-ds3/profil-droit.jpg', alt: 'Citroën DS3 Sport Chic, profil droit' },
        { url: '/cars/citroen-ds3/habitacle.jpg', alt: 'Citroën DS3 Sport Chic, poste de conduite' },
        { url: '/cars/citroen-ds3/sieges-avant.jpg', alt: 'Citroën DS3 Sport Chic, sièges avant sport' },
        { url: '/cars/citroen-ds3/banquette.jpg', alt: 'Citroën DS3 Sport Chic, banquette arrière' },
        { url: '/cars/citroen-ds3/coffre.jpg', alt: 'Citroën DS3 Sport Chic, coffre' },
        { url: '/cars/citroen-ds3/moteur.jpg', alt: 'Citroën DS3 Sport Chic, compartiment moteur 1.6 THP' },
      ],
      views360: photos360('citroen-ds3', ['interieur'], { interieur: { yaw: 48, pitch: -12, zoom: 5 } }),
      videos: [],
    },
  },
  {
    id: 'opel-mokka',
    slug: 'opel-mokka',
    vendu: true, // affiche le badge « Vendu » (la fiche reste visible)
    dossierDrive: 'Opel Mokka', // sous-dossier Drive AUTIMMOB/voiture/ (utilisé par l'agent annonceur)
    ajoutee: '2026-12-09', // date de mise en ligne : sert à la page Nouveautés (30 jours)
    marque: 'Opel',
    modele: 'Mokka 1.4 Turbo 140 Cosmo',
    annee: 2014,
    prix: 6990,
    km: 102500,
    moteur: '1.4 Turbo essence',
    puissance: 140,
    boite: 'Manuelle',
    couleur: 'Noir',
    category: 'standard',
    vendeur: 'autimmob',
    description:
      "Opel Mokka 1.4 Turbo 140 ch en finition Cosmo, mise en circulation le 10 juin 2014, première main, 102 500 km, boîte manuelle 6 vitesses.\nSUV compact au look affirmé, vif et confortable, avec un moteur Ecotec à chaîne de distribution et le Start & Stop. Carnet d'entretien et factures disponibles, 4 pneus récents. Très bien équipé\u00a0: jantes alliage 18 pouces, climatisation automatique bizone, GPS avec caméra de recul, écran couleur 7 pouces IntelliLink avec Bluetooth, USB et prise Aux, radars avant et arrière, régulateur et limiteur de vitesse, contrôle de pression des pneus, 4 vitres électriques, rétroviseurs électriques et rabattables, allumage automatique des feux et essuie-glace automatiques. Visite et essai sur rendez-vous à Saint-Martin-de-Crau.",
    points_forts: [
      'Première main, 102 500 km',
      'Carnet d\'entretien et factures disponibles',
      '4 pneus récents',
      'Moteur 1.4 Turbo Ecotec 140 ch, distribution par chaîne',
      'Finition Cosmo : jantes alliage 18 pouces, sellerie mixte tissu et cuir synthétique',
      'GPS avec caméra de recul, radars avant et arrière',
      'Climatisation automatique bizone, régulateur et limiteur de vitesse',
      'Écran 7 pouces IntelliLink : Bluetooth, USB, prise Aux',
      'Essai possible sur rendez-vous à Saint-Martin-de-Crau',
    ],
    garanties: ['Garantie 12 mois offerte (moteur, boîte, ponts)', 'Carnet d\'entretien et factures'],
    media: {
      photos: [
        { url: '/cars/opel-mokka/trois-quarts-avant.jpg', alt: 'Opel Mokka, trois-quarts avant' },
        { url: '/cars/opel-mokka/profil-gauche.jpg', alt: 'Opel Mokka, profil gauche' },
        { url: '/cars/opel-mokka/trois-quarts-arriere.jpg', alt: 'Opel Mokka, trois-quarts arrière gauche' },
        { url: '/cars/opel-mokka/trois-quarts-arriere-droit.jpg', alt: 'Opel Mokka, trois-quarts arrière droit' },
        { url: '/cars/opel-mokka/arriere.jpg', alt: 'Opel Mokka, vue arrière' },
        { url: '/cars/opel-mokka/habitacle.jpg', alt: 'Opel Mokka, poste de conduite' },
        { url: '/cars/opel-mokka/habitacle-passager.jpg', alt: 'Opel Mokka, sièges avant et tableau de bord' },
        { url: '/cars/opel-mokka/banquette.jpg', alt: 'Opel Mokka, banquette arrière' },
        { url: '/cars/opel-mokka/coffre.jpg', alt: 'Opel Mokka, coffre' },
        { url: '/cars/opel-mokka/moteur.jpg', alt: 'Opel Mokka, compartiment moteur 1.4 Turbo Ecotec' },
      ],
      views360: photos360('opel-mokka', ['interieur'], { interieur: { yaw: 127, pitch: -12, zoom: 5 } }),
      videos: [],
    },
  },
  {
    id: 'citroen-c-elysee',
    slug: 'citroen-c-elysee',
    vendu: true, // affiche le badge « Vendu » (la fiche reste visible)
    dossierDrive: 'Citroën C-Elysée', // sous-dossier Drive AUTIMMOB/voiture/ (utilisé par l'agent annonceur)
    ajoutee: '2026-11-23', // date de mise en ligne : sert à la page Nouveautés (30 jours)
    marque: 'Citroën',
    modele: 'C-Elysée HDi 100',
    annee: 2018,
    prix: 4800,
    km: 171000,
    moteur: 'Diesel HDi',
    puissance: 100,
    boite: 'Manuelle',
    couleur: 'Blanc',
    category: 'standard',
    vendeur: 'autimmob',
    description:
      "Citroën C-Elysée HDi 100 ch de 2018, blanche, boîte manuelle, 171 000 km.\nBerline diesel confortable et économique, avec un grand coffre et une banquette rabattable pour les longs trajets comme pour le quotidien. Gros entretien effectué. Les 4 pneus et les disques avant sont neufs. Très bien équipée\u00a0: 4 vitres électriques, climatisation automatique, GPS et CarPlay, rétroviseurs électriques, radar de recul, régulateur et limiteur de vitesse, coffre avec assistance électrique, radio avec commandes au volant, ordinateur de bord. Visite et essai sur rendez-vous à Saint-Martin-de-Crau.",
    points_forts: [
      'Gros entretien effectué',
      '4 pneus neufs et disques avant neufs',
      'GPS et CarPlay, radio avec commandes au volant',
      'Climatisation automatique, régulateur et limiteur de vitesse',
      'Radar de recul, coffre avec assistance électrique',
      '4 vitres électriques, rétroviseurs électriques',
      'Berline diesel HDi 100 ch, boîte manuelle',
      'Essai possible sur rendez-vous à Saint-Martin-de-Crau',
    ],
    garanties: ['Garantie 12 mois offerte (moteur, boîte, ponts)', 'Contrôle sur 133 points'],
    media: {
      photos: [
        { url: '/cars/citroen-c-elysee/trois-quarts-avant.jpg', alt: 'Citroën C-Elysée, trois-quarts avant' },
        { url: '/cars/citroen-c-elysee/profil-gauche.jpg', alt: 'Citroën C-Elysée, profil gauche' },
        { url: '/cars/citroen-c-elysee/trois-quarts-arriere.jpg', alt: 'Citroën C-Elysée, trois-quarts arrière' },
        { url: '/cars/citroen-c-elysee/profil-droit.jpg', alt: 'Citroën C-Elysée, profil droit' },
        { url: '/cars/citroen-c-elysee/habitacle.jpg', alt: 'Citroën C-Elysée, poste de conduite' },
        { url: '/cars/citroen-c-elysee/banquette.jpg', alt: 'Citroën C-Elysée, banquette arrière' },
        { url: '/cars/citroen-c-elysee/coffre.jpg', alt: 'Citroën C-Elysée, coffre' },
        { url: '/cars/citroen-c-elysee/moteur.jpg', alt: 'Citroën C-Elysée, compartiment moteur HDi' },
      ],
      views360: [],
      videos: [],
    },
  },
  {
    id: 'opel-meriva',
    slug: 'opel-meriva',
    dossierDrive: 'Opel Meriva', // sous-dossier Drive AUTIMMOB/voiture/ (utilisé par l'agent annonceur)
    ajoutee: '2026-11-11', // date de mise en ligne : sert à la page Nouveautés (30 jours)
    marque: 'Opel',
    modele: 'Meriva 1.6 105 Cosmo',
    annee: 2008,
    prix: 3450,
    km: 113406,
    moteur: '1.6 essence',
    puissance: 105,
    boite: 'Manuelle',
    couleur: 'Gris argent',
    category: 'standard',
    vendeur: 'autimmob',
    description:
      "Opel Meriva 1.6 105 ch de 2008 en finition Cosmo, gris argent, boîte manuelle.\nMonospace compact et très pratique\u00a0: habitacle modulable, banquette arrière coulissante, grand volume pour la famille et les trajets du quotidien. Historique complet. Quatre freins à disques neufs. Très bien équipée\u00a0: climatisation automatique, grand écran avec radio intégrée et GPS, ordinateur de bord, commandes au volant, 4 vitres électriques, rétroviseurs électriques, jantes alu et vitres surteintées. Visite et essai sur rendez-vous à Saint-Martin-de-Crau.",
    points_forts: [
      'Historique complet',
      'Quatre freins à disques neufs',
      'Climatisation automatique, grand écran avec radio intégrée et GPS',
      'Ordinateur de bord, commandes au volant',
      '4 vitres électriques, rétroviseurs électriques',
      'Jantes alu, vitres surteintées',
      'Moteur essence 1.6 de 105 ch, boîte manuelle',
      'Essai possible sur rendez-vous à Saint-Martin-de-Crau',
    ],
    garanties: ['Garantie 12 mois offerte (moteur, boîte, ponts)', 'Contrôle sur 133 points'],
    media: {
      photos: [
        { url: '/cars/opel-meriva/face.jpg', alt: 'Opel Meriva, vue de face' },
        { url: '/cars/opel-meriva/trois-quarts-avant.jpg', alt: 'Opel Meriva, trois-quarts avant gauche' },
        { url: '/cars/opel-meriva/habitacle.jpg', alt: 'Opel Meriva, poste de conduite et sièges avant' },
        { url: '/cars/opel-meriva/banquette.jpg', alt: 'Opel Meriva, banquette arrière' },
        { url: '/cars/opel-meriva/coffre.jpg', alt: 'Opel Meriva, coffre' },
        { url: '/cars/opel-meriva/moteur.jpg', alt: 'Opel Meriva, compartiment moteur 1.6' },
      ],
      views360: [],
      videos: [],
    },
  },
  {
    id: 'porsche-cayenne-turbo',
    enLigne: false, // masquée pour l'instant
    ajoutee: '2026-11-08', // date de mise en ligne : sert à la page Nouveautés (30 jours)
    slug: 'porsche-cayenne-turbo',
    dossierDrive: 'Porsche Cayenne Turbo', // sous-dossier Drive AUTIMMOB/voiture/ (utilisé par l'agent annonceur)
    marque: 'Porsche',
    modele: 'Cayenne Turbo',
    annee: null, // à renseigner (carte grise, case B)
    prix: null, // à renseigner : affiche "Sur demande"
    km: null, // à relever au compteur
    moteur: 'V8 4.5 Turbo',
    puissance: null, // à confirmer (carte grise, case P.2)
    boite: 'Automatique',
    couleur: 'Gris',
    category: 'sportive',
    vendeur: 'autimmob',
    description:
      "Porsche Cayenne Turbo gris, V8 biturbo, présenté avec sa visite à 360° de l'habitacle. Un SUV sportif au caractère rare, avec l'échappement quadruple et les jantes 5 branches. Essai et visite sur rendez-vous à Saint-Martin-de-Crau.",
    points_forts: [
      'Moteur V8 biturbo, la version Turbo du Cayenne',
      'Visite à 360° de l\'habitacle',
      'Attelage monté',
      'Essai possible sur rendez-vous à Saint-Martin-de-Crau',
    ],
    garanties: ['Garantie 12 mois offerte (moteur, boîte, ponts)', 'Contrôle sur 133 points'],
    media: {
      photos: [
        { url: '/cars/porsche-cayenne-turbo/01-face.jpg', alt: 'Porsche Cayenne Turbo, vue de face' },
        { url: '/cars/porsche-cayenne-turbo/02-trois-quarts-avant.jpg', alt: 'Porsche Cayenne Turbo, trois-quarts avant' },
        { url: '/cars/porsche-cayenne-turbo/03-profil.jpg', alt: 'Porsche Cayenne Turbo, profil' },
        { url: '/cars/porsche-cayenne-turbo/04-trois-quarts-arriere.jpg', alt: 'Porsche Cayenne Turbo, trois-quarts arrière' },
        { url: '/cars/porsche-cayenne-turbo/05-moteur.jpg', alt: 'Porsche Cayenne Turbo, moteur V8' },
      ],
      views360: photos360('porsche-cayenne-turbo', ['interieur']),
      videos: [],
    },
  },
  {
    id: 'ford-fiesta-2014',
    ajoutee: '2026-11-11', // date de mise en ligne : sert à la page Nouveautés (30 jours)
    slug: 'ford-fiesta-2014',
    dossierDrive: 'Ford Fiesta', // sous-dossier Drive AUTIMMOB/voiture/ (utilisé par l'agent annonceur)
    marque: 'Ford',
    modele: 'Fiesta 1.25 82 Trend',
    annee: 2014,
    prix: 4950,
    km: 123762,
    moteur: '1.25 essence',
    puissance: 82,
    boite: 'Manuelle',
    couleur: 'Blanc',
    category: 'standard',
    vendeur: 'autimmob',
    description:
      "Ford Fiesta 1.25 82 ch en finition Trend, 5 portes, première mise en circulation en mars 2014, blanche, 123 762 km au compteur. Citadine simple, économique et facile à vivre, idéale pour la ville comme pour les trajets quotidiens. Courroie de distribution changée à 90 000 km. Équipée\u00a0: climatisation automatique, autoradio intégré avec Bluetooth, ordinateur de bord, rétroviseurs électriques et nouvelles jantes. Contactez-nous pour l'essayer à Saint-Martin-de-Crau.",
    points_forts: [
      'Citadine 5 portes, pratique au quotidien',
      'Courroie de distribution changée à 90 000 km',
      'Climatisation automatique, Bluetooth, ordinateur de bord',
      'Nouvelles jantes',
      'Moteur essence, entretien et assurance abordables',
      'Compartiment moteur propre, photos à l\'appui',
      'Essai possible sur rendez-vous à Saint-Martin-de-Crau',
    ],
    garanties: ['Garantie 12 mois offerte (moteur, boîte, ponts)', 'Contrôle sur 133 points'],
    media: {
      photos: [
        { url: '/cars/ford-fiesta-2014/face.jpg', alt: 'Ford Fiesta 2014, vue de face' },
        { url: '/cars/ford-fiesta-2014/trois-quarts-avant.jpg', alt: 'Ford Fiesta 2014, trois-quarts avant avec les nouvelles jantes' },
        { url: '/cars/ford-fiesta-2014/trois-quarts-arriere.jpg', alt: 'Ford Fiesta 2014, trois-quarts arrière' },
        { url: '/cars/ford-fiesta-2014/arriere-gauche.jpg', alt: 'Ford Fiesta 2014, arrière gauche' },
        { url: '/cars/ford-fiesta-2014/moteur.jpg', alt: 'Ford Fiesta 2014, compartiment moteur' },
      ],
      views360: photos360('ford-fiesta-2014', ['interieur']),
      videos: [],
    },
  },
]

export const cars = toutesLesVoitures.filter((c) => c.enLigne !== false)

export function getCar(slug) {
  return cars.find((c) => c.slug === slug) ?? null
}

export const stockCars = cars

/** Véhicules mis en ligne depuis moins de `jours` jours (champ `ajoutee: 'AAAA-MM-JJ'`), les plus récents d'abord. */
export function getNouveautes(jours = 30) {
  const limite = Date.now() - jours * 24 * 60 * 60 * 1000
  return cars
    .filter((c) => c.ajoutee && new Date(c.ajoutee).getTime() >= limite)
    .sort((a, b) => new Date(b.ajoutee) - new Date(a.ajoutee))
}

export function getCarsByCategory(category) {
  if (!category || category === 'tout') return stockCars
  return stockCars.filter((c) => c.category === category)
}

export const CATEGORIES = [
  { id: 'tout',        label: 'Tout'        },
  { id: 'immanquable', label: 'Immanquables' },
  { id: 'standard',   label: 'Standard'    },
  { id: 'sportive',   label: 'Sportives'   },
  { id: 'youngtimer', label: 'Youngtimers' },
  { id: 'utilitaire', label: 'Utilitaires' },
]

export const CATEGORY_META = {
  porsche:     { label: 'Porsche',     color: '#C0392B', bg: '#fef2f2' },
  immanquable: { label: 'Immanquable', color: '#C0392B', bg: '#fef2f2' },
  youngtimer:  { label: 'Youngtimer',  color: '#92400e', bg: '#fffbeb' },
  sportive:    { label: 'Sportive',    color: '#1e3a5f', bg: '#eff6ff' },
  standard:    { label: 'Standard',   color: '#374151', bg: '#f3f4f6' },
  utilitaire:  { label: 'Utilitaire',  color: '#374151', bg: '#f3f4f6' },
  accessible:  { label: 'Accessible',  color: '#14532d', bg: '#f0fdf4' },
}
