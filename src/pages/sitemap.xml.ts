import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
export const GET: APIRoute = async ({ site }) => {
  const root = (site ?? new URL('https://webporto-alpha-six.vercel.app')).href.replace(/\/$/, '')
  const projects = (await getCollection('projects')).filter((e) => !e.data.draft && !e.data.demo)
  const paths = ['/', '/archive/', '/profile/', ...projects.map((e) => '/work/' + e.data.slug + '/')]
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => '  <url><loc>' + root + p + '</loc></url>').join('\n') +
    '\n</urlset>\n'
  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
