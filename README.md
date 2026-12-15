# Yassine Chmirrou · Ingénieur IA et Big Data à Nancy

[Portfolio en français](https://yassine1mac.github.io/portfolio-yassine/?lang=fr) · [English portfolio](https://yassine1mac.github.io/portfolio-yassine/) · [LinkedIn](https://www.linkedin.com/in/yassinechmirrou) · [GitHub](https://github.com/yassine1mac)

Diplômé de l’ENSA Tétouan en 2026, je poursuis un Master 2 en intelligence artificielle, vision et robotique à l’Université de Lorraine, à Nancy. Mes projets explorent deux façons de rendre les données agricoles accessibles. AgriMind transforme des questions en requêtes SQL. Fala7Bot recherche des passages dans des documents pour construire ses réponses.

## AI & Robotics Research Lab

Portfolio interactif bilingue consacré à l’intelligence artificielle, au Big Data et à la robotique. Les études de cas s’appuient sur les descriptions professionnelles du dépôt. Les expériences du laboratoire sont des simulations pédagogiques locales.

## Démarrage

Utiliser Node.js 22 et npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

[Accueil anglais](http://127.0.0.1:5173/portfolio-yassine/) · [Laboratoire français](http://127.0.0.1:5173/portfolio-yassine/?lang=fr#lab)

## Expériences

- **Navigation** — choisir une cible sur la carte de 12 × 8 cases. Le mode Obstacles modifie la carte en temps réel. Au clavier, utiliser les flèches et Entrée. A* minimise le nombre de pas avec quatre voisins et une heuristique de Manhattan. Les 48 rayons s’arrêtent au premier obstacle ou au bord. Le compteur affiche les impacts sur les obstacles. La carte est connue du planificateur. Le LiDAR virtuel illustre la perception indépendamment du matériel Thymio.
- **Bras articulé** — faire pivoter la caméra et régler le coude. Le poignet compense les deux rotations pour stabiliser la pince.
- **Réseau neuronal** — explorer cinq couches en 3D et régler la vitesse des impulsions. Le modèle illustre la propagation sans inférence entraînée.
- **Computer Vision** — parcourir 120 images synthétiques avec deux identifiants, deux cadres et 28 points clés. Aucun accès caméra.
- **Pepper** — schéma animé d’interaction humain-robot.

## Maintenance

React 18 et Vite servent la page sous `/portfolio-yassine/`. Les contenus bilingues se trouvent dans `src/App.jsx`, `src/translations.js` et les composants du laboratoire. Les CV sont `public/cv-fr.pdf` et `public/cv-en.pdf`. Le visuel social local est `public/og-image.png`.

Les géométries du robot et du bras sont des créations procédurales locales dans `src/android.js` et `src/Scenes.jsx`. Aucun modèle GLB externe ni service 3D distant. Les schémas de Pepper et Thymio sont des illustrations originales. Three.js, React Three Fiber, Drei et Framer Motion sont sous licence MIT. Space Grotesk, Inter et JetBrains Mono sont distribuées via Fontsource sous licence OFL 1.1.

Les scènes 3D sont chargées à la demande. Le rendu s’arrête hors champ. En mode mouvement réduit, sans WebGL 2 ou avec quatre processeurs logiques ou moins, le buste utilise `public/android.png` et les scènes utilisent des SVG statiques. La navigation reste disponible pas à pas en mode mouvement réduit.

## Vérification

```sh
node --test scripts/path.test.mjs
node check.mjs
npm run build
npm run preview
```

Le contrôle Playwright nécessite Chrome et le serveur de développement sur le port 5173. Il vérifie les interactions, les ancres, les PDF, la console et les largeurs de 320 à 1440 px. Les captures sont enregistrées dans /tmp. Pour régénérer le rendu de secours du buste, utiliser `node check.mjs --capture`.

Le build produit `dist/`. Le workflow GitHub Pages existant publie sur la branche gh-pages après un push sur main ou un déclenchement manuel. Le build local reste indépendant du déploiement.

### Visuels Titanium Intelligence

La galerie utilise les interfaces locales d’AgriMind et ReviewSense avec des données fictives, deux captures des simulations du laboratoire et quatre schémas fonctionnels bilingues. Les captures sont dans `public/projects/`. La main robotique de contact a été générée avec OpenAI ImageGen pour ce portfolio. Les visuels locaux de `public/titanium/` sont chargés à la demande.
