/**
 * TCHAKAN — IDENTITY COLLECTION
 * Modèle de données d'une identité culturelle. Toute information culturelle doit être sourcée :
 * un champ inconnu reste à `null` (il s'affiche alors comme « à compléter »), il n'est jamais deviné.
 */

export type LanguageFamily = "Mandé" | "Krou" | "Akan" | "Kwa lagunaire" | "Gur" | "Atlantique";

export interface IdentitySource {
  label: string;
  url: string;
}

/** Symbole ou motif documenté comme propre à ce peuple (jamais un motif générique). */
export interface IdentitySymbol {
  name: string;
  meaning: string;
  source: string;
}

/** Objet culturel au centre de la composition. */
export interface CentralElement {
  name: string;
  description: string;
  /** Précaution d'usage : objet sacré, initiatique, à ne pas utiliser comme simple décor… */
  caution: string | null;
  source: string;
}

/**
 * Visuel central (photo détourée ou illustration). À fournir par la marque :
 * chaque visuel doit avoir une provenance, un crédit, une licence et ses restrictions éventuelles.
 */
export interface IdentityVisual {
  src: string;
  alt: string;
  credit: string;
  license: string;
  sourceUrl: string;
  restrictions?: string;
}

/** Couleurs de la composition (choix graphique TCHAKAN, sans valeur culturelle revendiquée). */
export interface IdentityPalette {
  /** Fond */
  bg: string;
  /** Typographie principale (grand nom) */
  title: string;
  /** Texte courant */
  text: string;
  /** Ornements, halo */
  accent: string;
}

/** Remarque de vérification d'une affirmation du texte imprimé. */
export interface PrintReview {
  status: "vérifié" | "non vérifié" | "à corriger";
  claim: string;
  note: string;
  source?: string;
}

/** Print TCHAKAN existant (hoodie de la collection) pour ce peuple. */
export interface IdentityPrint {
  /** Photo du hoodie (face + dos) */
  src: string;
  /** Publication d'origine */
  sourceUrl: string;
  /** Objet central tel qu'il apparaît sur le print */
  objectName: string;
  /** Transcription fidèle du texte imprimé, paragraphe par paragraphe */
  text: string[];
  /** Vérification documentaire du texte (vide tant qu'elle n'est pas faite) */
  review: PrintReview[];
}

export interface CulturalIdentity {
  slug: string;
  /** Nom d'affichage, avec accents (ex. « Sénoufo »). */
  name: string;
  altNames: string[];
  family: LanguageFamily;
  familyNote: string | null;
  regions: string | null;
  presentation: string | null;
  arts: string | null;
  centralElement: CentralElement | null;
  symbols: IdentitySymbol[];
  sources: IdentitySource[];
  /** Niveau de confiance de la documentation réunie. */
  confidence: "élevée" | "moyenne" | "faible";
  notes: string | null;
  palette: IdentityPalette;
  /** null tant que le visuel n'est pas fourni : la composition affiche un emplacement identifié. */
  visual: IdentityVisual | null;
  /** Print TCHAKAN existant, s'il y en a un. */
  print?: IdentityPrint | null;
}
