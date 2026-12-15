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
 "name": "Kin'Essentiel",
 "short": "Kin'Essentiel",
 "trade": "Cabinet de kinésithérapie",
 "tagline": "Bouger mieux, à votre rythme",
 "intro": "Cabinet de kinésithérapie avenue Raymond Poincaré à Dijon. Emilie Huard, masseur-kinésithérapeute conventionnée, vous reçoit du lundi au jeudi après-midi. Rendez-vous en ligne sur Doctolib.",
 "about": "Un cabinet à l'écoute, ouvert à toutes et à tous.",
 "aboutText": "Au Kin'Essentiel, chaque patient est reçu avec bienveillance, quel que soit son âge ou sa situation. Rééducation, dos, sport : on construit ensemble un programme adapté à vos objectifs.",
 "quote": "Un programme adapté à chacun.",
 "city": "Dijon",
 "address": "2 avenue Raymond Poincaré, 21000 Dijon",
 "phone": "03 80 42 94 85",
 "email": "kine@ehuard.fr",
 "doctolib": "https://www.doctolib.fr/masseur-kinesitherapeute/dijon/emilie-huard-dijon",
 "hours": [
  [
   "Lundi",
   "14h – 19h"
  ],
  [
   "Mardi",
   "14h – 19h"
  ],
  [
   "Mercredi",
   "13h30 – 19h"
  ],
  [
   "Jeudi",
   "13h30 – 19h"
  ],
  [
   "Vendredi",
   "Fermé"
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
   "Secteur 1",
   "conventionnée"
  ],
  [
   "4 j / 7",
   "du lundi au jeudi"
  ],
  [
   "19h",
   "derniers rendez-vous"
  ],
  [
   "Doctolib",
   "réservation en ligne"
  ]
 ],
 "services": [
  {
   "id": "ortho",
   "t": "Rééducation après opération",
   "d": "Genou, hanche, épaule : une rééducation progressive, en lien avec votre chirurgien.",
   "p": "Sur prescription",
   "img": "img/k-knee.jpg",
   "icon": "knee"
  },
  {
   "id": "dos",
   "t": "Dos et cervicales",
   "d": "Lombalgies, sciatiques, cervicalgies : mobilisation, renforcement et conseils posturaux.",
   "p": "Sur prescription",
   "img": "img/k-massage.jpg",
   "icon": "spine"
  },
  {
   "id": "sport",
   "t": "Kiné du sport",
   "d": "Entorses, tendinites et retour progressif à l'activité.",
   "p": "Sur prescription",
   "img": "img/k-sport.jpg",
   "icon": "run"
  },
  {
   "id": "senior",
   "t": "Équilibre et autonomie",
   "d": "Prévention des chutes, marche et renforcement en douceur.",
   "p": "Sur prescription",
   "img": "img/k-senior.jpg",
   "icon": "walk"
  },
  {
   "id": "massage",
   "t": "Massage thérapeutique",
   "d": "Détente musculaire et soulagement des tensions.",
   "p": "Sur prescription",
   "img": "img/k-band.jpg",
   "icon": "hand"
  }
 ],
 "priceNote": "Séances sur prescription, remboursées par l'Assurance maladie et votre mutuelle.",
 "priceNote2": "Masseur-kinésithérapeute conventionnée, séances sur prescription.",
 "reasons": [
  [
   "Conventionnée",
   "Séances remboursées sur prescription."
  ],
  [
   "Réservation en ligne",
   "Créneaux disponibles sur Doctolib."
  ],
  [
   "Cabinet inclusif",
   "Un accueil bienveillant pour toutes et tous."
  ],
  [
   "Centre de Dijon",
   "Avenue Raymond Poincaré."
  ]
 ],
 "tags": [
  "Entorses",
  "Prothèses",
  "Lombalgies",
  "Tendinites",
  "Seniors",
  "Sportifs"
 ],
 "reviewCount": 0,
 "zone": "Dijon et agglomération",
 "formNote": "Gardez votre ordonnance sous la main. Vous pouvez aussi réserver directement sur Doctolib.",
 "urgent": "",
 "rating": "",
 "reviews": [],
 "phoneHref": "tel:+33380429485",
 "mapsUrl": "https://www.google.com/maps/search/?api=1&query=2+avenue+Raymond+Poincar%C3%A9%2C+21000+Dijon",
 "sampleNote": "Maquette proposée à Kin'Essentiel : textes et tarifs à valider ensemble."
});
