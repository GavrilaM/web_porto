export const experiments = [
  {
    id: 'phase',
    title: 'Phase Shift',
    form: 'Trefoil',
    ridges: 160,
    alt: 'A ribbed cobalt trefoil knot',
    note: 'A single tube crosses itself three times. Turn it sideways to see where the loop slips underneath.',
  },
  {
    id: 'drift',
    title: 'Drift',
    form: 'Wave',
    ridges: 48,
    alt: 'A vermilion ring with a rippled surface',
    note: 'Start with a circle, then lift three points out of the plane. More ridges make the surface look almost woven.',
  },
  {
    id: 'orbit',
    title: 'Orbit',
    form: 'Figure eight',
    ridges: 96,
    alt: 'A violet loop crossing in a figure eight',
    note: 'The two ends of this figure eight sit at different depths. Rotate it until the crossing disappears.',
  },
].map((item) => ({
  ...item,
  image: { src: '/art/' + item.id + '-960.webp', alt: item.alt, responsive: true },
}))
