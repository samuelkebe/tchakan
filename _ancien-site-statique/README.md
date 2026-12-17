# Tchakan

Site statique one-page développé avec HTML5, CSS3 et JavaScript natif.

## Structure du projet

```
tchakan/
├── index.html          # Page principale
├── css/
│   ├── styles.css      # Styles principaux avec variables CSS
│   └── fonts.css       # Configuration de la police Metropolis
├── js/
│   └── main.js         # JavaScript natif
├── assets/
│   └── fonts/          # Police Metropolis (fichiers .woff2 à ajouter)
├── vercel.json         # Configuration Vercel
└── package.json        # Métadonnées du projet
```

## Développement local

### Option 1: Python http.server
```bash
python -m http.server 8000
```
Puis ouvrir http://localhost:8000

### Option 2: Node.js npx serve
```bash
npx serve .
```
Puis ouvrir l'URL affichée dans le terminal

### Option 3: VS Code Live Server
Installer l'extension "Live Server" et cliquer sur "Go Live"

## Police Metropolis

Ajoutez les fichiers de police Metropolis dans le dossier `assets/fonts/`:
- Metropolis-Regular.woff2
- Metropolis-Medium.woff2
- Metropolis-SemiBold.woff2
- Metropolis-Bold.woff2

Téléchargez la police depuis: https://github.com/chrismsimpson/Metropolis

## Déploiement sur Vercel

Le fichier `vercel.json` est déjà configuré. Pour déployer:

1. Installer Vercel CLI: `npm i -g vercel`
2. Lancer: `vercel`

## Technologies

- HTML5
- CSS3 (avec variables CSS pour la charte graphique)
- JavaScript natif (sans framework)
- Police Metropolis (woff2)
