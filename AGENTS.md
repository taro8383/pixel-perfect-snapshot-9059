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

## Project rules
- Offer rules (prices, budget threshold, guarantee numbers) live in `src/lib/arrival.ts` and are covered by `src/test/arrival.test.ts`; why: one source for copy, validation and tests.
- Bookings go through the `reserve_arrival_booking` database function, which consumes an owner-opened `call_slots` row; why: prevents double-booking and only offers times the owner opened.
- Owner admin access is granted by a trigger on verified email into `user_roles`; why: roles must never come from client data.
- Stop `npm run dev` before running `npm run build`; why: builds rewrite `docs/` and `.output/`, and a watching dev server reloads every generated file, which can grow the Node process to several GB.
- Use `npm run preview` to inspect built output instead of leaving the dev server running; why: preview serves static files without a file watcher or SSR module graph.
- Restart the dev server after long edit or build sessions; why: Vite and TanStack Start retain transformed modules and do not reliably return freed heap to the OS.
- Keep generated directories excluded from the Vite dev watcher in `vite.config.ts`; why: prevents build output from triggering full reload storms.
- `NODE_OPTIONS=--max-old-space-size=2048` is set at the user level; why: it caps runaway Node heap growth. An out-of-memory crash means the cap worked, so restart cleanly instead of raising the limit.
