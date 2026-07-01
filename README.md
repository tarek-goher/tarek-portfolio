# Tarek Abdelkarim — 3D Portfolio

My personal portfolio website, built with React, React Three Fiber, Framer Motion, and Tailwind CSS.

Live: https://tarek-portfolio-five.vercel.app/

## Stack
- **React 19** + TypeScript
- **React Three Fiber** + Drei — 3D icosahedron in the hero
- **Framer Motion** — scroll-triggered animations throughout
- **Tailwind CSS v4** — utility styling
- **shadcn/ui** — accessible UI components
- **Wouter** — lightweight client-side routing

## Getting started

\`\`\`bash
# Install dependencies
npm install

# Start the dev server (http://localhost:3000)
npm run dev

# Type-check
npm run typecheck

# Build for production
npm run build

# Preview the production build
npm run preview
\`\`\`

## Project structure

| What to change | File |
|---|---|
| Name, bio, stats | `src/components/About.tsx` |
| Rotating taglines | `src/components/Hero.tsx` — `taglines` array |
| Skills list | `src/components/Skills.tsx` — `skills` array |
| Project cards | `src/components/Projects.tsx` — `projects` array |
| Contact email | `src/components/Contact.tsx` — `mailto:` link |
| Colour palette | `src/index.css` — `:root` and `.dark` CSS variables |

## Dark / light mode
Dark mode is the default. The toggle in the top-right corner switches modes and persists the choice in `localStorage`.

## 3D element
The hero uses a React Three Fiber `Canvas` with a wireframe icosahedron. The component automatically falls back to a CSS-animated orb in environments where WebGL is unavailable.

## About me
Full Stack Developer based in Cairo, Egypt. Reach me at taroka430@gmail.com.
