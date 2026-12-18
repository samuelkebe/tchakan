/** Formes JSON renvoyées par l'API Java (backend/), telles qu'elles sortent des contrôleurs. */

export interface Audited {
  id: number;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface Category extends Audited {
  name: string;
  slug: string;
  description: string | null;
  active: boolean;
}

export interface Variant extends Audited {
  productId: number;
  productName: string;
  productPrice: number;
  size: string | null;
  color: string | null;
  reference: string | null;
  priceOverride: number | null;
  available: boolean;
  label: string;
  effectivePrice: number;
}

export interface ProductImage extends Audited {
  productId: number;
  publicId: string;
  url: string;
  main: boolean;
  displayOrder: number;
}

export interface Product extends Audited {
  name: string;
  slug: string;
  description: string | null;
  price: number;
  category: Category | null;
  reference: string | null;
  available: boolean;
  variants: Variant[];
  images: ProductImage[];
}

export interface Stock extends Audited {
  variant: Variant;
  quantity: number;
  lowStockThreshold: number;
  reorderQuantity: number;
  lowStock: boolean;
  outOfStock: boolean;
}

export type MovementType = "IN" | "OUT" | "ADJUSTMENT" | "RETURN";

export interface StockMovement extends Audited {
  variant: Variant;
  type: MovementType;
  quantity: number;
  reason: string | null;
  orderReference: string | null;
  movementDate: string;
}

export interface Customer extends Audited {
  name: string;
  phone: string;
  email: string | null;
  address: string | null;
  district: string | null;
  city: string | null;
  country: string | null;
}

export type OrderStatus =
  | "PENDING_CONFIRMATION"
  | "CONFIRMED"
  | "PROCESSING"
  | "READY"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export interface OrderItem extends Audited {
  orderId: number;
  variant: Variant;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order extends Audited {
  orderNumber: string;
  customer: Customer;
  status: OrderStatus;
  totalAmount: number;
  customerNotes: string | null;
  adminNotes: string | null;
  orderDate: string;
  confirmedAt: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
  cancelledAt: string | null;
  cancellationReason: string | null;
  items: OrderItem[];
  stockReserved: boolean;
}

export interface User {
  id: number;
  login: string;
  email: string;
  nom: string;
  prenom: string;
  telephone: string | null;
  actif: boolean;
  verrouille: boolean;
  verrouilleJusquA: string | null;
  nbTentativesEchouees: number;
  dateDerniereConnexion: string | null;
  changementMotDePasseRequis: boolean;
  dateExpirationMotDePasse: string | null;
  profils: string[];
  fonctionnalites: string[];
  dateCreation: string | null;
  dateModification: string | null;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  changementMotDePasseRequis: boolean;
  joursAvantExpirationMotDePasse: number | null;
  pageAccueil: string | null;
  utilisateur: User;
}

export interface Feature {
  id: number;
  code: string;
  libelle: string;
  description: string | null;
  pageUrl: string | null;
  actif: boolean;
}

export interface AccountPolicy {
  id: number;
  libelle: string;
  reference: string;
  longueurMinimale: number;
  nbMajuscules: number;
  nbChiffres: number;
  nbCaracteresSpeciaux: number;
  nbTentativesMax: number;
  dureeVerrouillage: number;
  dureeValiditeJours: number;
  dureeAlerteJours: number;
}

export interface AccessProfile {
  id: number;
  code: string;
  libelle: string;
  description: string | null;
  statutActif: boolean;
  strategieCompte: AccountPolicy | null;
  fonctionnaliteAccueil: Feature | null;
  fonctionnalites: Feature[];
}

export type LogType = "ERREUR" | "ACCES" | "INFO";

export interface AccessLog {
  id: number;
  createdAt: string;
  libelle: string;
  auteur: string | null;
  description: string | null;
  fonctionnalite: Feature | null;
  type: LogType;
  adresseIp: string | null;
}

export interface Paged<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

/** Codes des fonctionnalités (droits) vérifiés par l'API. */
export type Permission =
  | "TABLEAU_DE_BORD"
  | "CONSULTER_PRODUITS"
  | "GERER_PRODUITS"
  | "SUPPRIMER_PRODUITS"
  | "CONSULTER_STOCK"
  | "GERER_STOCK"
  | "CONSULTER_CLIENTS"
  | "GERER_CLIENTS"
  | "SUPPRIMER_CLIENTS"
  | "CONSULTER_COMMANDES"
  | "GERER_COMMANDES"
  | "ANNULER_COMMANDES"
  | "GERER_UTILISATEURS"
  | "GERER_PROFILS"
  | "CONSULTER_JOURNAL";
