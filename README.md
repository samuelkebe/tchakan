# TCHAKAN — Boutique e-commerce

Boutique streetwear TCHAKAN : catalogue, panier persistant et commande finalisée sur **WhatsApp** (aucun paiement en ligne).

Stack : Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion, Lucide.

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis renseigner le numéro WhatsApp
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## À configurer avant la mise en ligne

| Quoi | Où |
| --- | --- |
| Numéro WhatsApp (déjà réglé : +225 07 87 44 92 52) | `src/config/site.ts`, ou `.env.local` → `NEXT_PUBLIC_WHATSAPP_NUMBER` pour le remplacer |
| URL du site (SEO, sitemap) | `.env.local` → `NEXT_PUBLIC_SITE_URL` |
| Messages de la barre d'annonce, réseaux sociaux, e-mail, vidéos TikTok | `src/config/site.ts` |
| Badge « Démo » sur les produits | `src/config/site.ts` → `showDemoBadges: false` |
| Photos de campagne (hero, identité, campagne, histoire, looks communauté) | `public/images/campagne/` + `src/config/media.ts` |
| Catalogue réel (produits, prix, stocks, tailles, couleurs, photos) | `src/data/products.ts` + `public/images/produits/` |
| Photos des catégories | `src/data/categories.ts` |
| Guide des tailles (mesures) | `src/app/guide-des-tailles/page.tsx` |
| Livraison, CGV, mentions légales, confidentialité | pages dans `src/app/…` (encadrés « À compléter ») |

Tant qu'une photo n'est pas fournie, le site affiche une composition graphique signalée « Photo à venir ». **Aucun produit, prix, coordonnée ni politique commerciale n'a été inventé** : le catalogue fourni est une démonstration (`isDemo: true`).

### Galerie réseaux sociaux (`/galerie`)

- **TikTok** : le flux officiel du profil @tchakanbyellysha est intégré (accueil et galerie) et se met à jour automatiquement.
- **Facebook** : Facebook bloque l'intégration des photos de page, donc la galerie affiche des cartes-liens vers chaque photo. Ajoute des URL dans `facebookPosts` (`src/config/site.ts`).
- **Photos hébergées sur le site** : dépose-les dans `public/images/campagne/` et liste-les dans `media.community` (`src/config/media.ts`). Elles s'affichent dans la galerie.

### Ajouter une vidéo TikTok précise

Copier l'identifiant numérique à la fin de l'URL de la vidéo (`…/video/7300000000000000000`) dans `tiktokVideoIds` (`src/config/site.ts`). Les vidéos se chargent au clic.

## Docker (environnement local)

`docker-compose.yml` lance trois conteneurs :

| Service | Port | Rôle |
|---|---|---|
| `db` | 5432 | PostgreSQL 17, base **`tchakan_db`** (utilisateur/mot de passe `tchakan`/`tchakan`) |
| `backend` | 8080 | API Java ; Flyway crée les tables au démarrage |
| `frontend` | 3000 | Site Next.js |

```bash
docker compose up -d --build   # tout démarrer
docker compose up -d db        # la base seule (API lancée via mvnw, site via npm run dev)
docker compose logs -f backend # suivre les logs de l'API
docker compose down            # arrêter (les données restent)
docker compose down -v         # arrêter et effacer la base
```

Les valeurs (ports, identifiants, admin initial…) se surchargent dans un fichier `.env` à la racine (voir `.env.example`).

### Site ↔ API

Avec `TCHAKAN_API_URL` (ex. `http://localhost:8080`), le site lit le catalogue dans l'API
(`/api/v1/public/categories` et `/products`, relus au plus toutes les 60 s) et enregistre chaque commande
(`POST /api/v1/public/orders`) avant d'ouvrir WhatsApp avec le numéro de commande. Sans cette variable,
il garde le catalogue de démonstration de `src/data` (déploiement Vercel actuel).

```bash
docker compose up -d db backend   # base + API
npm run seed                      # charge le catalogue de démonstration dans l'API (admin du .env)
npm run dev                       # site sur http://localhost:3000, avec TCHAKAN_API_URL=http://localhost:8080 dans .env
```

