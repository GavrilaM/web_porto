import { spawn } from 'node:child_process'
import fs from 'node:fs/promises'
import { serve } from './server.mjs'
const { server, url } = await serve()
const results = []
await fs.mkdir('docs/integrated', { recursive: true })
await fs.mkdir('.local', { recursive: true })
try {
  for (const [id, path] of Object.entries({
    home: '/',
    profile: '/profile/',
    gardambg: '/work/gardambg/',
    genesis: '/work/genesis/',
    claudia: '/work/claudia/',
    shorts: '/work/blocky-shorts/',
    ravenfield: '/work/ravenfield/',
    archive: '/archive/',
  })) {
    const file = '.local/lab-' + id + '.json'
    await new Promise((resolve, reject) => {
      const proc = spawn(
        process.execPath,
        [
          'node_modules/lighthouse/cli/index.js',
          url + path,
          '--quiet',
          '--chrome-flags=--headless --disable-extensions',
          '--output=json',
          '--output-path=' + file,
          '--only-categories=performance,accessibility,best-practices,seo',
        ],
        { windowsHide: true, stdio: 'inherit' },
      )
      proc.on('exit', (code) => (code ? reject(new Error('Lighthouse failed ' + code)) : resolve()))
    })
    const report = JSON.parse(await fs.readFile(file, 'utf-8'))
    const { categories, audits } = report
    const row = {
      id,
      version: report.lighthouseVersion,
      formFactor: report.configSettings.formFactor,
      scores: Object.fromEntries(
        Object.entries(categories).map(([k, v]) => [k, Math.round(v.score * 100)]),
      ),
      LCP: Math.round(audits['largest-contentful-paint'].numericValue),
      CLS: audits['cumulative-layout-shift'].numericValue,
      bytes: audits['total-byte-weight']?.numericValue,
      issues: Object.values(audits)
        .filter((a) => a.score !== null && a.score < 0.9)
        .map((a) => a.id),
    }
    console.log(row)
    results.push(row)
  }
  await fs.writeFile('docs/integrated/lab.json', JSON.stringify(results, null, 2) + '\n')
} finally {
  server.close()
}
