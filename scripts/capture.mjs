import { chromium } from 'playwright'
import sharp from 'sharp'
import { serve } from './server.mjs'
import { mkdir } from 'node:fs/promises'
const { server, url } = await serve()
const browser = await chromium.launch({ channel: 'chrome' })
await mkdir('docs/integrated', { recursive: true })
try {
  for (const [id, path] of Object.entries({
    home: '/',
    profile: '/profile/',
    archive: '/archive/',
    detail: '/work/phase-shift/',
    gardambg: '/work/gardambg/',
    genesis: '/work/genesis/',
    claudia: '/work/claudia/',
    shorts: '/work/blocky-shorts/',
    ravenfield: '/work/ravenfield/',
  })) {
    const page = await browser.newPage()
    page.on('pageerror', (e) => console.error(e))
    for (const [width, height] of [
      [1366, 768],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height })
      await page.goto(url + path)
      await page.evaluate(() => document.fonts.ready)
      // Chromium briefly draws a loading indicator over posters even with preload="none".
      if (id === 'shorts') await page.waitForTimeout(950)
      const shot = await page.screenshot({ animations: 'disabled' })
      await sharp(shot)
        .webp({ quality: 94 })
        .toFile('docs/integrated/' + id + '-' + width + '.webp')
    }
    await page.close()
  }
} finally {
  await browser.close()
  server.close()
}
