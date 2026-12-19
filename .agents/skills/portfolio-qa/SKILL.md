---
name: portfolio-qa
description: Verify prototype comparisons and release candidates following UI, content or runtime changes.
---

# portfolio qa

1. Run npm run check, npm run build, npm run build:preview and npm run qa. Check stdout and inspect captures for each width. Verify link destinations and keyboard traversal including dialogs and return focus.
2. Exercise touch and mouse, reduced motion, no JS and 0/1/3/6/12 records. Inspect network failures and console. Check dist independently of preview.

## Acceptance

Log environment and failures with reproductions, fix and rerun. A release also requires verified owner content, manual accessibility review, no preview data, and explicit publishing approval.
