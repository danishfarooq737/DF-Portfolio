# Danish Farooq — Personal Portfolio

Full-stack MERN developer portfolio. Rebuilt with a dark editorial theme,
scroll animations, and a signature "stack orbit" hero visual.

## What changed from the original
- **Animations**: staggered hero entrance, scroll-triggered reveals on every
  section, floating/orbiting hero visual, hover micro-interactions on cards,
  buttons, and tags. All motion respects `prefers-reduced-motion`.
- **Projects**: added all 6 projects (Portfolio, To-Do List, DF Social
  Network, DF Music Player, DF CollabVerse, DF Ecommerce Store) with tech
  stacks and live links. DF CollabVerse is featured as the flagship build.
- **Design**: rebuilt around a token system (color/type/space in `:root`),
  large editorial typography (Fraunces + Inter), dark forest-black/brass
  palette, minimal nav with a persistent "Work with me" CTA, and a hero
  visual made of animated tech badges orbiting a monogram (no stock photo
  needed — swap in a real photo any time by editing `.hero-visual` in
  `index.html`).

## Files
- `index.html` — page structure and content
- `style.css` — design tokens, layout, and all animations
- `script.js` — scroll-reveal, sticky-nav state, mobile menu, smooth scroll

## One thing you must edit before publishing
The WhatsApp button and link currently point to a placeholder number:
`https://wa.me/92XXXXXXXXXX`. Replace `92XXXXXXXXXX` with your real number in
**international format, no spaces, dashes, or leading `+`** (e.g.
`923001234567` for a Pakistani number). It appears in three places in
`index.html` — search for `wa.me` to find all of them.

## Before you publish — double-check these
- [ ] The tech-stack tags on DF Social Network, DF Music Player, DF
      CollabVerse, and DF Ecommerce Store are my best inference from a MERN
      stack + each project's name/purpose (React, Node/Express, MongoDB,
      and Socket.io for CollabVerse). Correct anything that doesn't match
      what you actually built.
- [ ] Swap the hero visual for a real photo if you'd rather show your face
      than the monogram — happy to help wire that up.
- [ ] GitHub link — not included since no GitHub profile URL was provided;
      add it to the footer/nav if you want it.

## Run it
Open `index.html` in a browser — no build step or server needed.
"# Updated-Portfolio" 
