/* Gabarit artisan du bâtiment : remplacer ce fichier par les infos du client, les 3 styles le lisent. */
window.SITE = {
  niche: "artisan",
  name: "Durand Bâtiment",
  short: "Durand",
  trade: "Plomberie · Électricité · Rénovation",
  tagline: "Votre artisan de confiance à Nantes et alentours",
  intro: "Plomberie, chauffage, électricité et rénovation de salles de bain. Une seule entreprise, un interlocuteur unique, un devis gratuit sous 48 h et des travaux garantis.",
  about: "Des travaux soignés, des délais tenus, et quelqu'un qui décroche quand vous appelez.",
  aboutText: "Depuis 2009, Durand Bâtiment accompagne particuliers et syndics de Nantes pour leurs dépannages comme pour leurs rénovations complètes.",
  quote: "Un seul artisan, du devis à la dernière finition.",
  bookShort: "Devis gratuit",
  bookVerb: "Demander un devis",
  images: {hero:"img/a-hero.jpg", wide:"img/a-house.jpg", portrait:"img/a-portrait.jpg", alt:"img/a-roof.jpg", detail:"img/a-tools.jpg"},
  servicesTitle: "Tous vos travaux, un seul interlocuteur",
  servicesTitle2: "Nos domaines d'intervention",
  priceNote: "Le devis final est toujours validé avec vous avant les travaux.",
  priceNote2: "Tarifs indicatifs, devis gratuit et détaillé avant toute intervention.",
  stepNames: ["Votre projet","Logement","Vos coordonnées"],
  logoIcon: "roof",
  trustIcons: ["check","shield","star","roof"],
  tagsLabel: "Qualifications",
  zoneLabel: "Secteur d'intervention",
  founded: 2009,
  city: "Nantes",
  address: "7 rue de la Montagne, 44100 Nantes",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=rue+de+la+Montagne+44100+Nantes",
  phone: "02 61 91 45 67",
  phoneHref: "tel:+33261914567",
  email: "contact@durand-batiment.fr",
  urgent: "Fuite d'eau, panne de courant ou de chauffage ? Intervention en moins de 2 h, 7 j / 7 :",
  cta: "Demander un devis gratuit",
  hours: [["Lundi","7h30 – 18h30"],["Mardi","7h30 – 18h30"],["Mercredi","7h30 – 18h30"],["Jeudi","7h30 – 18h30"],["Vendredi","7h30 – 18h"],["Samedi","Urgences uniquement"],["Dimanche","Urgences uniquement"]],
  stats: [["15","ans de métier"],["1 200","chantiers réalisés"],["4,8","note Google moyenne"],["2 h","pour une urgence en ville"]],
  services: [
    {id:"plomberie", t:"Plomberie", d:"Fuites, robinetterie, WC, chauffe-eau et remplacement de canalisations.", p:"dès 69 € HT", img:"img/a-plumber.jpg", icon:"drop"},
    {id:"chauffage", t:"Chauffage", d:"Chaudière gaz, pompe à chaleur, radiateurs et entretien annuel obligatoire.", p:"entretien 110 € TTC", img:"img/a-tools.jpg", icon:"flame"},
    {id:"electricite", t:"Électricité", d:"Mise aux normes NF C 15-100, tableau électrique, prises, éclairage, borne de recharge.", p:"sur devis", img:"img/a-electric.jpg", icon:"bolt"},
    {id:"sdb", t:"Salle de bain clé en main", d:"Douche à l'italienne, PMR, carrelage et meubles. Du plan à la pose finale.", p:"à partir de 6 500 €", img:"img/a-bathroom.jpg", icon:"bath"},
    {id:"toiture", t:"Toiture et zinguerie", d:"Recherche de fuites, remplacement de tuiles, gouttières et démoussage.", p:"sur devis", img:"img/a-roof.jpg", icon:"roof"},
    {id:"urgence", t:"Dépannage urgent", d:"Fuite d'eau, panne de courant ou de chauffage : intervention 7 j / 7.", p:"déplacement 49 €", img:"img/a-hero.jpg", icon:"alert"}
  ],
  steps: [
    ["Vous décrivez le besoin","Par le formulaire ou par téléphone, photos bienvenues."],
    ["Visite et devis gratuit","On passe sur place et vous recevez un devis détaillé sous 48 h."],
    ["Travaux planifiés","Date fixée ensemble, chantier protégé et nettoyé chaque soir."],
    ["Réception et garantie","Contrôle final avec vous, garantie décennale et facture conforme aux aides."]
  ],
  reasons: [
    ["Devis gratuit sous 48 h","Clair, détaillé, sans engagement."],
    ["Garantie décennale","Assurance à jour, attestation fournie."],
    ["Aides à la rénovation","On vous aide pour MaPrimeRénov' et la TVA réduite."],
    ["Chantier propre","Protection des sols et évacuation des déchets."]
  ],
  tags: ["Artisan RGE","Garantie décennale","Qualibat","Membre CAPEB"],
  rating: "4,8",
  reviewCount: 187,
  reviews: [
    {n:"Julien P.", d:"il y a 3 semaines", t:"Salle de bain refaite en 10 jours comme prévu. Équipe ponctuelle, chantier propre, finitions impeccables."},
    {n:"Claire M.", d:"il y a 1 mois", t:"Fuite sous l'évier un dimanche, arrivé en moins de deux heures. Tarif annoncé au téléphone respecté."},
    {n:"Bernard T.", d:"il y a 3 mois", t:"Mise aux normes complète du tableau électrique de notre maison des années 70. Travail sérieux et bien expliqué."}
  ],
  zone: "Nantes, Rezé, Saint-Herblain, Orvault, Carquefou, Vertou",
  formTitle: "Votre devis gratuit en 2 minutes",
  formNote: "Réponse sous 48 h, visite gratuite et sans engagement.",
  form: [
    {id:"travaux", l:"Type de travaux", type:"services"},
    {id:"cp", l:"Code postal", ph:"44000"},
    {id:"delai", l:"Délai", type:"select", o:["Urgent (sous 48 h)","Dans le mois","Dans les 3 mois","Je me renseigne"]},
    {id:"logement", l:"Logement", type:"select", o:["Maison","Appartement","Local professionnel"]},
    {id:"nom", l:"Nom", ph:"Votre nom"},
    {id:"tel", l:"Téléphone", type:"tel", ph:"06 00 00 00 00"},
    {id:"msg", l:"Décrivez votre projet", type:"textarea", ph:"Remplacer la baignoire par une douche à l'italienne, environ 6 m²…", full:true}
  ],
  sampleNote: "Maquette : entreprise, coordonnées et avis fictifs."
};

