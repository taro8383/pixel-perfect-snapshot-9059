---
description: Write a compact handoff note before starting a fresh session
model: opencode/hy4-flash-free
---

Summarize the current session for a fresh agent in under 25 lines. Use these sections:

- **State:** branch, clean or dirty status, and the files changed.
- **Decisions:** choices made and why, including anything the user confirmed.
- **Done:** checks that passed, with exact commands.
- **Next steps:** ordered actions for the next session.
- **Open loops:** blockers, unverified claims, or files left untouched on purpose.

Keep it factual and compact. Read the status below before writing.

!`git status --short && git branch --show-current && git diff --stat HEAD`
