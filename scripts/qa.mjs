import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'
import sharp from 'sharp'
import { serve } from './server.mjs'
import fs from 'node:fs/promises'
import assert from 'node:assert/strict'

const sizes = [
  [360, 800],
  [390, 844],
  [768, 1024],
  [1366, 768],
  [1920, 1080],
  [2560, 1440],
]
const count = Number(process.argv[2] ?? 8)
const fixtures = !!process.argv[2]
const out = fixtures ? '.local/check-' + count : 'docs/integrated'
await fs.mkdir(out, { recursive: true })
const { server, url } = await serve(fixtures ? '.local/fixture' : '.preview')
const browser = await chromium.launch({ channel: 'chrome' })
const problems = [],
  audits = [],
  metrics = []
const check = (pass, ...args) => {
  if (!pass) {
    problems.push(args)
    console.error(...args)
  }
}
const attach = (p, id) => {
  p.on('pageerror', (e) => check(false, id, e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') check(false, id, m.text())
  })
  p.on('response', (r) => {
    if (r.status() >= 400) check(false, id, r.status(), r.url())
  })
}
const capture = async (p, name) => {
  const buf = await p.screenshot({ animations: 'disabled', fullPage: true })
  await sharp(buf)
    .webp({ quality: 89 })
    .toFile(out + '/' + name + '.webp')
}
const geometry = async (p, tag) => {
  const failures = await p.evaluate(() => {
    const els = [...document.querySelectorAll('a,p,h1,h2,h3,button,span,.entry,select')]
    return [
      document.documentElement.scrollWidth > innerWidth ? 'overflow' : '',
      ...els
        .filter((e) => {
          const r = e.getBoundingClientRect()
          return (
            r.width > 0 &&
            (r.left < -1 ||
              r.right > innerWidth + 1 ||
              (e.scrollWidth > e.clientWidth + 3 && e.clientWidth > 0 && e.tagName !== 'SELECT'))
          )
        })
        .map((e) => e.tagName + ' ' + e.textContent.trim().substring(0, 25)),
    ].filter(Boolean)
  })
  check(!failures.length, tag, 'geometry', failures)
}
async function axe(page, id) {
  const a = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  const issues = a.violations.map((v) => ({
    id: v.id,
    nodes: v.nodes.map((n) => n.target.join(' ')),
  }))
  audits.push({ id, issues })
  check(!issues.length, id, issues)
}
try {
  for (const [id, route] of Object.entries({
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
    if (fixtures && (id === 'playground' || route.startsWith('/work/'))) continue
    const selector = id === 'playground' ? '[data-form]' : '[data-entry]'
    const expected =
      id === 'playground'
        ? 3
        : id === 'profile'
          ? 0
          : route.startsWith('/work/')
            ? 0
            : id === 'home'
              ? Math.min(count, 5)
              : id === 'archive' && !fixtures
                ? 6
                : count
    for (const [width, height] of fixtures ? [sizes[0], sizes[3]] : sizes) {
      const key = id + '-' + width
      const context = await browser.newContext({
        viewport: { width, height },
        hasTouch: width <= 768,
        reducedMotion: width === 360 ? 'reduce' : 'no-preference',
      })
      const p = await context.newPage()
      p.setDefaultTimeout(4500)
      attach(p, key)
      try {
        await p.goto(url + route)
        await p.evaluate(() => document.fonts.ready)
        await geometry(p, key)
        const entries = p.locator(selector)
        assert.equal(await entries.count(), expected, key)
        if (!fixtures) {
          const timing = await p.evaluate(() =>
            performance.getEntriesByType('resource').map((r) => [r.name, r.transferSize]),
          )
          const js = timing
            .filter(([name]) => name.endsWith('.js'))
            .reduce((sum, [, size]) => sum + size, 0)
          const bytes = timing.reduce((sum, [, size]) => sum + size, 0)
          metrics.push({ key, bytes, js })
          check(js < 40960 && bytes < 1048576, key, 'resource budget', js, bytes)
          await p.evaluate(async () => {
            await Promise.all(
              [...document.images].map((img) => {
                img.loading = 'eager'
                return img.decode()
              }),
            )
          })
          // Wait for Chromium's transient poster spinner to clear before visual review.
          if (id === 'shorts') await p.waitForTimeout(950)
          await capture(p, key + '-full')
          if (width === 1366 || width === 390) await axe(p, key)
          await p.keyboard.press('Tab')
          check(await p.locator('.skip:focus-visible').count(), key, 'focus')
          await p.keyboard.press('Enter')
          await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
          if (width === 360)
            check(
              await p.evaluate(
                () =>
                  getComputedStyle(document.documentElement).scrollBehavior === 'auto' &&
                  !document.getAnimations().length,
              ),
              key,
              'motion',
            )
        }
        const activate = async (el) => (width <= 768 ? el.tap() : el.click())
        if (id === 'home' && !fixtures) {
          check((await p.locator('h1').innerText()).includes('Gavrila'), key, 'public name')
          check(
            (await p.locator('[data-plate]:visible').getAttribute('href')) === '/work/genesis/',
            key,
            'opening project',
          )
          check(
            (await p.locator('.intro .eyebrow').innerText())
              .toLowerCase()
              .includes('software developer'),
            key,
            'profile role',
          )
          check((await p.locator('#about .notes figure a').count()) === 4, key, 'working notes')
          check((await p.locator('.portrait').count()) === 0, key, 'portrait moved to profile')
          check(!(await p.locator('main').innerText()).includes('@'), key, 'email only on profile')
          if ([390, 1366].includes(width)) {
            await p.mouse.move(0, 0)
            const shot = await p.locator('#about').screenshot({ animations: 'disabled' })
            await sharp(shot)
              .webp({ quality: 92 })
              .toFile(out + '/about-' + width + '.webp')
          }
          for (const [i, anchor] of ['lobby', 'architecture', 'replay', 'drought'].entries()) {
            await activate(p.locator('.notes label').nth(i))
            check(
              (await p.locator('.notes figure:visible a').getAttribute('href')).endsWith(
                '#' + anchor,
              ),
              key,
              'note',
              anchor,
            )
            await geometry(p, key + ' ' + anchor)
          }
          await p.locator('.notes input:checked').press('ArrowRight')
          check(await p.locator('.notes input').first().isChecked(), key, 'keyboard note')
        }
        if (id === 'profile' && !fixtures) {
          check((await p.locator('h1').innerText()).includes('Gavrila'), key, 'public name')
          check(
            await p.locator('.portrait').evaluate((el) => el.naturalWidth === 382),
            key,
            'profile portrait',
          )
          const text = await p.locator('main').innerText()
          check(!/Ivander|Mayko|\+62/i.test(text), key, 'no full name or phone')
          check(
            (await p.locator('a[href="mailto:gavrilamko@gmail.com"]').count()) === 1,
            key,
            'public email',
          )
          await geometry(p, key + ' profile')
        }
        if (id === 'ravenfield') {
          await activate(p.locator('.jump'))
          await p.waitForURL('**/#lobby')
          await p.locator('[name="moment"]:checked').press('ArrowRight')
          check(await p.locator('#scene-rival').isVisible(), key, 'keyboard selection')
          for (const moment of ['squad', 'rival', 'scout']) {
            await activate(p.locator(`.picks label:has([value="${moment}"])`))
            const scene = p.locator('#scene-' + moment)
            check(
              (await scene.isVisible()) && (await scene.locator('.feed .conditional').isVisible()),
              key,
              'eligible ' + moment,
            )
            if ([390, 1366].includes(width)) {
              await p.locator('#lobby').scrollIntoViewIfNeeded()
              const shot = await p.locator('#lobby').screenshot({ animations: 'disabled' })
              await sharp(shot)
                .webp({ quality: 91 })
                .toFile(out + '/ravenfield-' + moment + '-' + width + '.webp')
            }
            await activate(scene.locator('input'))
            check(
              (await scene.locator('.feed .conditional').isHidden()) &&
                (await scene.locator('[role=status] > .other').isVisible()),
              key,
              'outcome ' + moment,
            )
            await geometry(p, key + ' ' + moment)
          }
          check(
            (await p.locator('.sources a').last().getAttribute('href')).endsWith('ChatReborn.rfc'),
            key,
            'package',
          )
        }
        if (id === 'shorts') {
          check((await p.locator('#pipeline li').count()) === 6, key, 'production map')
          await activate(p.locator('#pipeline summary'))
          await geometry(p, key + ' review')
          if ([390, 1366].includes(width)) {
            const shot = await p.locator('#pipeline').screenshot({ animations: 'disabled' })
            await sharp(shot)
              .webp({ quality: 91 })
              .toFile(out + '/pipeline-' + width + '.webp')
          }
          check(
            await p.evaluate(
              () =>
                !performance
                  .getEntriesByType('resource')
                  .some((r) => /\.(mp4|mp3)(\?|$)/.test(r.name)),
            ),
            key,
            'early media transfer',
          )
          const movie = p.locator('#film')
          const cue = p.locator('[data-cue="6.16"]')
          if (width <= 768) await cue.tap()
          else await cue.press('Enter')
          await p.waitForFunction(() => {
            const el = document.querySelector('#film')
            return el.currentTime > 6.17 && !el.paused
          })
          check(
            await movie.evaluate((el) => el.currentTime < 8.8 && el.videoWidth === 360),
            key,
            'jump to sleeve catch',
          )
          await movie.evaluate((el) => el.pause())
          for (const start of [21.28, 25.04]) {
            const pencil = p.locator(`[data-cue="${start}"]`)
            if (width <= 768) await pencil.tap()
            else await pencil.press('Enter')
            await p.waitForFunction((time) => {
              const el = document.querySelector('#film')
              return !el.paused && el.currentTime > time && el.currentTime < time + 1.5
            }, start)
            await movie.evaluate((el) => el.pause())
          }
          if (width === 390 || width === 1366) {
            const collar = p.getByRole('button', { name: /Collar close-up/i })
            check((await collar.textContent()).includes('44 frames'), key, 'frame interval')
            await collar.press('Enter')
            await p.waitForFunction(() => {
              const el = document.querySelector('#ep03')
              return el.currentTime > 29.89 && !el.paused
            })
            check(
              await p
                .locator('#ep03')
                .evaluate(
                  (el) =>
                    el.currentTime < 31.74 && el.videoWidth === 1080 && el.videoHeight === 1920,
                ),
              key,
              'jump to collar',
            )
            const state = await p.evaluate(async () => {
              const players = [...document.querySelectorAll('#studio video,#studio audio')]
              const stats = []
              for (const el of players) {
                el.muted = true
                for (const track of el.textTracks) track.mode = 'hidden'
                await el.play()
                stats.push([el.duration, players.filter((other) => !other.paused).length])
              }
              players.at(-1).pause()
              return stats
            })
            check(
              state.length === 5 &&
                state.every(
                  ([d, n], i) => n === 1 && Math.abs(d - [27.48, 5.5, 5.06, 98.083, 5.5][i]) < 0.12,
                ),
              key,
              'media duration and exclusive playback',
              state,
            )
            await p.waitForFunction(() =>
              [...document.querySelectorAll('video')].every(
                (el) =>
                  el.textTracks.length > 0 &&
                  [...el.textTracks].every((track) => track.cues?.length > 0),
              ),
            )
            check(
              await p
                .locator('#ep03')
                .evaluate((el) => [...el.textTracks].map((t) => t.language).join(',') === 'id,en'),
              key,
              'languages',
            )
            await p.locator('.patch summary').first().press('Enter')
            await p.locator('.patch summary').last().press('Enter')
            await geometry(p, key + ' frame range')
            await p.locator('.credits summary').press('Enter')
            await geometry(p, key + ' credits')
          }
        }
        if (id === 'claudia') {
          await activate(p.locator('.jump'))
          await p.waitForURL('**/#voices')
          const reply = p.locator('[data-tone]:visible')
          check((await reply.getAttribute('data-mood')) === 'Worried', key, 'default reaction')
          const snapshot = async (state) => {
            if (![390, 1366].includes(width)) return
            const buf = await p.locator('#voices').screenshot({ animations: 'disabled' })
            await sharp(buf)
              .webp({ quality: 92 })
              .toFile(out + '/claudia-' + state + '-' + width + '.webp')
          }
          await snapshot('voices')
          await p.locator('[name=tone]:checked').press('ArrowRight')
          check(
            (await p.locator('.tones label:has(input:focus-visible)').count()) &&
              (await reply.getAttribute('data-tone')) === 'Professional',
            key,
            'keyboard tone',
          )
          const lines = new Set(),
            moods = new Set()
          for (const scene of ['food', 'raid', 'research', 'weather']) {
            await activate(p.locator('.events label:has([value="' + scene + '"])'))
            for (const tone of ['Friendly', 'Professional', 'Sarcastic']) {
              await activate(p.locator('.tones label:has([value="' + tone + '"])'))
              check(
                (await p
                  .locator('[data-scene="' + scene + '"] [data-tone="' + tone + '"]:visible')
                  .count()) === 1,
                key,
                scene,
                tone,
              )
              const mood = await reply.getAttribute('data-mood')
              moods.add(mood)
              lines.add(await reply.locator('blockquote').innerText())
              check(
                (await reply.locator('.voice span').textContent()) === mood &&
                  (await reply.locator('img').evaluate((img) => img.naturalWidth > 0)),
                key,
                'portrait',
                scene,
                tone,
              )
              await geometry(p, key + ' ' + scene + ' ' + tone)
              if (scene === 'raid' && tone === 'Sarcastic') await snapshot('alert')
            }
          }
          check(lines.size === 12 && moods.size === 5, key, 'dialogue coverage')
          check(
            (await p.locator('.gallery a').count()) === 4 &&
              (await p.locator('.sources a').getAttribute('href')) ===
                'https://github.com/GavrilaM/Rimworld-Claudia-AI-Companion',
            key,
            'mod assets',
          )
          await p.locator('summary').press('Enter')
          check(await p.locator('details pre').isVisible(), key, 'license')
          await geometry(p, key + ' credits')
          if (width === 390) await axe(p, key + '-credits')
        }
        if (id === 'genesis') {
          const study = p.locator('#drought')
          check((await study.locator('tbody tr').count()) === 8, key, 'paired drought runs')
          check((await study.innerText()).includes('80.2%'), key, 'mean population gap')
          await activate(study.locator('summary'))
          await geometry(p, key + ' drought')
          await activate(study.locator('summary'))
          const testFrame = async (mode, month) => {
            const moved = mode === 'Decide' && month > 1
            const name = mode + month
            const frame = p.locator('[data-frame="' + name + '"]')
            check(await frame.isVisible(), key, name)
            check(
              (await frame.locator('dd').first().textContent()) ===
                (moved && month === 3 ? '100%' : '50%'),
              key,
              'ration',
              name,
            )
            check(
              (await p.locator('[data-count]').allTextContents()).join('/') ===
                (moved ? '19/1' : '20/0'),
              key,
              'counts',
              name,
            )
            check(
              (await p.locator('#replay').getAttribute('data-away')) === String(moved),
              key,
              'map',
              name,
            )
            await geometry(p, key + ' ' + name)
          }
          await testFrame('Decide', 2)
          await activate(p.locator('.jump'))
          await p.waitForURL('**/#replay')
          if ([1366, 390].includes(width)) {
            const buf = await p.locator('#replay').screenshot({ animations: 'disabled' })
            await sharp(buf)
              .webp({ quality: 92 })
              .toFile(out + '/genesis-replay-' + width + '.webp')
          }
          await p.locator('[data-month="1"]').press('Enter')
          await testFrame('Decide', 1)
          if (width === 360)
            check(
              await p.evaluate(() => !document.getAnimations().length),
              key,
              'reduced motion on change',
            )
          await activate(p.locator('[data-mode="ObserveOnly"]'))
          await testFrame('ObserveOnly', 1)
          for (const month of [2, 3]) {
            await activate(p.locator('[data-month="' + month + '"]'))
            await testFrame('ObserveOnly', month)
          }
          await p.locator('[data-mode="Decide"]').press('Space')
          await testFrame('Decide', 3)
          check(
            await p.locator('[data-mode="Decide"]:focus-visible').count(),
            key,
            'keyboard focus',
          )
          if (width === 390) await axe(p, key + '-result')
        }
        if (id === 'gardambg') {
          const price = p.locator('#price')
          await price.press('Home')
          check(
            (await p.locator('.verdict strong').textContent()) === '0%' &&
              (await p.locator('#per-100g').textContent()) === 'Rp3,800 vs Rp3,800' &&
              (await p.locator('#line-delta').textContent()) === 'Rp0',
            key,
            'price floor',
          )
          await price.evaluate((e) => {
            e.value = '655500'
            e.dispatchEvent(new Event('input'))
          })
          check(
            (await p.locator('.verdict strong').textContent()) === '+15%' &&
              (await p.locator('.clear').count()),
            key,
            'threshold',
          )
          await price.press('ArrowRight')
          await price.press('ArrowRight')
          check((await p.locator('.verdict span').textContent()) === 'Review price', key, 'flag')
          await activate(p.getByRole('button', { name: 'Reset example' }))
          check(
            (await price.inputValue()) === '855000' &&
              (await p.locator('.verdict strong').textContent()) === '+50%' &&
              (await p.locator('#line-delta').textContent()) === '+Rp285,000',
            key,
            'reset price',
          )
          if (width === 1366) {
            await p.evaluate(() => document.querySelector('.skip')?.blur?.())
            const receiptBuf = await p
              .locator('#receipt-check')
              .screenshot({ animations: 'disabled' })
            await sharp(receiptBuf)
              .webp({ quality: 92 })
              .toFile(out + '/gardambg-receipt.webp')
          }
          const activePanel = p.locator('[data-state]:visible')
          check(
            (await activePanel.getAttribute('data-state')) === 'persisted',
            key,
            'default state',
          )
          await p.locator('[name="garda-state"]:checked').press('ArrowRight')
          check(
            (await p.locator('#architecture .tabs label:has(input:focus-visible)').count()) === 1 &&
              (await activePanel.getAttribute('data-state')) === 'seed',
            key,
            'keyboard architecture state',
          )
          for (const state of ['seed', 'offline', 'persisted']) {
            await activate(p.locator(`#architecture .tabs label:has([value="${state}"])`))
            check(
              (await activePanel.getAttribute('data-state')) === state &&
                (await activePanel.locator('img').evaluate((img) => img.naturalWidth > 0)),
              key,
              'architecture-' + state,
            )
            await geometry(p, key + ' architecture-' + state)
            if (state === 'seed' && [390, 1366].includes(width)) {
              await p.evaluate(() => {
                document.querySelector('.skip')?.blur?.()
                document
                  .querySelector('#architecture')
                  ?.scrollIntoView({ block: 'start', behavior: 'instant' })
              })
              const sysBuf = await p.locator('#architecture').screenshot({ animations: 'disabled' })
              await sharp(sysBuf)
                .webp({ quality: 92 })
                .toFile(out + '/gardambg-system-' + width + '.webp')
            }
          }
          check(
            (await p.locator('.gallery a').count()) === 3 &&
              (await p.locator('.sources a').getAttribute('href')) ===
                'https://github.com/GustiMbotenSare/gusti_mboten_sare/tree/overhaul-r2',
            key,
            'source',
          )
        }
        if (expected > 1) {
          if (id === 'home') {
            await activate(p.getByRole('button', { name: 'Next print' }))
            const second = await p.locator('[data-plate]').nth(1).getAttribute('aria-label')
            check(
              (await p.locator('#plate-name').textContent()).includes(second.slice(5)),
              key,
              'next',
            )
            await geometry(p, key + ' next')
            await activate(p.getByRole('button', { name: 'Previous print' }))
            if (!fixtures) {
              for (const name of [
                'Blocky Shorts',
                'Claudia',
                'Ravenfield Chat Reborn',
                'GardaMBG',
                'Genesis',
              ]) {
                await activate(p.getByRole('button', { name: 'Previous print' }))
                check(
                  (await p.locator('#plate-name').textContent()).includes(name),
                  key,
                  name + ' print',
                )
                await geometry(p, key + ' ' + name + ' print')
              }
            }
          } else if (id === 'playground') {
            const current = () => p.locator('[data-copy]:visible .display').textContent()
            const migration = p.locator('#migration')
            const population = async () =>
              (await migration.locator('[data-count]').allTextContents()).join('/')
            check((await population()) === '19/1', key, 'initial move')
            for (const month of [1, 2]) {
              const input = p.locator('#month-' + month)
              await input.fill('79')
              check((await population()) === '19/1', key, 'below threshold', month)
              await input.press('ArrowRight')
              check((await population()) === '20/0', key, 'threshold', month)
              await input.press('ArrowLeft')
            }
            await activate(p.getByRole('button', { name: 'Reset rations' }))
            check(
              (await p.locator('#month-1').inputValue()) === '50' &&
                (await p.locator('#month-2').inputValue()) === '50',
              key,
              'ration reset',
            )
            const route = () => migration.locator('.strip .position').allTextContents()
            const trial = async (id) => {
              await geometry(p, key + ' ' + id)
              if ([390, 1366].includes(width)) {
                await p.mouse.move(0, 0)
                const buf = await migration.screenshot({ animations: 'disabled' })
                await sharp(buf)
                  .webp({ quality: 92 })
                  .toFile(out + '/migration-' + id + '-' + width + '.webp')
              }
            }
            check((await route()).join() === 'A,A→B,B,B,B,B,B,B', key, 'normal journey')
            await activate(migration.locator('#drought'))
            check(
              (await population()) === '19/1' &&
                (await migration.locator('[data-reason]').textContent()).includes('remembers'),
              key,
              'remembered shortage',
            )
            await trial('drought')
            await activate(migration.locator('.memory label').first())
            check(
              (await route()).join() === 'A,A→B,B,B→A,A,A→B,B,B→A' &&
                (await population()) === '20/0',
              key,
              'short memory',
            )
            await trial('loop')
            await migration.locator('input[name=recall]:checked').press('ArrowRight')
            check((await route()).join() === 'A,A→B,B,B,B,B→A,A,A', key, 'four month recall')
            await activate(migration.locator('.strip button').nth(5))
            check(
              (await population()) === '20/0' &&
                (await migration.locator('[data-reason]').textContent()).includes('forgotten'),
              key,
              'return crossing',
            )
            await migration.locator('#valley-b').fill('80')
            check(
              (await population()) === '19/1' &&
                (await migration.locator('[data-total]').textContent()) === '1 crossing',
              key,
              'B recovery',
            )
            await activate(migration.locator('#restore'))
            check(
              (await migration.locator('#valley-b').inputValue()) === '100' &&
                (await migration.locator('[name=recall]:checked').inputValue()) === '8' &&
                (await migration.locator('.strip button').nth(1).getAttribute('aria-pressed')) ===
                  'true',
              key,
              'default scenario',
            )
            await activate(p.locator('a[href="#forms"]'))
            await activate(p.getByRole('button', { name: 'Next form' }))
            check((await current()) === 'Drift', key, 'next')
            await geometry(p, key + ' next')
            await p.keyboard.press('ArrowLeft')
            check((await current()) === 'Phase Shift', key, 'previous')
            await activate(p.locator('#start'))
            check(await p.locator('canvas').isVisible(), key, 'webgl')
            await p.locator('#rotation').press('ArrowRight')
            check((await p.locator('#rotation').inputValue()) === '1', key, 'rotate')
            await p.locator('#ridges').press('ArrowLeft')
            check((await p.locator('#ridges').inputValue()) === '159', key, 'ridges')
            if (width === 1366) {
              const box = await p.locator('canvas').boundingBox()
              await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
              await p.mouse.down()
              await p.mouse.move(box.x + box.width / 2 + 90, box.y + box.height / 2, { steps: 6 })
              await p.mouse.up()
              check(Number(await p.locator('#rotation').inputValue()) > 50, key, 'drag')
            }
            await activate(p.locator('#reset'))
            check(
              (await p.locator('#rotation').inputValue()) === '0' &&
                (await p.locator('#ridges').inputValue()) === '160',
              key,
              'reset',
            )
            await activate(entries.last())
            check((await current()) === 'Orbit', key, 'selector')
            await geometry(p, key + ' live')
            if ([1366, 390].includes(width)) {
              await capture(p, key + '-live')
              await axe(p, key + '-live')
            }
          } else {
            if (width > 768) {
              await entries.first().hover()
              check(
                await entries.first().evaluate((e) => e.classList.contains('active')),
                key,
                'hover',
              )
            }
            await p.locator('select').selectOption('Software')
            check(
              (await p.locator('[data-entry]:visible').count()) ===
                (await p.locator('[data-entry][data-category=Software]').count()),
              key,
              'filter',
            )
            await p.locator('select').selectOption('')
            await activate(p.getByRole('button', { name: 'Grid' }))
            check(await p.locator('#work.grid').count(), key, 'grid')
            await geometry(p, key + ' grid')
            const arranged = await entries.first().evaluate((entry) => {
              const image = entry.querySelector('.thumb').getBoundingClientRect()
              const title = entry.querySelector('h2').getBoundingClientRect()
              const arrow = entry.querySelector('svg').getBoundingClientRect()
              return Math.min(title.top, arrow.top) >= image.bottom
            })
            check(arranged, key, 'grid caption must sit below image')
            if (!fixtures && [390, 1366].includes(width)) await capture(p, key + '-grid')
          }
        }
        if (fixtures && width === 1366) await capture(p, key)
        if (!fixtures && width === 1366 && !route.startsWith('/work/') && id !== 'profile') {
          if (id === 'archive') await p.locator('select').selectOption('Software')
          const returnURL = id === 'home' ? url + '/#work' : p.url()
          const link = p
            .locator(id === 'playground' ? '.actions a' : '[data-entry]:visible')
            .first()
          await link.focus()
          await p.keyboard.press('Enter')
          await p.waitForURL('**/work/**')
          check(await p.locator('main h1').count(), key, 'detail')
          if (id !== 'playground')
            check(
              p.url() === url + (id === 'home' ? '/work/genesis/' : '/work/gardambg/'),
              key,
              'featured project',
            )
          await p.locator('#back').click()
          await p.waitForURL(returnURL)
          if (id === 'archive')
            check(
              (await p.locator('#work.grid').count()) &&
                (await p.locator('select').inputValue()) === 'Software',
              key,
              'saved filter',
            )
          if (id === 'playground')
            check(
              (await p.locator('[data-copy]:visible .display').textContent()) === 'Orbit',
              key,
              'saved form',
            )
        }
      } catch (e) {
        check(false, key, e.message.slice(0, 260))
      } finally {
        await context.close()
      }
    }
    if (!fixtures) {
      const page = await browser.newPage({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 844 },
      })
      await page.goto(url + route)
      check((await page.locator('a' + selector + ':visible').count()) === expected, id, 'noJS')
      if (id === 'playground') {
        check(
          (await page.locator('#rations').isHidden()) &&
            (await page.locator('.timeline').isHidden()) &&
            (await page.locator('#migration').innerText()).includes('half a ration') &&
            (await page.locator('#migration .context a').isVisible()),
          id,
          'static migration',
        )
      }
      if (id === 'ravenfield') {
        await page.locator('.picks label:has([value="scout"])').click()
        await page.locator('#scene-scout input').check()
        check(await page.locator('#scene-scout .silence').isVisible(), id, 'noJS director')
      }
      if (id === 'shorts') {
        check(
          (await page.locator('video[controls]:visible').count()) === 3 &&
            (await page.locator('audio[controls]:visible').count()) === 2 &&
            (await page.locator('.chapters:visible').count()) === 0,
          id,
          'native media without JS',
        )
      }
      if (id === 'claudia') {
        await page.locator('.events label:has([value=raid])').click()
        await page.locator('.tones label:has([value=Sarcastic])').click()
        check(
          await page
            .locator('[data-scene=raid] [data-tone=Sarcastic][data-mood=Alert]')
            .isVisible(),
          id,
          'noJS dialogue',
        )
      }
      if (id === 'genesis')
        check(
          (await page.locator('[data-frame="Decide2"]').isVisible()) &&
            !(await page.locator('#replay button:visible').count()) &&
            (await page.locator('#replay').innerText()).includes('all twenty remain'),
          id,
          'static replay',
        )
      if (id === 'gardambg') {
        check(
          (await page.locator('.verdict strong').textContent()) === '+50%' &&
            !(await page.locator('#price').isVisible()),
          id,
          'static receipt',
        )
        await page.locator('#architecture .tabs label:has([value="offline"])').click()
        check(
          await page.locator('[data-state="offline"]').isVisible(),
          id,
          'noJS architecture state',
        )
      }
      await page.close()
    }
    console.log(id, 'tested', count)
  }
  if (!fixtures) {
    const context = await browser.newContext()
    const p = await context.newPage()
    attach(p, 'links')
    const urls = [
      '/',
      '/404.html',
      '/profile/',
      '/archive/',
      '/work/gardambg/',
      '/work/genesis/',
      '/work/claudia/',
      '/work/blocky-shorts/',
      '/work/ravenfield/',
      '/work/stadium-defense-gdd/',
      '/work/terrain/',
      '/work/signal/',
      '/work/phase-shift/',
    ]
    for (const route of urls) {
      await p.goto(url + route)
      await axe(p, route)
      const broken = await p.evaluate(() =>
        [...document.links]
          .filter(
            (a) =>
              a.hash &&
              a.pathname === location.pathname &&
              !document.getElementById(a.hash.slice(1)),
          )
          .map((a) => a.href),
      )
      check(!broken.length, route, 'anchors', broken)
      for (const href of await p
        .locator('a[href]')
        .evaluateAll((as) => as.filter((a) => a.origin === location.origin).map((a) => a.pathname)))
        check(
          urls.includes(href) ||
            ((href.startsWith('/art/') || href.startsWith('/_astro/')) &&
              (await p.request.get(url + href)).ok()),
          route,
          'unknown path',
          href,
        )
    }
    await context.close()
  }
} finally {
  await browser.close()
  server.close()
  await fs.writeFile(
    out + '/checks.json',
    JSON.stringify({ count, metrics, audits, problems }, null, 2) + '\n',
  )
}
assert.equal(problems.length, 0, 'Review ' + out + '/checks.json')
console.log('All checks passed')
