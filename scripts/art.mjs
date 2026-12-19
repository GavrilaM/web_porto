// Deterministic demo prints. Chrome is only used as an offline Canvas renderer.
import { chromium } from 'playwright'
import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'
const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage()
await mkdir('src/demo/public/art', { recursive: true })
const ids = ['terrain', 'phase', 'signal', 'drift', 'orbit']
for (const id of ids.filter(
  (id) => process.argv.length === 2 || process.argv.slice(2).includes(id),
)) {
  const result = await page.evaluate((id) => {
    const canvas = document.createElement('canvas'),
      w = (canvas.width = 2160),
      h = (canvas.height = 1620)
    const c = canvas.getContext('2d', { willReadFrequently: true })
    const { sin, cos, pow, PI, abs, sqrt, floor, max, min, hypot } = Math,
      tau = PI * 2
    let seed = 9181
    const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    const rect = (x, y, width, height, color, r = 0) => {
      c.fillStyle = color
      c.beginPath()
      c.roundRect(x, y, width, height, r)
      c.fill()
    }
    const circle = (x, y, r, color) => {
      c.fillStyle = color
      c.beginPath()
      c.arc(x, y, r, 0, tau)
      c.fill()
    }
    const grad = (x, y, a, b, ...colors) => {
      let g = c.createLinearGradient(x, y, a, b)
      colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v))
      return g
    }
    if (id === 'terrain') {
      rect(0, 0, w, h, '#f7f5ee')
      circle(1250, 635, 453, grad(0, 160, 0, 1080, '#ff5123', '#ff4515', '#e83a0e'))
      // Fractal ridges intersect a field of eroded vertical ink strokes.
      const noise = Array.from({ length: 16384 }, () => rand() - 0.5)
      function n(x) {
        let i = floor(x)
        return noise[i & 16383] * (1 - x + i) + noise[(i + 1) & 16383] * (x - i)
      }
      function fb(x, s) {
        let sum = 0
        for (let a = 1; a > 0.002; a *= 0.56, x *= 2.07) sum += a * n(x + s)
        return sum
      }
      const layers = [
        [865, -0.16, 330, 184],
        [940, 0.12, 390, 158],
        [980, -0.22, 410, 128],
        [1140, 0.31, 420, 90],
        [1180, -0.29, 380, 64],
        [1410, 0.31, 580, 35],
        [1540, -0.26, 500, 10],
      ]
      const pix = c.getImageData(0, 0, w, h),
        d = pix.data
      for (let j = 0; j < layers.length; j++) {
        let [base, slope, height, tone] = layers[j]
        const ridge = (x) =>
          base + slope * (x - 1070) + height * fb(x / 660, 450 + j * 867) + fb(x / 65, 986 + j) * 27
        for (let x = 0; x < w; x++) {
          const y0 = floor(ridge(x)),
            steep = ridge(x + 4) - ridge(x - 4)
          for (let y = y0; y < h; y++) {
            const a = (w * y + x) * 4,
              t = y - y0
            let k =
              fb((x + sin(y / 87) * 15 + y * 0.72) / 130, j * 834) * 0.72 +
              fb(y / 78, 14 + j) * 0.14
            const mist = min(1, t / (j === 6 ? 1800 : 380))
            const v =
              tone +
              (j === 6 ? 9 : 81) * mist +
              max(-1, min(1, steep / 18 + k)) * 19 +
              (rand() - 0.5) * (j > 4 ? 55 : 92) +
              k * 75
            const texture = rand() < 0.045 ? rand() * 130 : 0
            d[a] = v + texture
            d[a + 1] = v + texture + 3
            d[a + 2] = v + texture + 1
          }
        }
      }
      c.putImageData(pix, 0, 0)
      for (const [x, y, r] of [
        [570, 567, 25],
        [649, 511, 15],
        [709, 550, 13],
        [746, 486, 9],
        [835, 461, 12],
        [662, 422, 11],
        [502, 498, 14],
      ]) {
        c.save()
        c.translate(x, y)
        c.rotate(rand() * 0.6 - 0.45)
        c.scale(r, r)
        c.fillStyle = '#171911'
        c.fill(
          new Path2D('M-1 -.42 Q-.2 -.25 0 .08 Q.4 -.33 1 -.21 Q.28 -.12 0 .32 Q-.34 -.12 -1 -.42'),
        )
        c.restore()
      }
    } else if (id !== 'signal') {
      rect(0, 0, w, h, '#0b0c10')
      // A corrugated trefoil tube, rasterized with a depth buffer and analytic studio lights.
      const pixels = c.getImageData(0, 0, w, h),
        data = pixels.data,
        zbuf = new Float32Array(w * h).fill(-Infinity)
      const vec = (t) =>
        id === 'drift'
          ? [2.65 * cos(t), 2.37 * sin(t), 1.35 * sin(3 * t)]
          : id === 'orbit'
            ? [2.8 * cos(t), 1.5 * sin(2 * t), 1.25 * sin(t)]
            : [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -sin(3 * t) * 1.13]
      const unit = (a) => {
        let len = hypot(...a)
        return a.map((v) => v / len)
      }
      const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a]
      function shade(i, j) {
        const t = (i * tau) / 3400,
          p = vec(t),
          q = vec(t + 0.00001),
          dir = unit(q.map((v, k) => v - p[k]))
        const l = unit(cross(dir, [0, 0, 1])),
          m = cross(dir, l)
        const v = (j * tau) / 430,
          angle = t * (id === 'phase' ? 160 : id === 'drift' ? 48 : 96)
        const norm = l.map((x, k) => x * cos(v) + m[k] * sin(v))
        const pos = p.map(
          (x, k) => x + norm[k] * ((id === 'drift' ? 1.18 : 0.868) + 0.028 * cos(angle)),
        )
        const a = unit(norm.map((x, k) => x + 0.66 * sin(angle) * dir[k]))
        const turn = ([x, y, z]) => [x * 0.905 + y * 0.425, y * 0.905 - x * 0.425, z]
        const [x, y, z] = turn(pos),
          [nx, ny, nz] = turn(a)
        const edge = pow(1 - abs(nz), 3),
          rx = 2 * nx * nz,
          ry = 2 * ny * nz,
          rz = 2 * nz * nz - 1
        const band = (v, scale) => Math.exp(-v * v * scale)
        const strip =
          band(ry + rx * 0.44 + 0.54, 55) * 0.8 +
          band(ry + rx * 0.47 + 0.75, 800) * 0.6 +
          band(rx + 0.85, 145) * 0.6 +
          band(rx - 0.78, 330)
        const lum = (strip + edge * 0.48) * (0.75 + 0.25 * rz)
        const ao = min(1, max(0.15, 0.61 + z * 0.28))
        const blue =
          0.4 +
          0.45 * band(ry + rx * 0.44 + 0.54, 5) +
          0.25 * band(rx - 0.72, 14) +
          0.2 * edge +
          0.15 * cos(angle)
        const red = ao * (12 + 175 * lum * lum + edge * 70),
          green = ao * (31 + blue * 45 + lum * 153 + edge * 87),
          blueInk = ao * (blue * 306 + lum * 160 + edge * 155)
        const ink =
          id === 'drift'
            ? [blueInk, green * 0.88, red * 0.85]
            : id === 'orbit'
              ? [green * 1.6, green, blueInk]
              : [red, green, blueInk]
        return [w / 2 + x * 201, h / 2 + (y + (id === 'phase' ? 0.19 : 0)) * 201, z, ...ink]
      }
      function tri(a, b, c) {
        const minX = max(0, Math.ceil(min(a[0], b[0], c[0]))),
          maxX = min(w - 1, floor(max(a[0], b[0], c[0])))
        const minY = max(0, Math.ceil(min(a[1], b[1], c[1]))),
          maxY = min(h - 1, floor(max(a[1], b[1], c[1])))
        const x1 = b[0] - a[0],
          x2 = c[0] - a[0],
          y1 = b[1] - a[1],
          y2 = c[1] - a[1],
          det = x1 * y2 - y1 * x2
        for (let y = minY; y <= maxY; y++)
          for (let x = minX; x <= maxX; x++) {
            const u = ((x - a[0]) * y2 - (y - a[1]) * x2) / det,
              v = ((y - a[1]) * x1 - (x - a[0]) * y1) / det,
              t = 1 - u - v
            if (u < 0 || v < 0 || t < 0) continue
            const idx = y * w + x,
              z = t * a[2] + u * b[2] + v * c[2]
            if (z <= zbuf[idx]) continue
            zbuf[idx] = z
            for (let k = 3; k < 6; k++) data[idx * 4 + k - 3] = t * a[k] + u * b[k] + v * c[k]
          }
      }
      let prev = []
      for (let i = 0; i <= 3400; i++) {
        const next = []
        for (let j = 0; j <= 430; j++) {
          next.push(shade(i, j))
          if (i && j) {
            tri(prev[j - 1], prev[j], next[j])
            tri(prev[j - 1], next[j], next[j - 1])
          }
        }
        prev = next
      }
      c.putImageData(pixels, 0, 0)
    } else {
      rect(0, 0, w, h, grad(0, 0, w, h, '#ece9df', '#b1b1a9'))
      c.translate(1080, 808)
      c.rotate(-0.19)
      c.translate(-748, -472)
      c.shadowColor = '#24170888'
      c.shadowOffsetX = 34
      c.shadowOffsetY = 74
      c.shadowBlur = 92
      rect(0, 20, 1500, 945, '#302f2d', 64)
      c.shadowColor = 'transparent'
      rect(0, 0, 1500, 950, grad(0, 0, 1350, 1050, '#ff7033', '#ef3808'), 64)
      rect(17, 15, 1466, 914, '#fa5219', 57)
      const label = (text, x, y, size, color = '#241d17') => {
        c.fillStyle = color
        c.font = 'bold ' + size + 'px Arial'
        c.fillText(text, x, y)
      }
      label('Signal', 76, 166, 124)
      label('S–08', 1260, 155, 52)
      rect(81, 227, 1335, 4, '#2b1d15')
      rect(86, 301, 770, 292, '#a92d09', 18)
      rect(90, 310, 761, 277, '#18181b', 18)
      for (let i = 0; i < 86; i++) {
        const a = 12 + abs(sin(i / 11) * cos(i / 5)) * 93
        rect(130 + i * 8, 450 - a, 4, 2 * a, '#ffa55e')
      }
      for (let [k, x] of [1034, 1293].entries()) {
        c.shadowColor = '#802100bb'
        c.shadowOffsetX = 12
        c.shadowOffsetY = 28
        c.shadowBlur = 22
        circle(x, 466, 106, '#161412')
        c.shadowColor = 'transparent'
        circle(x, 449, 106, grad(x - 80, 351, x + 50, 555, '#54514b', '#101011'))
        circle(x, 448, 94, grad(x - 80, 351, x + 50, 555, '#302f30', '#171619'))
        c.save()
        c.translate(x, 448)
        c.rotate(k ? 1 : -0.55)
        rect(-4, -92, 8, 42, '#fff5e4', 4)
        c.restore()
        label(k ? 'DECAY' : 'PITCH', x - 42, 300, 22)
      }
      for (let j = 0; j < 8; j++) {
        const x = 85 + j * 169
        label('0' + (j + 1), x, 684, 24)
        c.shadowColor = '#6f2003aa'
        c.shadowOffsetX = 6
        c.shadowOffsetY = 13
        c.shadowBlur = 12
        rect(x, 717, 146, 140, '#392c24', 18)
        c.shadowColor = 'transparent'
        rect(
          x,
          704,
          146,
          140,
          j === 6 ? '#242426' : grad(x, 702, x + 100, 851, '#fffbee', '#d3cfc0'),
          18,
        )
      }
    }
    const p = c.getImageData(0, 0, w, h)
    for (let i = 0; i < p.data.length; i += 4) {
      const amount = (rand() + rand() - 1) * (id === 'terrain' ? 31 : id === 'signal' ? 13 : 4)
      for (let k = 0; k < 3; k++) p.data[i + k] += amount
    }
    c.putImageData(p, 0, 0)
    return canvas.toDataURL('image/webp', 0.96).split(',')[1]
  }, id)
  const input = Buffer.from(result, 'base64')
  for (const size of [480, 768, 960, 1920])
    await writeFile(
      'src/demo/public/art/' + id + '-' + size + '.webp',
      await sharp(input)
        .resize(size)
        .webp({ quality: id === 'terrain' ? 74 : id === 'signal' ? 80 : 89 })
        .toBuffer(),
    )
  console.log(id)
}
await browser.close()
