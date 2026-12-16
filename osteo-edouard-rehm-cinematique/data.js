/* Gabarit ostéopathe : remplacer ce fichier par les infos du client, les 3 styles le lisent. */
window.SITE = {
  niche: "osteo",
  name: "Ostéopathie Chartrons",
  short: "Chartrons",
  trade: "Cabinet d'ostéopathie",
  tagline: "Retrouvez un corps libre de ses tensions",
  intro: "Cabinet d'ostéopathie à Bordeaux Chartrons. Consultations pour adultes, femmes enceintes, nourrissons et sportifs. Rendez-vous en ligne, souvent sous 48 h.",
  about: "Une approche douce et globale, à l'écoute de votre corps et de votre histoire.",
  aboutText: "Depuis 2012, nos deux ostéopathes diplômés reçoivent leurs patients dans un cabinet calme et lumineux. Chaque séance commence par un échange pour comprendre l'origine de la gêne avant tout traitement.",
  quote: "Prendre le temps de comprendre avant de traiter.",
  bookShort: "Rendez-vous",
  bookVerb: "Prendre rendez-vous",
  images: {hero:"img/o-hero.jpg", wide:"img/o-calm.jpg", portrait:"img/o-portrait.jpg", alt:"img/o-room.jpg", detail:"img/o-hands.jpg"},
  servicesTitle: "Pour qui, et pour quoi consulter",
  servicesTitle2: "Les consultations au cabinet",
  priceNote: "Séances remboursées en partie par la plupart des mutuelles, facture remise à chaque consultation.",
  priceNote2: "Tarifs par séance, facture pour votre mutuelle remise sur place.",
  stepNames: ["Motif de consultation","Date","Vos coordonnées"],
  logoIcon: "spine",
  trustIcons: ["check","heart","shield","leaf"],
  tagsLabel: "Motifs fréquents",
  zoneLabel: "Accès",
  founded: 2012,
  city: "Bordeaux",
  address: "24 rue Notre-Dame, 33000 Bordeaux",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=rue+Notre-Dame+33000+Bordeaux",
  phone: "05 36 49 21 08",
  phoneHref: "tel:+33536492108",
  email: "contact@osteo-chartrons.fr",
  cta: "Prendre rendez-vous",
  doctolib: "https://www.doctolib.fr/",
  hours: [["Lundi","9h – 19h30"],["Mardi","9h – 19h30"],["Mercredi","9h – 13h"],["Jeudi","9h – 19h30"],["Vendredi","9h – 18h"],["Samedi","9h – 12h30"],["Dimanche","Fermé"]],
  stats: [["12","ans de pratique"],["4,9","note Google moyenne"],["45 min","par séance"],["48 h","délai moyen pour un rendez-vous"]],
  services: [
    {id:"adulte", t:"Adultes", d:"Mal de dos, cervicales, lumbago, tensions liées au stress ou à la posture de travail.", p:"60 €", img:"img/o-hands.jpg", icon:"spine"},
    {id:"bebe", t:"Nourrissons et enfants", d:"Suivi après la naissance, troubles du sommeil ou de la digestion, plagiocéphalie.", p:"55 €", img:"img/o-baby.jpg", icon:"baby"},
    {id:"grossesse", t:"Femmes enceintes", d:"Douleurs du bassin et du dos pendant la grossesse, préparation et suivi post-partum.", p:"60 €", img:"img/o-room.jpg", icon:"heart"},
    {id:"sport", t:"Sportifs", d:"Préparation, récupération et accompagnement après une blessure, en lien avec votre coach.", p:"60 €", img:"img/o-sport.jpg", icon:"run"},
    {id:"travail", t:"Douleurs posturales", d:"Télétravail, port de charges, gestes répétés : on soulage et on vous donne des conseils simples.", p:"60 €", img:"img/o-desk.jpg", icon:"desk"},
    {id:"stress", t:"Stress et fatigue", d:"Mâchoire serrée, maux de tête de tension, sommeil agité : une séance pour relâcher.", p:"60 €", img:"img/o-calm.jpg", icon:"leaf"}
  ],
  steps: [
    ["Vous réservez","En ligne en 30 secondes ou par téléphone, créneaux en soirée et le samedi."],
    ["On échange","Questions sur vos antécédents et l'origine de la gêne, en toute confidentialité."],
    ["La séance","Tests puis techniques manuelles douces adaptées à votre âge et à votre état."],
    ["Les conseils","Exercices simples et recommandations pour prolonger les effets chez vous."]
  ],
  reasons: [
    ["Rendez-vous sous 48 h","Créneaux en soirée et le samedi matin."],
    ["Approche douce","Techniques adaptées à chacun, du nourrisson au senior."],
    ["Pris en charge par les mutuelles","Facture remise à chaque séance."],
    ["Cabinet accessible","Rez-de-chaussée, tram B à 2 minutes."]
  ],
  tags: ["Mal de dos","Cervicales","Sciatique","Migraines de tension","Grossesse","Nourrissons","Sportifs","Stress"],
  rating: "4,9",
  reviewCount: 214,
  reviews: [
    {n:"Émilie R.", d:"il y a 3 semaines", t:"Très à l'écoute, explications claires. Mes douleurs de dos liées au télétravail ont nettement diminué après deux séances."},
    {n:"Thomas D.", d:"il y a 1 mois", t:"Consultation pour notre bébé de 2 mois, une grande douceur. Rendez-vous obtenu dès le lendemain."},
    {n:"Nadia K.", d:"il y a 2 mois", t:"Cabinet calme, ponctualité parfaite et de bons conseils d'exercices à refaire à la maison."}
  ],
  zone: "Tram B arrêt Chartrons, parking Cours du Médoc",
  formTitle: "Réservez votre consultation",
  formNote: "Confirmation immédiate par SMS. Sur le site final, ce bloc peut aussi ouvrir Doctolib.",
  form: [
    {id:"motif", l:"Motif", type:"services"},
    {id:"patient", l:"Première consultation ?", type:"select", o:["Oui, première fois","Non, je suis déjà venu(e)"]},
    {id:"date", l:"Date souhaitée", type:"date"},
    {id:"creneau", l:"Créneau", type:"select", o:["Matin","Midi","Après-midi","Soir (après 18h)"]},
    {id:"nom", l:"Nom", ph:"Votre nom"},
    {id:"tel", l:"Téléphone", type:"tel", ph:"06 00 00 00 00"},
    {id:"msg", l:"Précisions", type:"textarea", ph:"Douleur lombaire depuis deux semaines…", full:true}
  ],
  sampleNote: "Maquette : praticien, coordonnées et avis fictifs."
};

