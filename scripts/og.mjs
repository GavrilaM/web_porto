import { chromium } from 'playwright'
import sharp from 'sharp'
import { readFile, writeFile, mkdir } from 'node:fs/promises'

const font = async (pkg, file) =>
  'data:font/woff2;base64,' +
  (await readFile('node_modules/' + pkg + '/files/' + file)).toString('base64')
const instrument = await font('@fontsource/instrument-serif', 'instrument-serif-latin-400-normal.woff2')
const dm = await font('@fontsource-variable/dm-sans', 'dm-sans-latin-wght-normal.woff2')
const plex = await font('@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-400-normal.woff2')

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
@font-face { font-family: Instrument; src: url(${instrument}) format('woff2'); }
@font-face { font-family: DM; src: url(${dm}) format('woff2'); font-weight: 100 1000; }
@font-face { font-family: Plex; src: url(${plex}) format('woff2'); }
* { box-sizing: border-box; }
html, body { margin: 0; width: 1200px; height: 630px; }
body { background: #f7f5ee; color: #181914; font-family: DM, sans-serif; overflow: hidden; }
.frame { position: absolute; inset: 0; padding: 56px 72px 52px; display: flex; flex-direction: column; justify-content: space-between; }
.top { display: flex; justify-content: space-between; align-items: center; font: 400 18px/1 Plex, monospace; letter-spacing: .16em; text-transform: uppercase; color: #53544e; }
.brand { display: flex; align-items: center; gap: 14px; color: #181914; }
svg { width: 34px; height: 34px; display: block; }
.middle { display: grid; gap: 18px; }
h1 { font: 400 238px/0.84 Instrument, Georgia, serif; letter-spacing: -0.04em; margin: 0; }
h1 span { color: #f04b1d; }
.role { font: 520 40px/1.15 DM, sans-serif; letter-spacing: -0.025em; }
.bottom { display: flex; justify-content: space-between; align-items: baseline; font: 400 19px/1 Plex, monospace; color: #53544e; border-top: 1px solid #d8d4c6; padding-top: 22px; }
.bottom b { font-weight: 400; color: #181914; }
.arrow { color: #b3300f; font-size: 24px; }
</style></head><body><div class="frame">
<div class="top"><span class="brand"><svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M31.4 12.9A13 13 0 1 0 33 21H21.5" fill="none" stroke="#f04b1d" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32.2" cy="7.6" r="2.7" fill="#f04b1d"/></svg>Gavrila</span><span>Portfolio</span></div>
<div class="middle"><h1>Gavrila<span>.</span></h1><p class="role">Software Developer · Simulations &amp; Systems</p></div>
<div class="bottom"><span><b>Selected work</b> &nbsp; GardaMBG · Genesis · Claudia · Ravenfield · Blocky Shorts</span><span class="arrow">↗</span></div>
</div></body></html>`

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.setContent(html, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
const shot = await page.screenshot({ type: 'png' })
await browser.close()
const png = await sharp(shot).png({ compressionLevel: 9 }).toBuffer()
await mkdir('public', { recursive: true })
await writeFile('public/og-image.png', png)
console.log('og-image.png', png.length, 'bytes')
