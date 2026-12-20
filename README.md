# Rakshit Peshne — Developer Portfolio

Personal developer portfolio for **Rakshit Peshne** (Python Developer | AI/ML & Data Science Enthusiast), built with React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS + Kanit Google Font (weights 300–900)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── profile.webp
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
│   │   ├── Education.tsx
│   │   ├── FadeIn.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── Services.tsx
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

## Deploying to Vercel & Connecting GitHub

1. **Initialize and push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/Rakshit212/<your-repo-name>.git
   git push -u origin main
   ```
2. **Import into Vercel**
   - Sign in at [vercel.com](https://vercel.com) with your GitHub account.
   - Click **Add New... → Project** and select your GitHub repository.
   - Vercel automatically detects **Vite** via `vercel.json`:
     - Build Command: `npm run build`
     - Output Directory: `dist`
   - Click **Deploy**.
3. **Automatic Updates**
   - Every future `git push` to `main` triggers an automatic production rebuild on Vercel.
