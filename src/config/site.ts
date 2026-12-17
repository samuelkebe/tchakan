/**
 * PARAMÈTRES DE LA BOUTIQUE TCHAKAN
 * ---------------------------------
 * Tout ce qui est propre à la marque et susceptible d'évoluer se règle ici.
 * Les valeurs marquées « À COMPLÉTER » doivent être renseignées par TCHAKAN :
 * aucune coordonnée, aucun tarif de livraison ni aucune politique commerciale
 * n'a été inventé.
 */

export const siteConfig = {
  name: "TCHAKAN",
  shortDescription:
    "Streetwear qui célèbre l'identité, la culture et l'authenticité. Casquettes, t-shirts, hoodies et accessoires.",
  signature: "Tchakan, c'est plus qu'un vêtement, c'est une vibe, un état d'esprit.",
  motto: "FORCE. AUTHENTICITÉ. IDENTITÉ.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "fr_FR",

  /**
   * Numéro WhatsApp de la boutique, au format international sans « + » ni espaces.
   * Numéro de TCHAKAN : +225 07 87 44 92 52. Peut être remplacé via NEXT_PUBLIC_WHATSAPP_NUMBER.
   */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2250787449252").replace(/\D/g, ""),
  /** Numéro affiché aux visiteurs. */
  whatsappDisplay: "+225 07 87 44 92 52",

  currency: { label: "FCFA", iso: "XOF" },

  /** Messages de la barre d'annonce : modifiables librement. */
  announcements: [
    "Nouvelle collection disponible",
    "Commande simple et rapide sur WhatsApp",
    "Livraison : modalités confirmées sur WhatsApp selon votre ville",
  ],

  social: {
    tiktok: "https://www.tiktok.com/@tchakanbyellysha",
    tiktokHandle: "@tchakanbyellysha",
    // À COMPLÉTER : laisser vide pour masquer le lien.
    instagram: "",
    facebook: "https://www.facebook.com/tchakanbyellyshacollection",
    /** Chaîne WhatsApp (actualités, nouveautés, drops). */
    whatsappChannel: "https://www.whatsapp.com/channel/0029VbBFrDZBPzjfsjoT791C",
  },

  /**
   * GALERIE RÉSEAUX SOCIAUX (page /galerie)
   * Publications intégrées telles quelles depuis les comptes officiels :
   * il suffit d'ajouter l'URL d'une photo ou d'une publication Facebook ici.
   */
  facebookPosts: [
    "https://www.facebook.com/photo.php?fbid=1419154343724945&set=pb.100068911786524.-2207520000&type=3",
    "https://www.facebook.com/photo.php?fbid=1135592332081149&set=pb.100068911786524.-2207520000&type=3",
  ] as string[],

  /** E-mail de contact. À COMPLÉTER (laisser vide pour le masquer). */
  email: "",

  /**
   * Identifiants des vidéos TikTok à afficher dans la section Communauté.
   * L'identifiant est le nombre à la fin de l'URL d'une vidéo :
   * https://www.tiktok.com/@tchakanbyellysha/video/7300000000000000000 → "7300000000000000000"
   */
  tiktokVideoIds: [] as string[],

  /** Affiche un badge « Démo » sur les produits de démonstration. Passer à false en production. */
  showDemoBadges: true,
} as const;

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/boutique", label: "Boutique" },
  { href: "/collections", label: "Collections" },
  { href: "/identites", label: "Nos identités" },
  { href: "/galerie", label: "Galerie" },
  { href: "/notre-histoire", label: "Notre histoire" },
  { href: "/contact", label: "Contact" },
] as const;

export const infoLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/livraison-retours", label: "Livraison et retours" },
  { href: "/guide-des-tailles", label: "Guide des tailles" },
  { href: "/cgv", label: "Conditions générales de vente" },
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Politique de confidentialité" },
] as const;
