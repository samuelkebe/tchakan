import type { Category } from "./types";

/**
 * Textes d'accroche et visuels des catégories, par slug. La liste des catégories et leur nom
 * viennent de l'API (back-office) ; une catégorie absente d'ici s'affiche sans accroche.
 */
export const categoryPresentation: Record<string, Pick<Category, "tagline" | "description" | "image">> = {
  casquettes: {
    tagline: "Le détail qui signe le look",
    description: "Des casquettes qui portent le nom et l'énergie de TCHAKAN.",
    image: null,
  },
  "t-shirts": {
    tagline: "La base, avec du caractère",
    description: "Des t-shirts pour affirmer ton identité au quotidien.",
    image: null,
  },
  hoodies: {
    tagline: "La force, en couches",
    description: "Hoodies et sweats pour les jours où l'on veut se sentir solide.",
    image: null,
  },
  accessoires: {
    tagline: "La vibe jusqu'au bout",
    description: "Les accessoires qui complètent l'univers TCHAKAN.",
    image: null,
  },
};
