# Portfolio 2027 · Yassine Chmirrou

Personal site of an AI, Big Data & Robotics engineer: projects, experience, robotics work in progress and contact.
**Live:** [yassine1mac.github.io/portfolio-yassine](https://yassine1mac.github.io/portfolio-yassine/)


## Highlights

- Bilingual content (English / French) with a language toggle; all copy lives in `src/translations.js`
- Sections: About, Projects, Robotics & Autonomous Systems, Experience, Education, Skills, Certifications, Contact
- Light and dark themes, animated particle background, interactive Text-to-SQL terminal in the hero
- Sections are code-split and loaded lazily

## Stack

React 18 · Vite 6 · Tailwind CSS · Framer Motion · tsParticles · GitHub Actions → GitHub Pages

## Run locally

Requires Node.js 18+.

```bash
git clone https://github.com/yassine1mac/portfolio-yassine.git
cd portfolio-yassine
npm ci
npm run dev        # http://localhost:5173/portfolio-yassine/
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Deployment

Every push to `main` runs [`.github/workflows`](.github/workflows): `npm ci`, `npm run build`, then publishes `dist/` to the `gh-pages` branch. The Vite `base` is `/portfolio-yassine/`, matching the GitHub Pages path.

## Structure

```
src/
  App.jsx              page layout and lazy-loaded sections
  translations.js      all EN / FR text
  components/          one component per section (Hero, Projects, Robotics, Experience, ...)
  hooks/               scroll-reveal and typewriter hooks
public/                images, CV (cv.pdf), favicons
```

---

© Yassine Chmirrou. Content, CV and images are not licensed for reuse.