Object.assign(window.SITE, {
 "city": "Ruy-Montceau",
 "address": "935 avenue des Cantinières, 38300 Ruy-Montceau",
 "phone": "04 74 43 83 08",
 "email": "acsrolland@wanadoo.fr",
 "zone": "Ruy-Montceau, Bourgoin-Jallieu, Villefontaine, L'Isle-d'Abeau, Saint-Savin, Cessieu, Le Grand-Lemps",
 "hours": [
  [
   "Lundi",
   "9h – 17h"
  ],
  [
   "Mardi",
   "9h – 17h"
  ],
  [
   "Mercredi",
   "9h – 12h · 14h – 17h"
  ],
  [
   "Jeudi",
   "9h – 17h"
  ],
  [
   "Vendredi",
   "9h – 17h"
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
 "formTitle": "Demandez votre devis",
 "formNote": "Décrivez votre projet, on vous rappelle rapidement.",
 "rating": "4,6",
 "reviewCount": 10,
 "reviews": [
  {
   "n": "Laurent B.",
   "d": "il y a 10 mois",
   "t": "J'ai fait appel à ACS Rolland suite à une fuite sur mon chauffe-eau électrique et je suis entièrement satisfait de son intervention. Il a pris le temps d'analyser le problème avec sérieux et précision."
  },
  {
   "n": "Luc P.",
   "d": "il y a un an",
   "t": "Intervention rapide et travail de qualité. En plus ils sont sympas ! Un grand merci."
  }
 ],
 "steps": [
  [
   "Vous décrivez le besoin",
   "Par le formulaire ou par téléphone."
  ],
  [
   "Visite et devis gratuit",
   "On passe chez vous et on vous remet un devis détaillé."
  ],
  [
   "Travaux",
   "Date fixée ensemble, chantier propre."
  ],
  [
   "Suivi",
   "Entretien et dépannage de vos équipements."
  ]
 ],
 "reasons": [
  [
   "Depuis 1998",
   "Une entreprise familiale."
  ],
  [
   "Énergies renouvelables",
   "Pompe à chaleur, bois, solaire."
  ],
  [
   "Salles de bain",
   "Rénovation clé en main."
  ],
  [
   "Ruy et Chabons",
   "Deux sites près de chez vous."
  ]
 ],
 "about": "Une entreprise familiale, artisan de la rénovation depuis 1998.",
 "aboutText": "Créée par M. Rolland en 1998, ACS Rolland intervient depuis Ruy-Montceau et son antenne de Chabons, de Villefontaine au Grand-Lemps. Les clients saluent une intervention rapide, sérieuse et un vrai sens du contact.",
 "quote": "Intervention rapide et travail de qualité.",
 "founded": 1998,
 "services": [
  {
   "id": "pac",
   "t": "Pompes à chaleur",
   "d": "Étude, installation et entretien de pompes à chaleur pour un chauffage plus économique.",
   "p": "Devis gratuit",
   "img": "img/a-house.jpg",
   "icon": "leaf"
  },
  {
   "id": "sdb",
   "t": "Salles de bain et WC",
   "d": "Rénovation complète : douche, baignoire, meubles et sanitaires, du plan à la pose.",
   "p": "Devis gratuit",
   "img": "img/a-bathroom.jpg",
   "icon": "bath"
  },
  {
   "id": "plomberie",
   "t": "Plomberie et sanitaire",
   "d": "Installation, fuites, robinetterie et chauffe-eau.",
   "p": "Devis gratuit",
   "img": "img/a-plumber.jpg",
   "icon": "drop"
  },
  {
   "id": "bois",
   "t": "Chauffage bois",
   "d": "Poêles et chaudières bois, installation et entretien.",
   "p": "Devis gratuit",
   "img": "img/a-tools.jpg",
   "icon": "flame"
  },
  {
   "id": "solaire",
   "t": "Solaire",
   "d": "Chauffe-eau et chauffage solaires.",
   "p": "Devis gratuit",
   "img": "img/a-roof.jpg",
   "icon": "bolt"
  },
  {
   "id": "depannage",
   "t": "Entretien et dépannage",
   "d": "Entretien annuel et dépannage de vos équipements de chauffage et de plomberie.",
   "p": "Sur rendez-vous",
   "img": "img/a-electric.jpg",
   "icon": "alert"
  }
 ],
 "priceNote": "Chaque projet est chiffré gratuitement.",
 "priceNote2": "Devis gratuit et sans engagement.",
 "tagsLabel": "Savoir-faire",
 "tags": [
  "Pompes à chaleur",
  "Poêles à bois",
  "Solaire",
  "Salles de bain",
  "WC",
  "Chauffe-eau",
  "Dépannage"
 ],
 "stats": [
  [
   "1998",
   "année de création"
  ],
  [
   "4,6",
   "note Google"
  ],
  [
   "2",
   "sites : Ruy et Chabons"
  ],
  [
   "3",
   "métiers sous un même toit"
  ]
 ],
 "short": "Rolland",
 "trade": "Chauffage, plomberie et rénovation",
 "tagline": "Votre confort, de la pompe à chaleur à la salle de bain",
 "intro": "Entreprise familiale près de Bourgoin-Jallieu : pompes à chaleur, chauffage bois et solaire, plomberie et rénovation de salles de bain. Installation, entretien et dépannage chez les particuliers.",
 "name": "ACS Rolland",
 "images": {
  "hero": "img/a-bathroom.jpg",
  "wide": "img/a-house.jpg",
  "portrait": "img/a-plumber.jpg",
  "alt": "img/a-tools.jpg",
  "detail": "img/a-tools.jpg"
 },
 "doctolib": "",
 "urgent": "",
 "phoneHref": "tel:+33474438308",
 "mapsUrl": "https://www.google.com/maps/search/?api=1&query=935+avenue+des+Cantini%C3%A8res%2C+38300+Ruy-Montceau",
 "sampleNote": "Maquette proposée à ACS Rolland : textes et tarifs à valider ensemble. Avis issus de Google."
});
