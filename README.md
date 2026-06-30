# SADEK OS Landing Page

A production-ready, responsive landing page for SADEK OS—an AI-powered trading operating system.

## Live website

[View SADEK OS](https://sadekzoro1995.github.io/sadek-os-landing/)

## Stack

- React 19
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The optimized site is generated in `dist/`.

## Project structure

```text
src/
├── components/
│   ├── ArchitectureDiagram.jsx
│   ├── DashboardMockup.jsx
│   ├── FeatureCard.jsx
│   ├── Features.jsx
│   ├── FinalCTA.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── LogoMark.jsx
│   ├── Navbar.jsx
│   ├── ProblemSection.jsx
│   ├── Roadmap.jsx
│   ├── Safety.jsx
│   └── SectionHeading.jsx
├── data/
│   └── siteData.js
├── App.jsx
├── index.css
└── main.jsx
```

Content-heavy modules, features, architecture stages, and roadmap entries live in `src/data/siteData.js` so they can be updated without changing component structure.

## Before launch

- Replace the placeholder GitHub URLs.
- Replace the early-access email address if needed.
- Add analytics and a privacy policy only if the deployed product requires them.

SADEK OS is experimental software and does not provide financial advice.
