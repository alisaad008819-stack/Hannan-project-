# A.Hannan.Production — 3D & Motion Graphics Website (v2)

Luxury cinematic creative media & production agency website built with **React**, **TypeScript**, **Three.js**, **React Three Fiber**, **Drei**, **GSAP + ScrollTrigger**, **Vite**, and **Tailwind CSS**.

## What’s Upgraded in v2
- **Hero 3D A.H.P Metallic Emblem** (`src/components/three/HeroEmblemScene.tsx`) with brushed gold/chrome materials, orbital gimbal rings, floating gold sparkles, pointer parallax, and mobile optimization.
- **Interactive 3D Cinema Camera Lens** (`src/components/three/CinemaLensScene.tsx`) featuring a matte barrel, brass focus ring, optical glass lens element, and animated aperture ring.
- **GSAP + ScrollTrigger Storytelling** (`src/hooks/useMotion.ts`) with hero parallax, staggered editorial reveals, and `prefers-reduced-motion` support.
- **3D Perspective Tilt Cards** (`src/components/TiltCard.tsx`) with cursor-tracking warm gold border sheen across services and portfolio grids.
- **Full-Screen Cinema Modal** (`src/components/PortfolioModal.tsx`) with fullscreen toggle and keyboard `Escape` support.

## Getting Started

1. Open this folder in **Visual Studio Code**.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run locally:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Configuration
- Update brand details, contact links, testimonials, and published video reels in `src/data/siteData.ts`.
- Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to connect live inquiry submissions.