Object.assign(window.SITE, {
 "city": "Saint-Pons-la-Calm",
 "address": "7 impasse du Frigoulas, 30330 Saint-Pons-la-Calm",
 "phone": "06 61 12 30 85",
 "email": "nascostobtc@pm.me",
 "zone": "Saint-Pons-la-Calm, Connaux, Bagnols-sur-Cèze, Gard rhodanien",
 "doctolib": "https://www.doctolib.fr/osteopathe/connaux/edouard-rehm",
 "hours": [
  [
   "Lundi",
   "Fermé"
  ],
  [
   "Mardi",
   "9h – 18h"
  ],
  [
   "Mercredi",
   "9h – 19h"
  ],
  [
   "Jeudi",
   "9h – 18h"
  ],
  [
   "Vendredi",
   "9h – 18h"
  ],
  [
   "Samedi",
   "Fermé"
  ],
  [
   "Dimanche",
   "Fermé"
  ]
 ],
 "formNote": "Vous pouvez aussi réserver directement sur Doctolib.",
 "rating": "5,0",
 "reviewCount": 13,
 "reviews": [
  {
   "n": "Charlotte M.",
   "d": "il y a un mois",
   "t": "Ça faisait des semaines que j'avais mal au dos : au bout d'une seule séance, plus de douleur, j'ai enfin pu bien dormir. Super efficace et très sympa."
  },
  {
   "n": "Deborah A.",
   "d": "il y a un an",
   "t": "Je suis allée le voir pour une douleur intercostale qui durait depuis quatre mois. En deux séances, ma douleur a complètement disparu. Merci pour votre professionnalisme et vos conseils."
  },
  {
   "n": "Katy B.",
   "d": "il y a 2 ans",
   "t": "Excellent ostéopathe ! Il prend le temps, il est très efficace et explique tout ce qu'il fait et pourquoi. Je reviendrai, et ma fille aussi !"
  }
 ],
 "reasons": [
  [
   "Ostéopathe D.O.",
   "Diplômé en ostéopathie."
  ],
  [
   "Des explications",
   "Chaque geste est expliqué."
  ],
  [
   "Résultats rapides",
   "Souvent soulagé en une à deux séances."
  ],
  [
   "Doctolib",
   "Rendez-vous en ligne 24 h / 24."
  ]
 ],
 "about": "Comprendre l'origine de la douleur, et vous expliquer chaque geste.",
 "aboutText": "Edouard Rehm prend le temps d'échanger avant de traiter et explique ce qu'il fait et pourquoi. Ses patients le décrivent comme efficace dès les premières séances, et reviennent souvent en famille.",
 "quote": "Prendre le temps, expliquer, soulager.",
 "services": [
  {
   "id": "adulte",
   "t": "Adultes",
   "d": "Mal de dos, cervicales, lumbago, tensions liées au stress ou à la posture.",
   "p": "Tarif à préciser",
   "img": "img/o-hands.jpg",
   "icon": "spine"
  },
  {
   "id": "aigu",
   "t": "Douleurs aiguës",
   "d": "Blocage, faux mouvement, douleur intercostale : souvent soulagé en une à deux séances.",
   "p": "Tarif à préciser",
   "img": "img/o-room.jpg",
   "icon": "heart"
  },
  {
   "id": "sport",
   "t": "Sportifs",
   "d": "Préparation, récupération et accompagnement après une blessure.",
   "p": "Tarif à préciser",
   "img": "img/o-sport.jpg",
   "icon": "run"
  },
  {
   "id": "travail",
   "t": "Douleurs posturales",
   "d": "Télétravail, port de charges, gestes répétés : on soulage et on vous conseille.",
   "p": "Tarif à préciser",
   "img": "img/o-desk.jpg",
   "icon": "desk"
  }
 ],
 "priceNote": "Séances remboursées en partie par la plupart des mutuelles. Vos tarifs réels s'affichent ici.",
 "priceNote2": "Facture remise à chaque séance pour votre mutuelle.",
 "tags": [
  "Mal de dos",
  "Cervicales",
  "Douleurs intercostales",
  "Sciatique",
  "Stress",
  "Sportifs"
 ],
 "stats": [
  [
   "5,0",
   "note Google"
  ],
  [
   "13",
   "avis patients"
  ],
  [
   "19h",
   "le mercredi"
  ],
  [
   "Doctolib",
   "réservation en ligne"
  ]
 ],
 "short": "Rehm",
 "trade": "Ostéopathe D.O.",
 "tagline": "Soulager durablement, en prenant le temps d'expliquer",
 "intro": "Ostéopathe D.O. à Saint-Pons-la-Calm, à côté de Connaux et de Bagnols-sur-Cèze. Mal de dos, douleurs intercostales, tensions : des séances efficaces et des explications claires. Rendez-vous sur Doctolib.",
 "name": "Edouard Rehm",
 "urgent": "",
 "phoneHref": "tel:+33661123085",
 "mapsUrl": "https://www.google.com/maps/search/?api=1&query=7+impasse+du+Frigoulas%2C+30330+Saint-Pons-la-Calm",
 "sampleNote": "Maquette proposée à Edouard Rehm : textes et tarifs à valider ensemble. Avis issus de Google."
});
