<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Stack

- TanStack Start with React 19, Vite 8, strict TypeScript, Tailwind 4, Radix UI, and framer-motion.
- Vitest with Testing Library for tests. Supabase is the database; Drizzle schema and migrations are Lovable-managed.
- Static GitHub Pages site published from `docs/`, which mirrors `dist/`.

## Commands

- `npm run dev` starts the Vite and TanStack dev server. Stop it before building.
- `npx tsc --noEmit` typechecks. `npm run lint` runs ESLint. `npm test` runs Vitest once.
- `npm run format` runs Prettier. `npm run preview` inspects built output without a file watcher.
- `npm run build` runs `vite build`, then `scripts/prerender.mjs` regenerates `dist/` and `docs/`.
- For Pages builds set `VITE_BASE_PATH=/pixel-perfect-snapshot-9059/` and `VITE_SITE_URL=https://taro8383.github.io/pixel-perfect-snapshot-9059`.
- `NODE_OPTIONS=--max-old-space-size=2048` is set at the user level. Do not raise it after an out-of-memory crash; restart cleanly instead.

## Boundaries

- Route files in `src/routes/` own SEO through `head()` and page composition. Shared chrome lives in `src/components/`; do not duplicate the header, footer, booking drawer, or checklist modal.
- Offer rules, prices, and guarantee numbers live in `src/lib/arrival.ts` and are tested in `src/test/arrival.test.ts`. Do not scatter pricing copy across templates.
- Bookings use the `reserve_arrival_booking` database function against an owner-opened `call_slots` row. Owner roles come from a verified-email trigger into `user_roles`, never from client data.
- `supabase/` and `drizzle/` are Lovable-managed. Never hand-edit generated files or anything under `dist/`, `docs/`, or `.output/`.
- Register new routes in both `vite.config.ts` (`tanstackStart.pages`) and `scripts/prerender.mjs`.

## Hard rules

- Natural sentence case headings and UI copy. No em dashes anywhere in site copy.
- The checklist is always named `Free 2026 Pre-Arrival Sequence Checklist`.
- The founder story runs from December 2023 to May 2026, which is 29 months.
- Editorial styling uses `#FAF8F4`, `#F2EFE9`, `#0F2429`, and `#B86B4B`, with Cormorant Garamond plus Plus Jakarta Sans, 1px hairline borders, and zero drop shadows.
- Never put secret values in the repo. Keep `LOVABLE_API_KEY` out of browser code.
- Use `publicUrl()` for rendered image sources and `ogImageUrl()` for `og:image`; `SITE_URL` already includes the Pages subpath.

## Git and session hygiene

- Work on a feature branch named `agent/<task>`. Do not rewrite published git history.
- Run `npx tsc --noEmit`, `npm run lint`, and `npm test` before finishing. Use `/verify` to run all three and fix failures.
- Keep the branch buildable; commits pushed here sync back to Lovable.
- Run `/compact` or start a fresh session when switching tasks. Use `/handoff` to capture state first.
- Do not leave `npm run dev` idling in a PTY. Use `npm run preview` for built output and restart the dev server after long edit or build sessions.
