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
 "city": "Charnay",
 "address": "53 route de Cessey, 25440 Charnay",
 "phone": "03 81 63 74 75",
 "email": "contact@bidal-toiture.com",
 "zone": "Doubs, Jura, Haute-Saône et départements limitrophes",
 "hours": [
  [
   "Lundi",
   "9h – 12h · 14h – 17h30"
  ],
  [
   "Mardi",
   "9h – 12h · 14h – 17h30"
  ],
  [
   "Mercredi",
   "9h – 12h · 14h – 17h30"
  ],
  [
   "Jeudi",
   "9h – 12h · 14h – 17h30"
  ],
  [
   "Vendredi",
   "9h – 12h · 14h – 17h30"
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
 "formTitle": "Demandez votre devis toiture",
 "formNote": "Décrivez votre projet, on vous rappelle pour fixer une visite.",
 "rating": "4,7",
 "reviewCount": 21,
 "reviews": [
  {
   "n": "Christine G.",
   "d": "il y a 5 jours",
   "t": "Entière satisfaction suite à l'intervention de votre société. Le résultat est à la hauteur de mes attentes et offre un excellent rapport qualité-prix."
  },
  {
   "n": "Nicolas L.",
   "d": "il y a un an",
   "t": "Entreprise Bidal Toiture au top. Les 3 salariés travaillent vite et bien. Démolition d'une vieille grange et réfection de la toiture de la maison. Je conseille vivement, 100 % en confiance."
  }
 ],
 "steps": [
  [
   "Vous décrivez le projet",
   "Par le formulaire ou par téléphone, photos bienvenues."
  ],
  [
   "Visite et devis gratuit",
   "On passe voir la toiture et on vous remet un devis détaillé."
  ],
  [
   "Chantier",
   "Date fixée ensemble, chantier propre."
  ],
  [
   "Réception",
   "Contrôle final avec vous et facture conforme aux aides."
  ]
 ],
 "reasons": [
  [
   "Depuis 1996",
   "Près de 30 ans de chantiers."
  ],
  [
   "Qualibat",
   "Travaux éligibles aux aides de l'État."
  ],
  [
   "Devis gratuit",
   "Visite et chiffrage sans engagement."
  ],
  [
   "Neuf et rénovation",
   "De la réparation à la toiture complète."
  ]
 ],
 "about": "Une équipe de couvreurs qui travaille vite et bien.",
 "aboutText": "Depuis 1996, Bidal Toiture intervient sur les toitures du Doubs, du Jura et de la Haute-Saône : réfection complète, démolition et reconstruction, isolation, zinguerie. La qualification Qualibat ouvre droit aux aides de l'État pour vos travaux.",
 "quote": "Une toiture bien faite, c'est trente ans de tranquillité.",
 "founded": 1996,
 "services": [
  {
   "id": "couverture",
   "t": "Couverture",
   "d": "Réfection complète ou partielle, tuiles et ardoises, en rénovation comme en neuf.",
   "p": "Devis gratuit",
   "img": "img/a-roof.jpg",
   "icon": "roof"
  },
  {
   "id": "zinguerie",
   "t": "Zinguerie",
   "d": "Gouttières, chéneaux, descentes et habillages en zinc.",
   "p": "Devis gratuit",
   "img": "img/a-tools.jpg",
   "icon": "drop"
  },
  {
   "id": "isolation",
   "t": "Isolation de toiture",
   "d": "Isolation des combles et de la toiture, éligible aux aides de l'État.",
   "p": "Devis gratuit",
   "img": "img/a-house.jpg",
   "icon": "leaf"
  },
  {
   "id": "fenetres",
   "t": "Fenêtres de toit",
   "d": "Pose et remplacement de fenêtres de toit pour plus de lumière.",
   "p": "Devis gratuit",
   "img": "img/a-hero.jpg",
   "icon": "check"
  },
  {
   "id": "charpente",
   "t": "Charpente et ossature bois",
   "d": "Charpente traditionnelle, extensions et ossature bois.",
   "p": "Devis gratuit",
   "img": "img/a-portrait.jpg",
   "icon": "gear"
  },
  {
   "id": "entretien",
   "t": "Entretien de toiture",
   "d": "Contrôle, remplacement de tuiles et petites réparations.",
   "p": "Devis gratuit",
   "img": "img/a-roof.jpg",
   "icon": "shield"
  }
 ],
 "priceNote": "Chaque chantier est chiffré gratuitement après visite.",
 "priceNote2": "Devis gratuit et sans engagement.",
 "tagsLabel": "Savoir-faire",
 "tags": [
  "Tuiles",
  "Ardoise",
  "Zinc",
  "Fenêtres de toit",
  "Isolation",
  "Charpente",
  "Ossature bois"
 ],
 "stats": [
  [
   "1996",
   "année de création"
  ],
  [
   "4,7",
   "note Google"
  ],
  [
   "Qualibat",
   "entreprise qualifiée"
  ],
  [
   "3",
   "départements couverts"
  ]
 ],
 "short": "Bidal",
 "trade": "Couverture, zinguerie et charpente",
 "tagline": "Votre toiture entre de bonnes mains depuis 1996",
 "intro": "Couverture, zinguerie, isolation de toiture, fenêtres de toit, charpente et ossature bois, en rénovation comme en construction. Entreprise qualifiée Qualibat, devis gratuit, dans le Doubs, le Jura et la Haute-Saône.",
 "name": "Bidal Toiture",
 "images": {
  "hero": "img/a-roof.jpg",
  "wide": "img/a-house.jpg",
  "portrait": "img/a-portrait.jpg",
  "alt": "img/a-house.jpg",
  "detail": "img/a-tools.jpg"
 },
 "doctolib": "",
 "urgent": "",
 "phoneHref": "tel:+33381637475",
 "mapsUrl": "https://www.google.com/maps/search/?api=1&query=53+route+de+Cessey%2C+25440+Charnay",
 "sampleNote": "Maquette proposée à Bidal Toiture : textes et tarifs à valider ensemble. Avis issus de Google."
});
