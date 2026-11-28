# Portfolio — Yannick-Messayèm Salamy

Site d'une page, statique (HTML, CSS, JavaScript), sans build. Il est indépendant de l'application Kliiine.

## Structure

- `index.html` : la page
- `css/style.css` : le design (thème nuit et bleu électrique)
- `js/data.js` : **tout le contenu** (textes, compétences, créations, parcours) — c'est le fichier à modifier
- `js/sound.js` : les sons d'interface, générés en direct (aucun fichier audio)
- `js/app.js` : animations, panneaux des compétences, visionneuse
- `media/` : images (WebP), vidéos (MP4 compressées) et miniatures
- `fonts/` : polices Anton et Inter, hébergées avec le site

## Ajouter une création

1. Déposer le fichier dans `media/design/` (visuel), `media/cm/` (post réseaux sociaux) ou `media/videos/`.
2. L'ajouter dans `js/data.js`, dans le bloc de la compétence concernée.

Les vidéos lourdes restent sur Google Drive : elles sont lues depuis le dossier « BY ME », qui doit rester
partagé en « Tous les utilisateurs disposant du lien ».

## Voir le site en local

```bash
npx serve portfolio
```

## Mise en ligne (Netlify)

- **Le plus simple** : glisser le dossier `portfolio` sur https://app.netlify.com/drop
- **Avec mises à jour automatiques** : relier le dépôt GitHub à Netlify et indiquer `portfolio` comme dossier de base
  (`netlify.toml` contient déjà la configuration).
