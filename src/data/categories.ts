import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "casquettes",
    name: "Casquettes",
    tagline: "Le détail qui signe le look",
    description: "Des casquettes qui portent le nom et l'énergie de TCHAKAN.",
    image: null,
  },
  {
    slug: "t-shirts",
    name: "T-shirts",
    tagline: "La base, avec du caractère",
    description: "Des t-shirts pour affirmer ton identité au quotidien.",
    image: null,
  },
  {
    slug: "hoodies",
    name: "Hoodies & sweats",
    tagline: "La force, en couches",
    description: "Hoodies et sweats pour les jours où l'on veut se sentir solide.",
    image: null,
  },
  {
    slug: "accessoires",
    name: "Accessoires",
    tagline: "La vibe jusqu'au bout",
    description: "Les accessoires qui complètent l'univers TCHAKAN.",
    image: null,
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
