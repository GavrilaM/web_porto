import { readdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const files = readdirSync('dist', { recursive: true, withFileTypes: true }).filter((f) =>
  f.isFile(),
)
const origin = 'https://webporto-alpha-six.vercel.app'
const paths = files.map((file) => (file.parentPath + '/' + file.name).replaceAll('\\', '/'))
for (const required of ['robots.txt', 'sitemap.xml', 'og-image.png', 'archive/index.html']) {
  assert(paths.includes('dist/' + required), 'Missing release file: ' + required)
}
const robots = readFileSync('dist/robots.txt', 'utf8')
assert(robots.includes('Sitemap: ' + origin + '/sitemap.xml'), 'robots.txt sitemap')
const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
for (const route of ['/', '/archive/', '/profile/', '/work/gardambg/', '/work/genesis/', '/work/claudia/', '/work/blocky-shorts/', '/work/ravenfield/', '/work/stadium-defense-gdd/']) {
  assert(sitemap.includes('<loc>' + origin + route + '</loc>'), 'Sitemap route: ' + route)
}
for (const file of files) {
  const path = (file.parentPath + '/' + file.name).replaceAll('\\', '/')
  assert(!/^dist\/(art|a|b|c|playground|studies)\//.test(path), path)
  if (path.endsWith('.html')) {
    const html = readFileSync(path, 'utf8')
    if (path === 'dist/archive/index.html')
      assert((html.match(/<a[^>]*\bdata-entry\b/g) || []).length === 6, 'Archive must list six projects')
    assert(html.includes('Gavrila home'), 'Check public name on ' + path)
    assert(!/name=["']robots["'][^>]*noindex/i.test(html), 'Release must be indexable: ' + path)
    assert(!/\u2014|&mdash;|&#8212;|&#x2014;/i.test(html), 'No em dash: ' + path)
    assert(!/href=["']tel:|itemprop=["']telephone|["']telephone["']\s*:/i.test(html), path)
    const route = path === 'dist/404.html' ? null : path.slice('dist'.length).replace(/index\.html$/, '')
    if (route === null) {
      assert(!/rel=["']canonical["']/i.test(html), 'No canonical on 404: ' + path)
      assert(!/og:url/i.test(html), 'No og:url on 404: ' + path)
    } else {
      const url = origin + route
      assert(html.includes('<link rel="canonical" href="' + url + '"'), 'Canonical: ' + path)
      assert(html.includes('<meta property="og:url" content="' + url + '"'), 'og:url: ' + path)
      assert(html.includes('<meta property="og:image" content="' + origin + '/og-image.png"'), 'og:image: ' + path)
      assert(html.includes('summary_large_image'), 'Large twitter card: ' + path)
    }
  }
  if (/\.(html|css|js|json|xml|txt)$/.test(path)) {
    const text = readFileSync(path, 'utf8')
    assert(!/lorem ipsum|data-study|\/art\/|\/studies\/|\/work\/(phase-shift|terrain|signal)\//i.test(text), path)
    assert(!/\u2014|&mdash;|&#8212;|&#x2014;/i.test(text), 'No em dash: ' + path)
  }
}
console.log('Static release checked:', files.length, 'files')
