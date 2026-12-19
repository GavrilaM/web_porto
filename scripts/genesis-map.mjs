// Draw the illustrative terrain once at build-authoring time. Coordinates are in map units.
import sharp from 'sharp'
let seed = 417
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const field = Float32Array.from({ length: 65536 }, () => rand() - 0.5)
function noise(x, y) {
  const i = Math.floor(x),
    j = Math.floor(y)
  const at = (dx, dy) => field[((j + dy) & 255) * 256 + ((i + dx) & 255)]
  const smooth = (t) => t * t * (3 - 2 * t)
  const u = smooth(x - i),
    v = smooth(y - j)
  return (1 - v) * (at(0, 0) * (1 - u) + at(1, 0) * u) + v * (at(0, 1) * (1 - u) + at(1, 1) * u)
}
const width = 1500,
  height = 800
const elevations = new Float32Array(width * height)
const data = Buffer.alloc(width * height * 3)
for (let i = 0; i < elevations.length; i++) {
  const x = (i % width) / 2,
    y = Math.floor(i / width) / 2
  const dx = x - 380 - 44 * Math.sin(y / 60 + 1) - 22 * Math.sin(y / 29 + 2)
  let z = Math.abs(dx) * 0.67 - 22
  for (let f = 160; f >= 2; f /= 2) z += noise(x / f + 7.3, y / f + 3.9) * f * 0.78
  // Leave the two inhabited valleys open for the map key.
  for (const cx of [177, 561]) {
    const d = Math.hypot(x - cx, (y - 205) * 1.1)
    z = z + (33 - z) * Math.max(0, 1 - (d / 180) ** 2) ** 2
  }
  elevations[i] = z
}
const swatches = [
  [-70, [29, 84, 84]],
  [-12, [63, 125, 118]],
  [0, [127, 173, 151]],
  [1, [253, 233, 187]],
  [35, [235, 219, 174]],
  [78, [162, 182, 138]],
  [137, [74, 125, 108]],
  [210, [21, 66, 63]],
  [300, [12, 45, 43]],
]
for (let i = 0; i < elevations.length; i++) {
  const z = elevations[i],
    up = elevations[i - width] ?? z,
    left = elevations[i - 1] ?? z
  const b = Math.max(
    1,
    swatches.findIndex(([h]) => h >= z),
  )
  const [low, c1] = swatches[b - 1],
    [high, c2] = swatches[b]
  const t = Math.max(0, Math.min(1, (z - low) / (high - low)))
  const step = z < 0 ? 6 : 9
  const line =
    Math.floor(z / step) !== Math.floor(up / step) ||
    Math.floor(z / step) !== Math.floor(left / step)
  const shade =
    (rand() - 0.5) * 24 + (z > 0 ? Math.max(-55, Math.min(38, (z - up + (z - left)) * 22)) : 0)
  for (let k = 0; k < 3; k++) {
    const value = c1[k] * (1 - t) + c2[k] * t + shade + (line ? (z < 0 ? 30 : -47) : 0)
    data[i * 3 + k] = Math.max(0, Math.min(255, value))
  }
}
for (const [size, name] of [
  [1200, 'terrain'],
  [720, 'terrain-small'],
]) {
  await sharp(data, { raw: { width, height, channels: 3 } })
    .resize(size)
    .webp({ quality: 77 })
    .toFile('src/assets/work/genesis/' + name + '.webp')
}
