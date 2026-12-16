/* Gabarit garagiste : remplacer ce fichier par les infos du client, les 3 styles le lisent. */
window.SITE = {
  niche: "garage",
  name: "Garage Morel",
  short: "Morel",
  trade: "Mécanique toutes marques",
  tagline: "Votre voiture entre de bonnes mains depuis 1998",
  intro: "Entretien, réparation et diagnostic toutes marques à Villeurbanne. Devis clair avant chaque intervention, pièces d'origine ou équivalentes, véhicule rendu propre.",
  about: "Un garage indépendant, des mécaniciens qui connaissent votre voiture par son nom.",
  aboutText: "Depuis 1998, l'atelier Morel entretient les voitures des familles et des artisans de Villeurbanne. Même exigence qu'en concession, à un prix de garage de quartier.",
  quote: "Le prix annoncé est le prix payé.",
  bookShort: "Rendez-vous",
  bookVerb: "Réserver",
  images: {hero:"img/g-hero.jpg", wide:"img/g-workshop.jpg", portrait:"img/g-mechanic.jpg", alt:"img/g-mechanic.jpg", detail:"img/g-detail.jpg"},
  servicesTitle: "Tout pour votre voiture, au même endroit",
  servicesTitle2: "Entretien et réparation toutes marques",
  priceNote: "Le devis final est toujours validé avec vous avant l'intervention.",
  priceNote2: "Tarifs indicatifs TTC, devis gratuit et détaillé avant toute intervention.",
  stepNames: ["Véhicule et prestation","Date","Vos coordonnées"],
  logoIcon: "gear",
  trustIcons: ["check","shield","gear","tire"],
  tagsLabel: "Marques entretenues",
  zoneLabel: "Secteur",
  founded: 1998,
  city: "Villeurbanne",
  address: "18 rue Francis de Pressensé, 69100 Villeurbanne",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=rue+Francis+de+Pressens%C3%A9+69100+Villeurbanne",
  phone: "04 65 71 12 34",
  phoneHref: "tel:+33465711234",
  email: "contact@garage-morel.fr",
  cta: "Prendre rendez-vous",
  hours: [["Lundi","8h – 12h · 14h – 18h30"],["Mardi","8h – 12h · 14h – 18h30"],["Mercredi","8h – 12h · 14h – 18h30"],["Jeudi","8h – 12h · 14h – 18h30"],["Vendredi","8h – 12h · 14h – 18h"],["Samedi","8h30 – 12h"],["Dimanche","Fermé"]],
  stats: [["27","ans d'expérience"],["4,9","note Google moyenne"],["3 500","véhicules par an"],["48 h","délai moyen d'intervention"]],
  services: [
    {id:"vidange", t:"Révision et vidange", d:"Entretien constructeur sans perdre la garantie, filtres, niveaux et contrôle 30 points.", p:"dès 89 €", img:"img/g-engine.jpg", icon:"oil"},
    {id:"freins", t:"Freinage", d:"Plaquettes, disques, liquide de frein et purge. Contrôle offert à chaque passage.", p:"dès 120 €", img:"img/g-mechanic.jpg", icon:"brake"},
    {id:"pneus", t:"Pneus et géométrie", d:"Montage, équilibrage, parallélisme et gardiennage de vos pneus été ou hiver.", p:"dès 25 € / pneu", img:"img/g-tire.jpg", icon:"tire"},
    {id:"diag", t:"Diagnostic électronique", d:"Lecture des codes défaut, voyant moteur, valise multimarque et mise à jour.", p:"49 €", img:"img/g-diag.jpg", icon:"chip"},
    {id:"clim", t:"Climatisation", d:"Recharge, recherche de fuite et désinfection du circuit avant l'été.", p:"dès 79 €", img:"img/g-detail.jpg", icon:"snow"},
    {id:"distrib", t:"Distribution et embrayage", d:"Kit de distribution, pompe à eau, embrayage et volant moteur bi-masse.", p:"sur devis", img:"img/g-workshop.jpg", icon:"gear"}
  ],
  steps: [
    ["Vous réservez","En ligne ou par téléphone, on vous propose un créneau sous 48 h."],
    ["On diagnostique","Un mécanicien inspecte le véhicule et vous envoie un devis par SMS."],
    ["Vous validez","Aucun travail n'est lancé sans votre accord, prix fixé à l'avance."],
    ["On vous rend la voiture","Facture détaillée, pièces remplacées montrées, véhicule nettoyé."]
  ],
  reasons: [
    ["Devis avant travaux","Le prix annoncé est le prix payé, sans surprise."],
    ["Garantie 12 mois","Pièces et main-d'œuvre garanties un an."],
    ["Véhicule de prêt","Une voiture de courtoisie sur réservation."],
    ["Toutes marques","Citadines, SUV, utilitaires, hybrides."]
  ],
  tags: ["Renault","Peugeot","Citroën","Volkswagen","Toyota","Dacia","Ford","BMW","Audi","Fiat","Kia","Hyundai"],
  rating: "4,9",
  reviewCount: 312,
  reviews: [
    {n:"Sophie L.", d:"il y a 2 semaines", t:"Devis respecté au centime près et voiture prête le soir même. On m'a même montré les plaquettes usées. Je recommande."},
    {n:"Karim B.", d:"il y a 1 mois", t:"Voyant moteur allumé, diagnostic en 20 minutes et réparation le lendemain. Accueil sympa et explications claires."},
    {n:"Martine G.", d:"il y a 2 mois", t:"Garage sérieux, je leur confie nos deux voitures depuis des années. Prix honnêtes comparés à la concession."}
  ],
  zone: "Villeurbanne, Lyon 3e et 6e, Vaulx-en-Velin, Bron, Caluire",
  formTitle: "Réservez votre créneau",
  formNote: "Confirmation par SMS sous 2 h ouvrées.",
  form: [
    {id:"plaque", l:"Immatriculation", ph:"AB-123-CD"},
    {id:"modele", l:"Marque et modèle", ph:"Peugeot 308, 2019"},
    {id:"presta", l:"Prestation", type:"services"},
    {id:"date", l:"Date souhaitée", type:"date"},
    {id:"creneau", l:"Créneau", type:"select", o:["Matin (8h – 12h)","Après-midi (14h – 18h)","Dépôt la veille"]},
    {id:"nom", l:"Nom", ph:"Votre nom"},
    {id:"tel", l:"Téléphone", type:"tel", ph:"06 00 00 00 00"},
    {id:"msg", l:"Précisions", type:"textarea", ph:"Bruit au freinage, voyant allumé…", full:true}
  ],
  sampleNote: "Maquette : entreprise, coordonnées et avis fictifs."
};

