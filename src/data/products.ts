import type { Product } from "./types";

/**
 * CATALOGUE TCHAKAN — DONNÉES DE DÉMONSTRATION
 * ============================================
 * Tous les produits ci-dessous sont des EXEMPLES (isDemo: true) servant à faire
 * fonctionner la boutique. Noms, prix, stocks, couleurs et tailles sont à
 * remplacer par le catalogue réel de TCHAKAN.
 *
 * Pour ajouter un produit :
 *  1. déposer ses photos dans /public/images/produits/<slug>/ ;
 *  2. copier un bloc ci-dessous et adapter les champs ;
 *  3. passer isDemo à false.
 *
 * Cette structure est pensée pour être remplacée plus tard par un back-office
 * (CMS ou API) : seul le fichier src/lib/catalog.ts lit ces données.
 */

const DEMO_TEXT =
  "Texte de démonstration : remplacez-le par la description réelle de la pièce (matière, coupe, inspiration, détails de fabrication).";

const toComplete = ["Matière : à compléter", "Coupe : à compléter", "Entretien : à compléter"];

const BLACK = { name: "Noir", hex: "#171A17" };
const FOREST = { name: "Vert forêt", hex: "#245B37" };
const CREAM = { name: "Blanc cassé", hex: "#F7F5ED" };
const SAGE = { name: "Vert sauge", hex: "#A8BD8C" };

const APPAREL_SIZES = ["S", "M", "L", "XL", "XXL"];

export const products: Product[] = [
  {
    id: "demo-casquette-signature",
    name: "Casquette TCHAKAN Signature",
    slug: "casquette-tchakan-signature",
    description: "Le lettering TCHAKAN, porté haut.",
    longDescription: [
      "La casquette qui affiche le nom de la marque : force et authenticité, au premier regard.",
      DEMO_TEXT,
    ],
    features: ["Taille unique", ...toComplete],
    price: 10000,
    images: [],
    category: "casquettes",
    sizes: [],
    colors: [BLACK, FOREST, CREAM],
    stock: 12,
    published: true,
    onSale: false,
    badge: "nouveau",
    createdAt: "2026-12-01",
    isDemo: true,
  },
  {
    id: "demo-casquette-vibe",
    name: "Casquette Vibe",
    slug: "casquette-vibe",
    description: "Une vibe, un état d'esprit.",
    longDescription: ["Une casquette pour porter l'état d'esprit TCHAKAN au quotidien.", DEMO_TEXT],
    features: ["Taille unique", ...toComplete],
    price: 10000,
    images: [],
    category: "casquettes",
    sizes: [],
    colors: [SAGE, BLACK],
    stock: 8,
    published: true,
    onSale: false,
    createdAt: "2026-10-15",
    isDemo: true,
  },
  {
    id: "demo-tshirt-classique",
    name: "T-shirt TCHAKAN Classique",
    slug: "t-shirt-tchakan-classique",
    description: "La pièce de base qui affirme une identité.",
    longDescription: ["Le t-shirt essentiel de la marque, pensé pour être porté partout.", DEMO_TEXT],
    features: ["Tailles S à XXL", ...toComplete],
    price: 12000,
    images: [],
    category: "t-shirts",
    sizes: APPAREL_SIZES,
    colors: [CREAM, BLACK, FOREST],
    stock: 20,
    published: true,
    onSale: false,
    badge: "nouveau",
    createdAt: "2026-11-28",
    isDemo: true,
  },
  {
    id: "demo-tshirt-force",
    name: "T-shirt Force & Authenticité",
    slug: "t-shirt-force-authenticite",
    description: "Les deux valeurs du nom Tchakan, en toutes lettres.",
    longDescription: [
      "Tchakan signifie force et authenticité en langue bété. Ce t-shirt le porte fièrement.",
      DEMO_TEXT,
    ],
    features: ["Tailles S à XXL", ...toComplete],
    price: 12000,
    compareAtPrice: 15000,
    images: [],
    category: "t-shirts",
    sizes: APPAREL_SIZES,
    colors: [BLACK, CREAM],
    stock: 15,
    published: true,
    onSale: true,
    createdAt: "2026-09-20",
    isDemo: true,
  },
  {
    id: "demo-hoodie-origines",
    name: "Hoodie Origines",
    slug: "hoodie-origines",
    description: "La force de nos origines, en édition limitée.",
    longDescription: ["Un hoodie qui rend hommage aux racines de la marque.", DEMO_TEXT],
    features: ["Tailles S à XXL", "Édition limitée", ...toComplete],
    price: 25000,
    images: [],
    category: "hoodies",
    sizes: APPAREL_SIZES,
    colors: [FOREST, BLACK],
    stock: 5,
    published: true,
    onSale: false,
    badge: "edition-limitee",
    createdAt: "2026-12-05",
    isDemo: true,
  },
  {
    id: "demo-sweat-identite",
    name: "Sweat Identité",
    slug: "sweat-identite",
    description: "Col rond, caractère affirmé.",
    longDescription: ["Le sweat pour affirmer son identité, quelle que soit la saison.", DEMO_TEXT],
    features: ["Tailles S à XXL", ...toComplete],
    price: 22000,
    images: [],
    category: "hoodies",
    sizes: APPAREL_SIZES,
    colors: [SAGE, CREAM],
    stock: 0,
    published: true,
    onSale: false,
    createdAt: "2026-08-10",
    isDemo: true,
  },
  {
    id: "demo-tote-tchakan",
    name: "Tote bag TCHAKAN",
    slug: "tote-bag-tchakan",
    description: "Tout ton univers, à portée de main.",
    longDescription: ["Le sac qui accompagne tous tes déplacements, aux couleurs de la marque.", DEMO_TEXT],
    features: ["Format unique", ...toComplete],
    price: 8000,
    images: [],
    category: "accessoires",
    sizes: [],
    colors: [CREAM, BLACK],
    stock: 10,
    published: true,
    onSale: false,
    createdAt: "2026-11-02",
    isDemo: true,
  },
  {
    id: "demo-bonnet-tchakan",
    name: "Bonnet TCHAKAN",
    slug: "bonnet-tchakan",
    description: "La touche finale du look.",
    longDescription: ["Un accessoire pour compléter le style TCHAKAN.", DEMO_TEXT],
    features: ["Taille unique", ...toComplete],
    price: 9000,
    compareAtPrice: 11000,
    images: [],
    category: "accessoires",
    sizes: [],
    colors: [FOREST, BLACK],
    stock: 6,
    published: true,
    onSale: true,
    createdAt: "2026-07-01",
    isDemo: true,
  },
];
