/* Gabarit kinésithérapeute : remplacer ce fichier par les infos du client, les 3 styles le lisent. */
window.SITE = {
  niche: "kine",
  name: "Cabinet Kiné Saint-Michel",
  short: "Saint-Michel",
  trade: "Masseurs-kinésithérapeutes",
  tagline: "Bougez mieux, plus longtemps, sans douleur",
  intro: "Quatre kinésithérapeutes à Toulouse pour la rééducation après blessure ou opération, le sport, le dos et le maintien de l'autonomie. Conventionnés secteur 1, tiers payant accepté.",
  about: "Une équipe, un plateau technique complet et un suivi personnalisé du premier au dernier rendez-vous.",
  aboutText: "Depuis 2006, le cabinet Saint-Michel accompagne les Toulousains après une entorse, une prothèse ou un mal de dos qui dure. Chaque patient garde le même kiné tout au long de sa rééducation.",
  quote: "Le même kiné, du bilan à la dernière séance.",
  bookShort: "Rendez-vous",
  bookVerb: "Prendre rendez-vous",
  images: {hero:"img/k-hero.jpg", wide:"img/k-gym.jpg", portrait:"img/k-portrait.jpg", alt:"img/k-senior.jpg", detail:"img/k-band.jpg"},
  servicesTitle: "Une rééducation adaptée à chaque besoin",
  servicesTitle2: "Nos spécialités",
  priceNote: "Séances sur prescription médicale, remboursées par l'Assurance maladie et votre mutuelle.",
  priceNote2: "Cabinet conventionné secteur 1, tiers payant, séances sur prescription.",
  stepNames: ["Votre besoin","Date","Vos coordonnées"],
  logoIcon: "walk",
  trustIcons: ["check","shield","heart","run"],
  tagsLabel: "Nous prenons en charge",
  zoneLabel: "Accès",
  founded: 2006,
  city: "Toulouse",
  address: "41 grande rue Saint-Michel, 31400 Toulouse",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=grande+rue+Saint-Michel+31400+Toulouse",
  phone: "05 36 49 63 17",
  phoneHref: "tel:+33536496317",
  email: "accueil@kine-saintmichel.fr",
  cta: "Prendre rendez-vous",
  doctolib: "https://www.doctolib.fr/",
  hours: [["Lundi","7h30 – 20h"],["Mardi","7h30 – 20h"],["Mercredi","7h30 – 20h"],["Jeudi","7h30 – 20h"],["Vendredi","7h30 – 19h"],["Samedi","8h – 12h"],["Dimanche","Fermé"]],
  stats: [["4","kinésithérapeutes"],["180 m²","de plateau technique"],["4,8","note Google moyenne"],["7h30","premiers rendez-vous"]],
  services: [
    {id:"ortho", t:"Rééducation après opération", d:"Ligaments croisés, prothèse de hanche ou de genou, épaule : un protocole suivi avec votre chirurgien.", p:"Sur prescription", img:"img/k-knee.jpg", icon:"knee"},
    {id:"sport", t:"Kiné du sport", d:"Entorses, tendinites, retour à la course et prévention des blessures, tests de reprise.", p:"Sur prescription", img:"img/k-sport.jpg", icon:"run"},
    {id:"dos", t:"Dos et cervicales", d:"Lombalgies, sciatiques, cervicalgies : renforcement, mobilisation et éducation posturale.", p:"Sur prescription", img:"img/k-massage.jpg", icon:"spine"},
    {id:"senior", t:"Équilibre et autonomie", d:"Prévention des chutes, marche, rééducation à domicile pour les patients qui ne se déplacent pas.", p:"À domicile possible", img:"img/k-senior.jpg", icon:"walk"},
    {id:"massage", t:"Massage et drainage", d:"Massages thérapeutiques, drainage lymphatique et récupération après effort.", p:"Sur prescription", img:"img/k-band.jpg", icon:"hand"},
    {id:"perineal", t:"Rééducation périnéale", d:"Après l'accouchement ou en cas de fuites urinaires, dans une salle fermée et dédiée.", p:"Sur prescription", img:"img/k-gym.jpg", icon:"heart"}
  ],
  steps: [
    ["Votre ordonnance","Prescription de votre médecin avec le nombre de séances."],
    ["Bilan initial","Évaluation complète et objectifs fixés ensemble dès la première séance."],
    ["Les séances","Exercices encadrés, techniques manuelles et appareils selon votre progression."],
    ["Bilan final","Compte rendu à votre médecin et programme d'exercices à poursuivre seul."]
  ],
  reasons: [
    ["Conventionné secteur 1","Tiers payant, pas de dépassement."],
    ["Un kiné attitré","Le même praticien tout au long du suivi."],
    ["Ouvert tôt et tard","De 7h30 à 20h en semaine."],
    ["Plateau de 180 m²","Vélos, presse, espaliers, salle dédiée."]
  ],
  tags: ["Entorses","Ligaments croisés","Prothèses","Lombalgies","Tendinites","Périnée","Seniors","Sportifs"],
  rating: "4,8",
  reviewCount: 266,
  reviews: [
    {n:"Hugo F.", d:"il y a 2 semaines", t:"Rééducation après mes ligaments croisés, suivi au top et toujours le même kiné. J'ai repris le foot dans les délais."},
    {n:"Monique S.", d:"il y a 1 mois", t:"Venue pour une prothèse de hanche, équipe très patiente et encourageante. Rendez-vous faciles à obtenir."},
    {n:"Léa B.", d:"il y a 3 mois", t:"Rééducation périnéale après ma grossesse, dans une vraie salle à part. Très professionnel et bienveillant."}
  ],
  zone: "Métro B Saint-Michel Marcel Langer, parking patients dans la cour",
  formTitle: "Demandez votre premier rendez-vous",
  formNote: "Gardez votre ordonnance sous la main. Sur le site final, ce bloc peut aussi ouvrir Doctolib.",
  form: [
    {id:"besoin", l:"Motif", type:"services"},
    {id:"ordo", l:"Avez-vous une ordonnance ?", type:"select", o:["Oui","Pas encore","Séances hors prescription"]},
    {id:"date", l:"Date souhaitée", type:"date"},
    {id:"creneau", l:"Créneau", type:"select", o:["Tôt le matin (7h30 – 9h)","Journée","Soir (après 18h)","À domicile"]},
    {id:"nom", l:"Nom", ph:"Votre nom"},
    {id:"tel", l:"Téléphone", type:"tel", ph:"06 00 00 00 00"},
    {id:"msg", l:"Précisions", type:"textarea", ph:"Opération du genou le 3 décembre, 15 séances prescrites…", full:true}
  ],
  sampleNote: "Maquette : cabinet, coordonnées et avis fictifs."
};

