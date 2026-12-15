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
 "name": "Carrosserie de la Rize",
 "short": "La Rize",
 "trade": "Carrosserie et peinture automobile",
 "tagline": "Votre carrosserie réparée avec soin, à Vaulx-en-Velin",
 "intro": "Atelier de carrosserie rue Louis Saillant : réparation après sinistre, peinture, remplacement d'éléments et petites réparations. Devis clair et dossier suivi avec votre assurance.",
 "about": "Un atelier à taille humaine, où le patron suit votre voiture du devis à la restitution.",
 "aboutText": "Stéphane et son équipe vous accueillent au 10 rue Louis Saillant, du lundi au vendredi sans coupure. Les clients parlent d'un travail minutieux, de délais courts et d'un vrai suivi avec l'assurance.",
 "quote": "Chaque réparation se voit. Alors on la soigne.",
 "bookShort": "Devis",
 "bookVerb": "Demander un devis",
 "cta": "Demander un devis",
 "images": {
  "hero": "img/g-detail.jpg",
  "wide": "img/g-hero.jpg",
  "portrait": "img/g-mechanic.jpg",
  "alt": "img/g-portrait.jpg",
  "detail": "img/g-detail.jpg"
 },
 "servicesTitle": "Carrosserie, peinture et réparations",
 "servicesTitle2": "Nos interventions",
 "priceNote": "Chaque réparation est chiffrée gratuitement avant travaux.",
 "priceNote2": "Devis gratuit et détaillé, prise en charge avec votre assurance.",
 "tagsLabel": "Interventions",
 "tags": [
  "Chocs et rayures",
  "Pare-chocs",
  "Ailes et portières",
  "Peinture",
  "Lève-vitres",
  "Sinistres assurance"
 ],
 "city": "Vaulx-en-Velin",
 "address": "10 rue Louis Saillant, 69120 Vaulx-en-Velin",
 "phone": "06 80 92 29 43",
 "email": "contact@carrosserie-de-la-rize.fr",
 "hours": [
  [
   "Lundi",
   "9h – 19h"
  ],
  [
   "Mardi",
   "9h – 19h"
  ],
  [
   "Mercredi",
   "9h – 19h"
  ],
  [
   "Jeudi",
   "9h – 19h"
  ],
  [
   "Vendredi",
   "9h – 19h"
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
   "5,0",
   "note Google"
  ],
  [
   "22",
   "avis clients"
  ],
  [
   "5 j / 7",
   "du lundi au vendredi"
  ],
  [
   "9h – 19h",
   "sans coupure le midi"
  ]
 ],
 "services": [
  {
   "id": "sinistre",
   "t": "Réparation après sinistre",
   "d": "Choc, accrochage, vandalisme : remise en état complète et dossier suivi avec votre assureur.",
   "p": "Devis gratuit",
   "img": "img/g-hero.jpg",
   "icon": "shield"
  },
  {
   "id": "peinture",
   "t": "Peinture et raccords",
   "d": "Peinture d'élément, raccord de teinte et vernis pour un résultat invisible.",
   "p": "Devis gratuit",
   "img": "img/g-detail.jpg",
   "icon": "drop"
  },
  {
   "id": "elements",
   "t": "Remplacement d'éléments",
   "d": "Pare-chocs, ailes, portières, rétroviseurs et optiques.",
   "p": "Devis gratuit",
   "img": "img/g-mechanic.jpg",
   "icon": "gear"
  },
  {
   "id": "vitres",
   "t": "Lève-vitres et mécanismes",
   "d": "Remplacement de mécanisme de fenêtre et petites réparations, rapidement et à prix correct.",
   "p": "Devis gratuit",
   "img": "img/g-diag.jpg",
   "icon": "check"
  },
  {
   "id": "rayures",
   "t": "Rayures et bosses",
   "d": "Débosselage, rayures et petits chocs du quotidien.",
   "p": "Devis gratuit",
   "img": "img/g-engine.jpg",
   "icon": "star"
  }
 ],
 "steps": [
  [
   "Vous nous montrez les dégâts",
   "Photos via le formulaire ou passage à l'atelier."
  ],
  [
   "Devis et assurance",
   "Devis détaillé, échange direct avec votre assureur."
  ],
  [
   "Réparation",
   "Carrosserie et peinture réalisées à l'atelier."
  ],
  [
   "Restitution",
   "Vous récupérez votre voiture remise en état."
  ]
 ],
 "reasons": [
  [
   "Suivi avec l'assurance",
   "Le dossier est suivi jusqu'au remboursement."
  ],
  [
   "Travail minutieux",
   "Le soin du détail salué par les clients."
  ],
  [
   "Rendez-vous rapide",
   "Un créneau proposé sans attendre des semaines."
  ],
  [
   "Prix correct",
   "Devis clair avant toute intervention."
  ]
 ],
 "rating": "5,0",
 "reviewCount": 22,
 "reviews": [
  {
   "n": "Breaky S.",
   "d": "il y a un mois",
   "t": "Stéphane est un excellent professionnel d'une grande gentillesse. Son travail sur ma carrosserie a été réalisé avec beaucoup de soin."
  },
  {
   "n": "Catherine P.",
   "d": "il y a 2 ans",
   "t": "Réparation de carrosserie : délai court et travail très minutieux. Le patron a encaissé mon chèque seulement quand mon assureur m'avait remboursé. Entreprise très sérieuse."
  },
  {
   "n": "Hélène",
   "d": "il y a 2 ans",
   "t": "J'ai eu un rendez-vous rapidement pour remplacer mon mécanisme de fenêtre, pour un prix très correct. Accueil sympathique."
  }
 ],
 "zone": "Vaulx-en-Velin, Villeurbanne, Bron, Décines, Lyon Est",
 "formTitle": "Demandez votre devis carrosserie",
 "formNote": "Décrivez les dégâts, on vous rappelle pour fixer un rendez-vous.",
 "stepNames": [
  "Véhicule et intervention",
  "Date",
  "Vos coordonnées"
 ],
 "doctolib": "",
 "urgent": "",
 "phoneHref": "tel:+33680922943",
 "mapsUrl": "https://www.google.com/maps/search/?api=1&query=10+rue+Louis+Saillant%2C+69120+Vaulx-en-Velin",
 "sampleNote": "Maquette proposée à Carrosserie de la Rize : textes et tarifs à valider ensemble. Avis issus de Google."
});
