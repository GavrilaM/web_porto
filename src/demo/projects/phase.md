---
title: Phase Shift
slug: phase-shift
category: Experiment
shortDescription: A study of light and repetition on a continuous, knotted surface.
tags: [Geometry, JavaScript]
year: 2025
order: 2
featured: true
draft: false
demo: true
cover:
  src: /art/phase-960.webp
  alt: A cobalt loop with fine ridges that weave into a trefoil knot
  responsive: true
---
## Following the curve

A circular section travels along a trefoil path. The shader tilts the surface normals in a repeating pattern to give the tube its ribs. Narrow reflections pick out the turns where one section crosses another.

## Rendering the surface

A depth buffer keeps the nearest surface visible. The first view uses a pre-rendered image. Choosing “Try in 3D” in the playground builds a mesh around the same curve. Change the ridge count to see how the reflections break into smaller bands.
