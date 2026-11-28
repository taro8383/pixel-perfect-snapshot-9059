# Routes

- File routes live directly under `src/routes/`. Keep one concern per route file.
- Every route with SEO metadata uses `head()` for title, description, canonical, `og:url`, and `og:image`. Use `ogImageUrl()` for images and `SITE_URL` for absolute URLs; do not use `publicUrl()` in `og:image`.
- New routes must be registered in `vite.config.ts` under `tanstackStart.pages` and in `scripts/prerender.mjs` so static HTML is generated for GitHub Pages.
- Editorial `GuideLayout` pages may pass `heroImage`; text-first guides and the glossary stay image-free.
- Copy uses natural sentence case and no em dashes. The checklist is always named `Free 2026 Pre-Arrival Sequence Checklist`.
- Shared UI belongs in `src/components/`. Do not duplicate the header, footer, booking drawer, or checklist modal per route.
