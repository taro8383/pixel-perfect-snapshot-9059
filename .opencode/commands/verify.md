---
description: Typecheck, lint, and test, then fix any failures
---

Verify this project in order and fix every failure you find:

1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm test`

Do not start `npm run dev`, and do not run `npm run build` while a dev server is active. Re-run each failing command after a fix. Finish with a short pass/fail summary for all three checks and the exact commands that passed.
