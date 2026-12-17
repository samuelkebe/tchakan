export type CategorySlug = "casquettes" | "t-shirts" | "hoodies" | "accessoires";

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  /** Chemin d'une photo dans /public, ou null pour le visuel de remplacement. */
  image: string | null;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export type ProductBadge = "nouveau" | "edition-limitee";

export interface Product {
  id: string;
  name: string;
  slug: string;
  /** Accroche courte affichée sous le prix. */
  description: string;
  /** Description détaillée (paragraphes). */
  longDescription: string[];
  /** Caractéristiques sous forme de liste. */
  features: string[];
  /** Prix de vente en FCFA. */
  price: number;
  /** Ancien prix en FCFA : sa présence active l'affichage promotionnel. */
  compareAtPrice?: number;
  /** Chemins des photos dans /public. Tableau vide = visuel de remplacement. */
  images: string[];
  category: CategorySlug;
  /** Tableau vide = taille unique. */
  sizes: string[];
  /** Tableau vide = couleur unique. */
  colors: ProductColor[];
  stock: number;
  /** Statut de publication : un produit non publié n'apparaît nulle part. */
  published: boolean;
  /** Statut promotionnel. */
  onSale: boolean;
  badge?: ProductBadge;
  /** Date d'ajout (ISO), utilisée pour le tri « Nouveautés ». */
  createdAt: string;
  /** true = donnée de démonstration à remplacer. */
  isDemo: boolean;
}
