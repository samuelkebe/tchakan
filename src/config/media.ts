/**
 * VISUELS DE CAMPAGNE
 * -------------------
 * Déposez les photos de la marque dans /public/images/campagne puis indiquez leur
 * chemin ici (ex. "/images/campagne/hero.jpg"). Tant qu'une valeur vaut null,
 * le site affiche une composition graphique TCHAKAN clairement signalée
 * « Photo à venir » : aucune photo n'est inventée.
 */

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const media = {
  hero: null as string | null,
  identity: null as string | null,
  campaign: null as string | null,
  storyHero: null as string | null,
  storyRoots: null as string | null,
  storyVision: null as string | null,

  /**
   * Photos officielles TCHAKAN affichées dans la page Galerie (/public/images/galerie).
   * Pour en ajouter une : déposer le fichier puis ajouter une entrée (largeur/hauteur en pixels).
   */
  community: [
    {
      src: "/images/galerie/hoodie-identity-face.jpg",
      alt: "Hoodie écru TCHAKAN Identity porté de face",
      caption: "Hoodie TCHAKAN Identity",
      width: 1715,
      height: 2048,
    },
    {
      src: "/images/galerie/tshirt-rose-femme.jpg",
      alt: "T-shirt rose délavé avec logo TCHAKAN, porté avec un cycliste noir",
      caption: "T-shirt TCHAKAN rose",
      width: 1494,
      height: 2048,
    },
    {
      src: "/images/galerie/hoodie-identity-senoufo.jpg",
      alt: "Hoodie écru TCHAKAN Identity, face et dos illustré du masque Sénoufo",
      caption: "Hoodie Identity — dos Sénoufo",
      width: 2048,
      height: 1365,
    },
    {
      src: "/images/galerie/tshirt-vert-femme.jpg",
      alt: "T-shirt vert d'eau délavé avec logo TCHAKAN",
      caption: "T-shirt TCHAKAN vert d'eau",
      width: 1593,
      height: 2048,
    },
    {
      src: "/images/galerie/tshirt-rose-homme-1.jpg",
      alt: "T-shirt rose délavé TCHAKAN porté avec un pantalon noir et un tote bag",
      caption: "T-shirt TCHAKAN rose",
      width: 1495,
      height: 2048,
    },
    {
      src: "/images/galerie/hoodie-identity-baoule-dos.jpg",
      alt: "Dos du hoodie écru TCHAKAN illustré du masque Baoulé",
      caption: "Hoodie Identity — dos Baoulé",
      width: 1148,
      height: 1371,
    },
    {
      src: "/images/galerie/tshirt-rose-homme-2.jpg",
      alt: "T-shirt rose délavé TCHAKAN, look complet",
      caption: "T-shirt TCHAKAN rose",
      width: 1495,
      height: 2048,
    },
  ] as GalleryPhoto[],
};