Les couleurs saisies dans le back-office prennent leur teinte dans `src/lib/colors.ts`.

## Déploiement (CI/CD)

- **CD — Vercel** : le projet Vercel `tchakan` est relié au dépôt GitHub. Chaque push sur `main` est déployé en production automatiquement ; chaque autre branche ou pull request obtient une URL de prévisualisation. Si le build échoue, la version en ligne reste inchangée.
- **CI — GitHub Actions** (`.github/workflows/ci.yml`) : à chaque push sur `main` et à chaque pull request, vérification des types (`npm run lint`) puis build (`npm run build`). Résultat dans l'onglet **Actions** du dépôt.
- **Maintenance pendant le déploiement** (`.github/workflows/maintenance.yml` + `src/proxy.ts`) : au push sur `main`, l'interrupteur `maintenance` de l'Edge Config Vercel `tchakan-maintenance` passe à `true` et toutes les pages affichent « En cours de maintenance » (`src/app/maintenance/`). Il repasse à `false` dès que Vercel a fini (même en cas d'échec). Nécessite le secret GitHub `VERCEL_TOKEN`. Pour une maintenance manuelle : Vercel → Storage → Edge Config → `tchakan-maintenance` → `maintenance` à `true` (puis `false`).
- Variables d'environnement de production (`NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_SITE_URL`) : à définir dans Vercel → Settings → Environment Variables.

## Parcours de commande

1. Fiche produit : choix de la couleur, de la taille (obligatoire si applicable) et de la quantité.
2. « Ajouter au panier » ouvre le panier, et « Commander sur WhatsApp » mène à la page `/commande`.
3. Panier : quantités, suppression, sous-total, total estimé. Il est conservé dans `localStorage` (clé `tchakan-cart-v1`) et les prix sont toujours relus dans le catalogue.
4. `/commande` : nom, téléphone, ville, quartier, adresse, informations complémentaires, puis une case de confirmation obligatoire.
5. Le message structuré est généré (`src/lib/whatsapp.ts`) et WhatsApp s'ouvre via `https://wa.me/NUMERO?text=MESSAGE_ENCODE`.
6. Le site précise que la commande **n'est pas confirmée** tant que l'équipe ne l'a pas validée sur WhatsApp.

La newsletter et le formulaire de contact passent aussi par WhatsApp, faute de service e-mail branché (voir les commentaires dans `src/components/home/Newsletter.tsx`).

## Structure

```
src/
├── app/                  pages (accueil, boutique, fiche produit, commande, histoire, pages d'aide, sitemap, robots)
├── components/
│   ├── layout/           Navbar, AnnouncementBar, SearchOverlay, Footer, WhatsAppButton
│   ├── home/             HeroSection, IdentitySection, CollectionSection, CommunitySection, Newsletter…
│   ├── shop/             ProductCard, ProductGrid, ShopView (filtres, tri, recherche, « voir plus »)
│   ├── product/          ProductDetails (galerie, variantes, accordéons)
│   ├── cart/             CartDrawer, CheckoutForm, QuantityInput, CartToast
│   └── ui/               Visual (photo ou visuel provisoire), Brand (logo, traits manuscrits), Reveal…
├── config/               site.ts (paramètres), media.ts (photos de campagne)
├── context/              CartContext (panier + localStorage)
├── data/                 types, products (démo), categories
└── lib/                  catalog (accès aux données), whatsapp (message + lien), format
```

**Back-office futur :** seul `src/lib/catalog.ts` lit les données. Pour brancher un CMS ou une API, il suffit de remplacer ces fonctions.

## Identité visuelle

- Titres : **Permanent Marker** (lettering au feutre et au pinceau), réservé aux titres et aux courtes annotations.
- Textes et interface : **Space Grotesk**.
- Palette : vert forêt `#245B37`, vert naturel `#397A45`, sauge `#A8BD8C`, vert clair `#D6E4BE`, blanc cassé `#F7F5ED`, noir `#171A17` (voir `src/app/globals.css`).

L'ancien site statique de départ est archivé dans `_ancien-site-statique/`.
