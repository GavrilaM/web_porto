---
name: visual-consistency
description: Inspect screenshots after grid, type, icon, interaction state or responsive changes.
---

# visual consistency

1. Run npm run qa after npm run build:preview. Compare six widths for a single direction, then compare shared pages. Trace deviations to component and token.
2. Inspect edge alignment, line breaks, crops, color contrast, focus ring, icon stroke and target area. Compare hover, touch, active and reduced motion.

## Acceptance

No clipped text, unintended overflow or hidden focus. Re-capture changed screens. Record intentional differences and open issues in docs/QA_REPORT.md.
