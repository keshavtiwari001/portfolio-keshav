# MERN Portfolio — React + TypeScript + Tailwind CSS

A migration of the original static `index.html` cyberpunk/terminal-themed
portfolio into a modular React + TypeScript + Tailwind CSS application.

## Setup

```bash
npm install
npm run dev      # start local dev server (Vite)
npm run build    # type-check and produce a production build
```

## Project structure

```
src/
  main.tsx              # React entry point
  App.tsx                # composes all sections
  index.css              # Tailwind directives + the few rules Tailwind can't express
  types/index.ts          # shared TypeScript interfaces
  utils/accent.ts          # accent-color -> Tailwind class lookup tables
  data/                   # content, separated from presentation
    navLinks.ts
    skills.ts
    projects.ts
    experience.ts
    contact.ts
  components/
    Background.tsx         # fixed grid + glow-blob decoration
    Header.tsx              # nav bar with a real mobile menu (useState)
    Hero.tsx                 # fake-terminal hero section
    About.tsx                  # bio + syntax-highlighted code card
    Skills.tsx / SkillCard.tsx    # tech-stack grid
    Projects.tsx / ProjectCard.tsx # featured projects grid
    Experience.tsx / TimelineItem.tsx # career timeline
    Contact.tsx                        # contact CTAs
    Footer.tsx
    Button.tsx                # shared "terminal button" with sliding hover fill
    SectionHeading.tsx        # the `< Heading />` style h2
```

## Notable changes from the original HTML

1. **Componentization.** Every section (`Header`, `Hero`, `About`, `Skills`,
   `Projects`, `Experience`, `Contact`, `Footer`) is its own component.
   Repeated visual patterns — buttons, section headings, skill tags, project
   cards, timeline entries — became small reusable components
   (`Button`, `SectionHeading`, `SkillCard`, `ProjectCard`, `TimelineItem`)
   instead of copy-pasted markup.

2. **Content/data separation.** All the text that used to be hard-coded in
   the HTML (nav links, skills, projects, experience, contact methods) now
   lives in typed data files under `src/data/`. Adding a project or skill
   category means editing an array, not touching JSX.

3. **CSS pseudo-elements → explicit React markup.**
   - The `h2::before`/`::after` generated content (`< ` / ` />`) is now
     rendered as literal `<span>`s in `SectionHeading`, since Tailwind has
     no utility for `content:`.
   - The sliding-fill button hover effect (`.btn::before` + `left: -100%` →
     `left: 0`) is now an actual `<span>` animated with
     `group-hover:translate-x-0`, achievable entirely in Tailwind.
   - `:nth-child` timeline marker colors became a `accent` field on each
     experience entry, read by `TimelineItem` — more explicit and safe if
     entries are ever reordered or filtered.

4. **Custom CSS kept to a minimum, and explained.** `src/index.css` only
   keeps three things Tailwind genuinely cannot express as utilities:
   `::-webkit-scrollbar*` pseudo-element styling, `scroll-behavior: smooth`,
   and (implicitly, by not needing it) the CSS counter for nav numbering —
   that's now just `String(index + 1).padStart(2, '0')` in `Header.tsx`.

5. **Mobile navigation is now functional.** The original CSS simply hid
   `.nav-links` under 768px with a comment admitting there was
   "no mobile nav without JS." `Header.tsx` adds a real hamburger toggle
   backed by `useState`, with `aria-expanded`/`aria-controls` for
   accessibility.

6. **Accessibility preserved and extended.** `alt` text on the profile
   image, semantic `<header>`/`<main>`/`<footer>`/`<section>`/`<article>`
   elements, an `<ol>` for the chronological timeline, and `aria-hidden` on
   purely decorative layers (background blobs, terminal traffic lights,
   marker dots).

## Recommended additional library

No third-party UI/animation library was added — the original's animations
(fade-ins, floating blobs, blinking cursor, hover glows) are all achievable
with Tailwind's `animation`/`keyframes` extensions and CSS transitions, so
adding a dependency like Framer Motion wasn't necessary. If you want scroll-
triggered reveal animations (elements animating in as they enter the
viewport, rather than all firing on page load as in the original), the
`framer-motion` library (`npm i framer-motion`) is the standard choice in the
React ecosystem and pairs well with Tailwind — happy to wire that in if
useful.
