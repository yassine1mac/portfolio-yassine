# Yassine Chmirrou — AI, Big Data & Robotics

Portfolio bilingue sous React 18, Vite et Three.js. La page présente les projets industriels et freelance, les travaux personnels et les apprentissages en robotique à l’Université de Lorraine.

## Développement

Utiliser Node.js 22 et npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Ouvrir [la version anglaise](http://127.0.0.1:5173/portfolio-yassine/) ou [la version française](http://127.0.0.1:5173/portfolio-yassine/?lang=fr).

## Contrôles

Avec le serveur sur le port 5173 et Google Chrome installé, lancer `node check.mjs`. Playwright ouvre les fiches et les vues du laboratoire, alterne les langues, vérifie le PDF, les ancres et les débordements horizontaux à 320, 390, 900 et 1440 pixels. Les captures sont écrites dans /tmp. Les profils externes ne sont pas testés.

```sh
npm run build
npm run preview
```

Le build statique est généré dans `dist/`. Le chemin GitHub Pages est défini dans `vite.config.js`. Le workflow existant publie sur la branche gh-pages après un push sur main ou un déclenchement manuel.

## Contenu et rendu

- `src/App.jsx` contient la navigation, le profil, les fiches et le laboratoire. Les descriptions et les expériences bilingues proviennent de `src/translations.js`.
- `src/android.js` crée le buste original par géométrie procédurale. Le module WebGL 2 est importé à la demande. Le rendu est suspendu hors écran et la densité de pixels plafonnée à 1,6.
- `public/android.png` prend le relais en mode mouvement réduit, en économie de données, avec quatre processeurs logiques ou moins ou sans WebGL 2. Régénérer ce fichier avec `node check.mjs --capture` après modification du modèle.
- `src/Diagram.jsx` illustre les concepts en SVG. Les trajectoires, rayons LiDAR et détections sont simulés. Ils ne représentent pas des mesures expérimentales.
- Remplacer `public/profile-yassine.jpg` et `public/cv.pdf` pour actualiser les documents. La police Manrope est servie localement via Fontsource.
