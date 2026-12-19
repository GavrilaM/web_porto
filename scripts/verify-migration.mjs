import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { serve } from './server.mjs'
import assert from 'node:assert/strict'
// Check every month in each C# trace against the static Playground at the 79/80 boundary.
const traces = JSON.parse(await readFile('src/data/genesis-policy.json', 'utf8'))
const { url, server } = await serve()
const b = await chromium.launch({ channel: 'chrome' })
try {
  const p = await b.newPage({ viewport: { width: 360, height: 800 }, reducedMotion: 'reduce' })
  await p.goto(url + '/playground/')
  await p.locator('#rations').waitFor()
  const results = await p.evaluate((traces) => {
    const get = (s) => document.querySelector('#migration ' + s)
    const frames = []
    for (const key of Object.keys(traces)) {
      const [memory, flags] = key.split('-')
      for (const [i, id] of ['month-1', 'month-2', 'valley-b'].entries()) {
        const input = get('#' + id)
        input.value = flags[i] === '1' ? '80' : '79'
        input.dispatchEvent(new Event('input', { bubbles: true }))
      }
      get('[name=recall][value="' + memory + '"]').click()
      for (let tick = 1; tick <= 8; tick++) {
        const step = get('.strip button:nth-child(' + tick + ')')
        step.click()
        frames.push({
          key,
          tick,
          route: step.querySelector('.position').textContent,
          counts: [...document.querySelectorAll('[data-count]')].map((el) =>
            Number(el.textContent),
          ),
          headline: get('figcaption strong').textContent,
          reason: get('[data-reason]').textContent,
          overflow: document.documentElement.scrollWidth > innerWidth,
        })
      }
    }
    return frames
  }, traces)
  assert.equal(results.length, 192)
  let region = 'A'
  for (const { key, tick, route, counts, headline, reason, overflow } of results) {
    if (tick === 1) region = 'A'
    const action = traces[key][tick - 1]
    const original = region
    const ration = key.split('-')[1][region === 'B' ? 2 : tick === 1 ? 0 : 1] === '1' ? 80 : 79
    if (action === 'cross') region = original === 'A' ? 'B' : 'A'
    assert.equal(route, region === original ? region : original + '→' + region)
    assert.deepEqual(counts, region === 'A' ? [20, 0] : [19, 1])
    assert(reason.startsWith(ration + '% in ' + original + '.'))
    assert(
      reason.includes(
        { wait: 'waits', avoid: 'remembers', fed: 'meets', cross: 'lean months' }[action],
      ),
    )
    assert.equal(
      headline,
      'Month ' +
        tick +
        ' · P1 ' +
        (action === 'cross' ? 'crosses to ' : 'stays in ') +
        region +
        '.',
    )
    assert(!overflow)
  }
  console.log('All 192 monthly browser states match policy samples at 79% and 80%')
} finally {
  await b.close()
  server.close()
}
