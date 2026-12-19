export const drawRidges = (version = 0) =>
  Array.from({ length: 8 }, (_, i) =>
    Array.from({ length: 171 }, (_, n) => {
      const x = n * 2.5
      const y =
        115 +
        14 * i +
        Math.cos(n * 0.067 + i * 0.34 + version * 1.7) * 21 +
        Math.sin(n * 0.126 + i * 0.82 - version * 0.68) * 13 +
        Math.sin(n * 1.7) * Math.cos(i * n * 0.28 + version) * 2.5
      return (n ? 'L' : 'M') + x + ',' + y.toFixed(1)
    }).join(''),
  )
