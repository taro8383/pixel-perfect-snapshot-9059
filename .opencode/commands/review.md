---
description: Run the read-only reviewer on the current git diff
agent: reviewer
---

Review the current uncommitted changes for correctness, regressions, security issues, and missing tests. Use the diff below as the source of truth. If the status output lists new untracked files, read those files directly before reporting. Report findings in severity order with file and line references, then state whether the change is ready to ship. Do not edit files.

!`git diff HEAD --stat && git diff HEAD && git status --short`
