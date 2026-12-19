---
name: performance-budget
description: Evaluate font, image, motion, JavaScript or build changes against portfolio budgets.
---

# performance budget

1. Use clean preview output and Chrome, disable extensions. Measure initial requests, compressed bytes and Lighthouse mobile. Note device, route, cache and run count.
2. Aim for JS under 40 KiB transferred and initial route under 1 MiB. Check image sizes, lazy loading, explicit dimensions, font rendering and idle work. Remove costly effects or document a justified exception.

## Acceptance

Report real values and exceptions. Target 95 in each category, LCP ≤2.5s and CLS ≤0.1. Report INP ≤200ms only with field data. Re-run after changes.
