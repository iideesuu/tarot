import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

const root = '/site'
const port = Number(process.env.PORT || 8080)
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp'
}

async function send(response, file, status = 200) {
  const content = await readFile(file)
  response.writeHead(status, {
    'content-type': types[extname(file)] ?? 'application/octet-stream',
    'cache-control': file.startsWith(root + '/_astro/') ? 'public, max-age=604800' : 'no-cache'
  })
  response.end(content)
}

createServer(async (request, response) => {
  try {
    const [raw, query] = request.url.split('?', 2)
    const pathname = decodeURIComponent(raw)
    const path = resolve(root, '.' + pathname)
    if (path === root || path.startsWith(root + sep)) {
      try {
        await send(response, pathname.endsWith('/') ? resolve(path, 'index.html') : path)
        return
      } catch (error) {
        if (error.code === 'EISDIR') {
          const location = encodeURI(pathname).replace(/^\/+/, '/') + '/' + (query ? '?' + query : '')
          response.writeHead(301, { location }).end()
          return
        }
        if (!['ENOENT', 'ENOTDIR'].includes(error.code)) throw error
      }
    }
    await send(response, root + '/404.html', 404)
  } catch (error) {
    response.writeHead(error instanceof URIError ? 400 : 500).end()
  }
}).listen(port, '0.0.0.0', () => console.log(`Tarot site listening on :${port}`))
