# Rakshit Peshne — Developer Portfolio

Personal developer portfolio for **Rakshit Peshne** (`Python Developer | AI/ML Enthusiast`), built with React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS + Kanit Google Font (weights 300–900)
- **Motion & Interactions:** Framer Motion (character reveal, magnetic buttons, 3D tilt cards, sticky scaling project stack, scroll parallax, spring progress bar, desktop custom cursor, `prefers-reduced-motion` support)
- **Icons:** Lucide React

## Project Structure

```text
├── public/
│   ├── Rakshit_Peshne_Resume.pdf
│   ├── favicon.svg
│   └── images/
│       ├── profile.webp
│       ├── rakshit-professional.webp
│       ├── project-fedmed.svg
│       ├── project-ml-sandbox.svg
│       └── project-rag.svg
├── src/
│   ├── assets/
│   │   └── grid-pattern.svg
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── Education.tsx
│   │   ├── FadeIn.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Interests.tsx
│   │   ├── MotionPrimitives.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production Build

```bash
npm.cmd run build
npm.cmd run preview
```

## Deploying to Vercel & GitHub

Push updates to `origin/main` (`https://github.com/Rakshit212/rakshit-portfolio-.git`) and import the repository in [vercel.com](https://vercel.com) using the Vite preset (`npm run build`, output directory `dist`).
