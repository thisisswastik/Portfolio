# Swastik Aryan — portfolio

Personal portfolio site. Dark, cinematic layout with an orange accent, a live particle swarm in the hero, and a numbered work list. Every fact on the page comes from the resume or the repos it links to.

Live: https://portfolio-snowy-psi-65.vercel.app

## Stack

- React 18 + Vite 5
- Tailwind CSS 3
- framer-motion for the reveal animations
- Fonts (Anton, Inter, JetBrains Mono) self-hosted through `src/styles/fonts.css`

## Structure

```
index.html            entry
src/main.jsx          React root
src/App.jsx           page shell
src/components/       Nav, Hero, Marquee, CursorSwarm, RobotSwarm, Work, Sections, Contact, Reveal, SectionHead, ui/
src/data/content.js   all copy and project facts live here
src/hooks/            pointer tracking for the hero swarm
src/styles/fonts.css  self-hosted @font-face rules
public/resume.pdf     the resume the site links to
```

## Run it

```
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview  # serve dist/
```

`npm run build` writes `dist/`, which is what Vercel deploys.

## Content

Edit `src/data/content.js`, not the components. It holds the hero copy, the project list, the section text and the contact links.
