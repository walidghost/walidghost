// KAIRO boutique — données centralisées.
// C'est LE fichier à modifier quand tu auras tes vrais produits.
// Changer un produit ici met à jour : la boutique, la fiche, le panier et le
// message du panier. Les `slug` servent d'identifiants (une page par slug).

const KAIRO_PRODUCTS = [
  {
    slug: "kairo-one",
    name: "KAIRO One",
    tagline: "La gourde isotherme 24 h",
    price: 49,
    oldPrice: 59,
    size: "500 ml",
    colors: [
      { name: "porcelaine", swatch: "#E7E5DA", liquid: "#8FB4E8" },
      { name: "encre", swatch: "#191B19", liquid: "#5E74FF" },
      { name: "cobalt", swatch: "#2438F5", liquid: "#E8ECFF" }
    ],
    hero: true,
    short: "24 h à 4 °C, 12 h à 65 °C. Zéro fuite, zéro goût de métal.",
    bullets: [
      "Double paroi acier 18/8 sous vide",
      "Bouchon vissé + joint silicone, 200 retournements testés par lot",
      "Passe au lave-vaisselle (bac du haut)",
      "Garantie à vie sur la double paroi"
    ],
    // Pour tes vrais produits : remplace par un lien d'image (ou une photo
    // glissée dans site/img/). En attendant, on génère le visuel en SVG.
    image: null,
    stock: "Stock de lancement — 41 restantes"
  },
  {
    slug: "kairo-duo",
    name: "KAIRO Duo",
    tagline: "Le coffret de deux gourdes",
    price: 89,
    oldPrice: 110,
    size: "2 × 500 ml",
    colors: [
      { name: "porcelaine + encre", swatch: "#E7E5DA", liquid: "#8FB4E8" }
    ],
    short: "Deux gourdes assorties. Une pour toi, une pour ta table.",
    bullets: [
      "Le même acier 18/8 sous vide",
      "Coffret cadeau prêt à offrir",
      "Livraison offerte, 30 jours pour essayer"
    ],
    image: null,
    stock: "Édition limitée"
  },
  {
    slug: "kairo-capsule",
    name: "KAIRO Capsule",
    tagline: "La gourde de poche 300 ml",
    price: 39,
    oldPrice: 45,
    size: "300 ml",
    colors: [
      { name: "laiton", swatch: "#B08A3C", liquid: "#8FB4E8" }
    ],
    short: "La 24 h qui tient dans une poche de veste. 180 g.",
    bullets: [
      "Le vide isotherme, en format 300 ml",
      "180 g — se glisse partout",
      "Même garantie à vie"
    ],
    image: null,
    stock: "Dispo en 48 h"
  },
  {
    slug: "kairo-tote",
    name: "KAIRO Tote",
    tagline: "Le sac isotherme de transport",
    price: 29,
    oldPrice: 35,
    size: "2 places",
    colors: [
      { name: "encre", swatch: "#191B19", liquid: "#5E74FF" }
    ],
    short: "Il garde le froid autour de deux gourdes. Cordon, poche zippée.",
    bullets: [
      "Cuir de recyclage + doublure isotherme",
      "2 gourdes + ta cantine",
      "Sangle ajustable"
    ],
    image: null,
    stock: "Dispo en 48 h"
  }
];

// Petit catalogue de textes réutilisables (confiance, garanties).
const KAIRO_TRUST = [
  "Livraison 48 h offerte",
  "30 jours satisfait ou remboursé",
  "Garantie à vie sur la double paroi",
  "Paiement CB · Apple Pay · PayPal"
];
