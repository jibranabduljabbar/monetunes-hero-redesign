# Monetunes hero

A rebuild of the [monetunes.com](https://monetunes.com) homepage hero in React and Tailwind.

## Getting started

Needs Node 20.19+ (or 22.12+).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## Stack

- React 19, TypeScript, Vite
- Tailwind CSS 4
- Framer Motion
- lucide-react for icons

## Notes

**Layout.** Everything lives in `src/App.tsx`, split into small components (`Navbar`, `ThemeToggle`, `SearchForm`, `OrbitGraphic`, `RoyaltyPanel`, `ProofStrip`). Styles are in `src/index.css`.

**Themes.** Light and dark are driven by CSS variables on `html[data-theme]`. A tiny inline script in `index.html` picks the theme before React mounts, so there's no flash on load. It uses the saved choice first, then the OS preference. You can also force one with `?theme=dark` or `?theme=light`.

**Animation.** The text fades and rises in on a stagger, the record and orbit rings rotate slowly, and the equalizer bars under "owed" keep a gentle loop. Everything respects `prefers-reduced-motion`.

**Responsive.** Breakpoints at 1200, 960, 650 and 380px. On tablet and below the layout stacks, the nav collapses into an animated menu, and the visual scales down rather than getting cropped.

**Content.** The copy follows the live site. The royalty card is a static illustration, not real data. Creator photos come from Unsplash. All links and the search form point to monetunes.com.

## Deploy

Import the repo into Vercel with the Vite preset. No extra configuration needed: build with `npm run build`, output to `dist`.