Object.assign(window.SITE, {
 "city": "Strasbourg",
 "address": "35 rue du Markstein, 67100 Strasbourg",
 "phone": "03 88 34 01 87",
 "email": "garageanthony@wanadoo.fr",
 "zone": "Strasbourg, Neudorf, Meinau, Illkirch, Eurométropole",
 "hours": [
  [
   "Lundi",
   "8h – 12h · 14h – 17h30"
  ],
  [
   "Mardi",
   "8h – 12h · 14h – 17h30"
  ],
  [
   "Mercredi",
   "8h – 12h · 14h – 17h30"
  ],
  [
   "Jeudi",
   "8h – 12h · 14h – 17h30"
  ],
  [
   "Vendredi",
   "8h – 12h · 14h – 17h30"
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
 "formNote": "Confirmation de votre créneau par téléphone.",
 "rating": "4,3",
 "reviewCount": 86,
 "reviews": [
  {
   "n": "L. Q.",
   "d": "il y a 2 semaines",
   "t": "J'ai fait réparer mon rétroviseur dans ce garage et j'ai été satisfaite. La secrétaire à l'accueil comme Monsieur Anthony ont été professionnels : réactifs, arrangeants et de bon conseil."
  },
  {
   "n": "Gaëlle P.",
   "d": "il y a 10 mois",
   "t": "J'ai fait réparer mon véhicule dans ce garage et tout a été parfait. Accueil chaleureux, travail soigné et équipe très professionnelle, gentille et à l'écoute."
  },
  {
   "n": "Sait P.",
   "d": "il y a un an",
   "t": "Un garage au top ! Service rapide, efficace et de grande qualité. Pris en charge rapidement, réparations effectuées avec soin. Une adresse de confiance."
  }
 ],
 "steps": [
  [
   "Vous prenez rendez-vous",
   "Par téléphone ou via le formulaire."
  ],
  [
   "Diagnostic",
   "On examine le véhicule et on vous conseille."
  ],
  [
   "Vous validez",
   "Devis accepté avant les travaux."
  ],
  [
   "Vous récupérez la voiture",
   "Facture détaillée, véhicule prêt à rouler."
  ]
 ],
 "reasons": [
  [
   "Agréé Citroën",
   "Le savoir-faire du réseau, toutes marques."
  ],
  [
   "Accueil réactif",
   "Un secrétariat arrangeant et de bon conseil."
  ],
  [
   "Mécanique et carrosserie",
   "Tout au même endroit."
  ],
  [
   "Vente et location",
   "Une solution pour chaque besoin."
  ]
 ],
 "about": "Un accueil réactif, des réparations soignées.",
 "aboutText": "Monsieur Anthony et son équipe reçoivent les automobilistes strasbourgeois avec le même soin, qu'il s'agisse d'un rétroviseur à remplacer ou d'une réparation complète. Un accueil arrangeant et de bon conseil, souligné dans les avis.",
 "quote": "Travail soigné, équipe à l'écoute.",
 "services": [
  {
   "id": "vidange",
   "t": "Révision et vidange",
   "d": "Entretien périodique, filtres, niveaux et contrôle complet du véhicule.",
   "p": "Devis gratuit",
   "img": "img/g-engine.jpg",
   "icon": "oil"
  },
  {
   "id": "freins",
   "t": "Freinage",
   "d": "Plaquettes, disques, liquide de frein et purge.",
   "p": "Devis gratuit",
   "img": "img/g-mechanic.jpg",
   "icon": "brake"
  },
  {
   "id": "pneus",
   "t": "Pneus",
   "d": "Montage, équilibrage et conseils pour vos pneus été ou hiver.",
   "p": "Devis gratuit",
   "img": "img/g-tire.jpg",
   "icon": "tire"
  },
  {
   "id": "diag",
   "t": "Diagnostic électronique",
   "d": "Lecture des codes défaut et recherche de panne, voyant moteur.",
   "p": "Devis gratuit",
   "img": "img/g-diag.jpg",
   "icon": "chip"
  },
  {
   "id": "carrosserie",
   "t": "Carrosserie",
   "d": "Chocs, rétroviseurs, pare-chocs et peinture.",
   "p": "Devis gratuit",
   "img": "img/g-hero.jpg",
   "icon": "shield"
  },
  {
   "id": "vehicules",
   "t": "Véhicules et location",
   "d": "Véhicules d'occasion à la vente et location sur place.",
   "p": "Nous consulter",
   "img": "img/g-hero.jpg",
   "icon": "gear"
  }
 ],
 "priceNote": "Exemple de présentation : vos tarifs réels s'affichent ici. Devis gratuit avant chaque intervention.",
 "priceNote2": "Devis gratuit avant toute intervention.",
 "stats": [
  [
   "4,3",
   "note Google"
  ],
  [
   "86",
   "avis clients"
  ],
  [
   "Citroën",
   "réparateur agréé"
  ],
  [
   "Toutes",
   "marques entretenues"
  ]
 ],
 "short": "Anthony",
 "trade": "Mécanique et carrosserie · Réparateur agréé Citroën",
 "tagline": "Mécanique, carrosserie et entretien toutes marques à Strasbourg",
 "intro": "Réparateur agréé Citroën, le Garage Anthony entretient et répare toutes les marques rue du Markstein : mécanique, carrosserie, vente de véhicules et location.",
 "name": "Garage Anthony",
 "doctolib": "",
 "urgent": "",
 "images": {
  "hero": "img/g-hero.jpg",
  "wide": "img/g-hero.jpg",
  "portrait": "img/g-mechanic.jpg",
  "alt": "img/g-mechanic.jpg",
  "detail": "img/g-detail.jpg"
 },
 "phoneHref": "tel:+33388340187",
 "mapsUrl": "https://www.google.com/maps/search/?api=1&query=35+rue+du+Markstein%2C+67100+Strasbourg",
 "sampleNote": "Maquette proposée à Garage Anthony : textes et tarifs à valider ensemble. Avis issus de Google."
});
