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
 "name": "Migaud Peinture",
 "short": "Migaud",
 "trade": "Peinture, ravalement et isolation",
 "tagline": "Depuis 1965, la peinture et le ravalement autour de La Rochelle",
 "intro": "Peinture intérieure et extérieure, ravalement et traitement de façades, isolation thermique par l'extérieur et décoration. Du logement individuel à la copropriété, dans l'agglomération rochelaise.",
 "about": "Une entreprise familiale, née à Marans en 1965.",
 "aboutText": "Fondée à Marans en 1965, l'entreprise Migaud s'est installée à Lagord en 1987. Bertrand et Cécile Migaud accompagnent particuliers et copropriétés, pour des travaux partiels ou complets, avec un magasin de peinture sur place.",
 "quote": "Soixante ans de couleurs à La Rochelle.",
 "images": {
  "hero": "img/a-bathroom.jpg",
  "wide": "img/a-house.jpg",
  "portrait": "img/a-portrait.jpg",
  "alt": "img/a-tools.jpg",
  "detail": "img/a-tools.jpg"
 },
 "city": "Lagord",
 "address": "1 rue Henri Bessemer, 17140 Lagord",
 "founded": 1965,
 "phone": "05 46 67 41 34",
 "email": "b.migaud@orange.fr",
 "hours": [
  [
   "Lundi",
   "8h30 – 12h · 14h – 17h"
  ],
  [
   "Mardi",
   "8h30 – 12h · 14h – 17h"
  ],
  [
   "Mercredi",
   "8h30 – 12h · 14h – 17h"
  ],
  [
   "Jeudi",
   "8h30 – 12h · 14h – 17h"
  ],
  [
   "Vendredi",
   "8h30 – 12h · 14h – 17h"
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
   "1965",
   "année de création"
  ],
  [
   "60",
   "ans de savoir-faire"
  ],
  [
   "Lagord",
   "atelier et magasin"
  ],
  [
   "Copropriétés",
   "et particuliers"
  ]
 ],
 "services": [
  {
   "id": "peinture",
   "t": "Peinture intérieure",
   "d": "Murs, plafonds, boiseries : préparation soignée et finitions durables.",
   "p": "Devis gratuit",
   "img": "img/a-bathroom.jpg",
   "icon": "drop"
  },
  {
   "id": "ravalement",
   "t": "Ravalement de façades",
   "d": "Nettoyage, traitement technique et mise en peinture des façades.",
   "p": "Devis gratuit",
   "img": "img/a-house.jpg",
   "icon": "roof"
  },
  {
   "id": "ite",
   "t": "Isolation par l'extérieur",
   "d": "Isolation thermique des murs par l'extérieur, éligible aux aides à la rénovation.",
   "p": "Devis gratuit",
   "img": "img/a-hero.jpg",
   "icon": "leaf"
  },
  {
   "id": "deco",
   "t": "Décoration",
   "d": "Conseils couleurs, revêtements muraux et effets décoratifs.",
   "p": "Devis gratuit",
   "img": "img/a-portrait.jpg",
   "icon": "star"
  },
  {
   "id": "copro",
   "t": "Copropriétés",
   "d": "Parties communes et façades d'immeubles, en lien avec votre syndic.",
   "p": "Devis gratuit",
   "img": "img/a-roof.jpg",
   "icon": "shield"
  },
  {
   "id": "magasin",
   "t": "Magasin de peinture",
   "d": "Peintures et conseils sur place, à Lagord.",
   "p": "Sur place",
   "img": "img/a-tools.jpg",
   "icon": "check"
  }
 ],
 "priceNote": "Chaque chantier est chiffré gratuitement après visite.",
 "priceNote2": "Devis gratuit et sans engagement.",
 "steps": [
  [
   "Vous décrivez le projet",
   "Par le formulaire ou par téléphone."
  ],
  [
   "Visite et devis gratuit",
   "On passe voir et on vous remet un devis détaillé."
  ],
  [
   "Chantier",
   "Date fixée ensemble, chantier protégé et nettoyé."
  ],
  [
   "Réception",
   "Contrôle final avec vous."
  ]
 ],
 "reasons": [
  [
   "Depuis 1965",
   "Une entreprise familiale."
  ],
  [
   "Particuliers et copros",
   "Travaux partiels ou complets."
  ],
  [
   "Isolation par l'extérieur",
   "Confort et économies d'énergie."
  ],
  [
   "Magasin sur place",
   "Peintures et conseils à Lagord."
  ]
 ],
 "tagsLabel": "Savoir-faire",
 "tags": [
  "Peinture",
  "Ravalement",
  "Isolation thermique par l'extérieur",
  "Décoration",
  "Copropriétés"
 ],
 "reviewCount": 0,
 "zone": "La Rochelle, Lagord, Puilboreau, Nieul-sur-Mer, Périgny, Aytré",
 "formTitle": "Demandez votre devis peinture",
 "formNote": "Décrivez votre projet, on vous rappelle pour fixer une visite.",
 "doctolib": "",
 "urgent": "",
 "rating": "",
 "reviews": [],
 "phoneHref": "tel:+33546674134",
 "mapsUrl": "https://www.google.com/maps/search/?api=1&query=1+rue+Henri+Bessemer%2C+17140+Lagord",
 "sampleNote": "Maquette proposée à Migaud Peinture : textes et tarifs à valider ensemble."
});
