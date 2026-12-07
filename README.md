# Xyrus Babao — portfolio

A neon-green, terminal-styled portfolio. The landing page is a canvas matrix
rain cover with a centred `whoami` terminal; the Projects page shows hardware
and software builds; the About page holds the bio, hobbies and the
programming-language cards.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
bun run typecheck
bun test
```

## Edit it

- `src/data/site.ts` — name, school, hobbies, project cards and language cards.
- `src/app/pages/` — Home, Projects and About.
- `src/app/components/MatrixRain.tsx` — the canvas rain. It pauses in a hidden
  tab, caps the device pixel ratio, and renders a still field when the visitor
  prefers reduced motion.
- `src/styles.css` — Roboto Mono and the green-on-black theme tokens
  (`#39ff14` accent, `#030904` panels, `#001008` map tint).
- `public/images/` — project covers. The `rfhunter.webp` map is from the local
  tab5-rfhunter project; credit OpenFreeMap, OpenMapTiles and OpenStreetMap
  contributors wherever it is shown.

## Deploy

The public site is [xyrusaur.github.io](https://xyrusaur.github.io/). Pushes to
`main` run `.github/workflows/deploy.yml`, which typechecks, tests and builds
the site before publishing `dist/client` to GitHub Pages. The postbuild step
copies `index.html` into `projects/` and `about/` so those routes answer with a
200 on a direct load; `404.html` covers unknown paths.

The Cloudflare Worker in `src/worker/` and `wrangler.jsonc` are kept for local
and alternative hosting. GitHub Pages publishes only the static client.
