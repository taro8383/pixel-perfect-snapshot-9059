# Scripts

- `scripts/prerender.mjs` owns the static route list and output contract. Keep its route list in sync with `vite.config.ts`.
- `npm run build` writes `dist/` and mirrors it to `docs/`. GitHub Pages publishes from `docs/`; never hand-edit generated `docs/` HTML.
- Build for Pages with `VITE_BASE_PATH=/pixel-perfect-snapshot-9059/` and `VITE_SITE_URL=https://taro8383.github.io/pixel-perfect-snapshot-9059`.
- Stop `npm run dev` before building: generated files trigger a watcher reload storm and heap growth.
- Generated output must include `404.html`, `robots.txt`, and `sitemap.xml`.
