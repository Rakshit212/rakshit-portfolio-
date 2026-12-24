# Rakshit Peshne — Interactive 3D Developer Portfolio

Immersive 3D personal portfolio for **Rakshit Peshne** (`Python Developer | AI/ML | Data Science`), built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Three.js**, **React Three Fiber**, **@react-three/drei**, and **Lucide React**.

## Highlights

- **Interactive Three.js WebGL Environment**: Floating metallic spheres, abstract torus knot sculpture, translucent glass polyhedra, orbital rings, glowing particle atmosphere, mouse-responsive camera rig, and scroll-controlled 3D motion (lazy-loaded on desktop with lightweight CSS fallback on mobile and `prefers-reduced-motion`).
- **Evolving Dynamic Palette**: Background gradients and Three.js point lighting smoothly transition across sections (deep midnight purple & electric blue -> midnight blue & violet -> dark graphite & cyan -> deep indigo & electric blue -> dark purple & neon cyan).
- **Editorial 3D Portrait Stage**: Custom blazer-and-glasses portrait ([rakshit-3d-portrait.webp](public/images/rakshit-3d-portrait.webp)) with mouse-driven 3D tilt, orbiting neon rings, floating glass badges, and volumetric rim glow.
- **Resume & Verified Credentials**: Downloads your actual resume PDF (`public/Rakshit_Peshne_Resume.pdf`) and showcases verified projects (`FedMed`, `RAG-Based AI Teaching Assistant`, `ML Learning Sandbox`), Education timeline, and Certifications.

## Local Development

```powershell
npm.cmd install
npm.cmd run dev
```

## Production Build

```powershell
npm.cmd run build
npm.cmd run preview
```

## Deploying to Vercel

Preconfigured via `vercel.json` (`npm run build`, output directory `dist`). Import `Rakshit212/rakshit-portfolio-` at https://vercel.com/new or run `vercel.cmd login` followed by `vercel.cmd --prod`.