Object.assign(window.SITE, {
 "name": "Cédric Luna",
 "short": "Luna",
 "trade": "Kinésithérapeute du sport · Posturologue",
 "tagline": "Trouver l'origine de la douleur, pour la soigner durablement",
 "intro": "Cabinet de kinésithérapie du sport et de posturologie à Castelnau-le-Lez, aux portes de Montpellier. Rééducation, analyse posturale et plateau technique : ondes de choc, échographie, cryothérapie.",
 "about": "Un diagnostic précis, puis un traitement qui vise la cause.",
 "aboutText": "Cédric Luna reçoit sportifs et patients du quotidien au 31 rue des Anémones. Ses patients soulignent sa capacité à trouver ce qu'ils avaient quand d'autres n'y étaient pas parvenus, et un suivi attentif séance après séance.",
 "quote": "Trouver l'origine, pas seulement soulager.",
 "images": {
  "hero": "img/k-sport.jpg",
  "wide": "img/k-gym.jpg",
  "portrait": "img/k-portrait.jpg",
  "alt": "img/k-band.jpg",
  "detail": "img/k-knee.jpg"
 },
 "city": "Castelnau-le-Lez",
 "address": "31 rue des Anémones, 34170 Castelnau-le-Lez",
 "phone": "04 67 79 53 20",
 "email": "contact@kine-luna.fr",
 "hours": [
  [
   "Lundi",
   "8h – 19h30"
  ],
  [
   "Mardi",
   "8h – 19h30"
  ],
  [
   "Mercredi",
   "8h – 19h30"
  ],
  [
   "Jeudi",
   "8h – 19h30"
  ],
  [
   "Vendredi",
   "8h – 19h30"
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
 "stats": [
  [
   "4,9",
   "note Google"
  ],
  [
   "118",
   "avis patients"
  ],
  [
   "19h30",
   "derniers rendez-vous"
  ],
  [
   "5 j / 7",
   "du lundi au vendredi"
  ]
 ],
 "services": [
  {
   "id": "sport",
   "t": "Kinésithérapie du sport",
   "d": "Entorses, tendinites, lésions musculaires : rééducation et retour à la pratique en sécurité.",
   "p": "Sur prescription",
   "img": "img/k-sport.jpg",
   "icon": "run"
  },
  {
   "id": "reeduc",
   "t": "Rééducation fonctionnelle",
   "d": "Après une blessure ou une opération, renforcement musculaire et proprioception.",
   "p": "Sur prescription",
   "img": "img/k-knee.jpg",
   "icon": "knee"
  },
  {
   "id": "posturo",
   "t": "Posturologie",
   "d": "Analyse posturale pour comprendre l'origine des douleurs qui reviennent.",
   "p": "Sur rendez-vous",
   "img": "img/k-portrait.jpg",
   "icon": "spine"
  },
  {
   "id": "ondes",
   "t": "Ondes de choc radiales",
   "d": "Tendinopathies, aponévrosite plantaire, calcifications.",
   "p": "Sur rendez-vous",
   "img": "img/k-band.jpg",
   "icon": "bolt"
  },
  {
   "id": "huber",
   "t": "Huber Motion Lab",
   "d": "Plateforme de renforcement et de proprioception pour un travail global du corps.",
   "p": "Sur rendez-vous",
   "img": "img/k-gym.jpg",
   "icon": "walk"
  },
  {
   "id": "recup",
   "t": "Récupération",
   "d": "Cryothérapie, pressothérapie et massages pour récupérer après l'effort.",
   "p": "Sur rendez-vous",
   "img": "img/k-massage.jpg",
   "icon": "snow"
  }
 ],
 "priceNote": "Séances sur prescription remboursées par l'Assurance maladie. Les tarifs des soins hors nomenclature s'affichent ici.",
 "priceNote2": "Séances sur prescription médicale.",
 "reasons": [
  [
   "Diagnostic précis",
   "L'origine de la douleur, pas seulement le symptôme."
  ],
  [
   "Plateau technique",
   "Ondes de choc, échographie, Huber Motion Lab."
  ],
  [
   "Spécialiste du sport",
   "Retour à la pratique en sécurité."
  ],
  [
   "Ouvert tard",
   "Jusqu'à 19h30 en semaine."
  ]
 ],
 "tagsLabel": "Nous prenons en charge",
 "tags": [
  "Entorses",
  "Tendinites",
  "Lombalgies",
  "Retour au sport",
  "Troubles posturaux",
  "Proprioception",
  "Récupération"
 ],
 "rating": "4,9",
 "reviewCount": 118,
 "reviews": [
  {
   "n": "Cléa V.",
   "d": "il y a une semaine",
   "t": "Je ne regretterai jamais d'avoir choisi le cabinet Luna. Cédric est un super kinésithérapeute, qui a su mieux déterminer que tout autre professionnel de santé ce que j'avais."
  },
  {
   "n": "Céline V.",
   "d": "il y a 3 mois",
   "t": "Vous cherchez un kiné ? Le voilà ! Cédric, une pépite."
  },
  {
   "n": "Zahra R.",
   "d": "il y a une semaine",
   "t": "Un kiné exceptionnel !"
  }
 ],
 "zone": "Castelnau-le-Lez, Montpellier, Le Crès, Clapiers, Jacou",
 "formNote": "Rendez-vous par téléphone ou via ce formulaire, on vous rappelle pour confirmer.",
 "doctolib": "",
 "urgent": "",
 "phoneHref": "tel:+33467795320",
 "mapsUrl": "https://www.google.com/maps/search/?api=1&query=31+rue+des+An%C3%A9mones%2C+34170+Castelnau-le-Lez",
 "sampleNote": "Maquette proposée à Cédric Luna : textes et tarifs à valider ensemble. Avis issus de Google."
});
