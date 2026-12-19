import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, extname, sep } from 'node:path'
export async function serve(dir = '.preview') {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1')
    const path = resolve(dir, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''))
    const type = {
      '.html': 'text/html; charset=utf-8',
      '.css': 'text/css',
      '.woff2': 'font/woff2',
      '.webp': 'image/webp',
      '.js': 'text/javascript',
      '.svg': 'image/svg+xml',
      '.mp4': 'video/mp4',
      '.mp3': 'audio/mpeg',
      '.vtt': 'text/vtt; charset=utf-8',
    }
    try {
      if (!path.startsWith(resolve(dir) + sep)) throw Error()
      const data = await readFile(path)
      const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
      if (range) {
        const start = Number(range[1])
        const end = Math.min(data.length - 1, Number(range[2] || data.length - 1))
        if (start > end) {
          res.writeHead(416, { 'Content-Range': 'bytes */' + data.length })
          return res.end()
        }
        res.writeHead(206, {
          'Content-Type': type,
          'Content-Range': `bytes ${start}-${end}/${data.length}`,
          'Content-Length': end - start + 1,
          'Accept-Ranges': 'bytes',
        })
        return res.end(data.subarray(start, end + 1))
      }
      res.writeHead(200, { 'Content-Type': type[extname(path)] || 'application/octet-stream' })
      res.end(data)
    } catch {
      res.writeHead(404)
      res.end()
    }
  })
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
  return { server, url: 'http://127.0.0.1:' + server.address().port }
}
