---
title: Terrain
slug: terrain
category: Creative coding
shortDescription: A landscape generator that draws mountain ranges from layers of noise.
tags: [Canvas, JavaScript]
order: 1
year: 2026
featured: true
openingPrint: true
draft: false
demo: true
cover:
  src: /art/terrain-960.webp
  alt: Ink ridges and seven birds beneath a vermilion sun
  responsive: true
---
## Drawing the ridgeline

A single noise curve gives a hill its silhouette. Smaller variations break the edge into individual peaks. Each pass places a darker ridge in front of the last.

## Keeping a print

A fixed seed lets the same landscape return at different resolutions. The sun stays a clean circle against the rough edges of the ink.
