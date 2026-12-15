import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { tarotCards } from '../src/data/cards.ts'

const root = process.argv[2] ?? 'dist'
const read = file => readFileSync(join(root, file), 'utf8')
const files = new Set(readdirSync(root, { recursive: true }).filter(file => statSync(join(root, file)).isFile()))
const origin = 'https://tarot.deesuu.com'
const deck = [...tarotCards.map(card => 'deck/' + card.id + '.svg'), 'deck/back.svg']
assert.equal(new Set(deck.map(read)).size, 79, '牌面或牌背存在重复')
for (const file of ['.nojekyll', 'CNAME', 'robots.txt', 'favicon.svg', 'third-party-notices.txt',
  'starlight.svg', 'orrery.svg', 'horizon.svg', ...deck]) {
  assert.equal(read(file), readFileSync('public/' + file, 'utf8'), '静态资源未同步 ' + file)
}
assert.equal(read('CNAME').trim(), new URL(origin).hostname)
assert.ok(read('robots.txt').includes(origin + '/sitemap.xml'))
assert.ok(read('404.html').includes('content="noindex"'))
const pages = [...files].filter(file => file.endsWith('index.html'))
const expected = ['index.html', 'cards/index.html', 'draw/index.html', 'guide/index.html', 'natal-chart/index.html',
  ...tarotCards.map(card => `cards/${card.id}/index.html`)]
assert.deepEqual(pages.sort(), expected.sort(), '静态页面与预期路由不一致')
const locations = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
const urls = pages.map(file => origin + '/' + file.slice(0, -'index.html'.length))
assert.deepEqual(locations.sort(), urls.sort(), '站点地图与页面不一致')

const references = new Set()
for (const file of [...pages, '404.html']) {
  const html = read(file)
  const url = origin + '/' + file.replace(/index\.html$/, '')
  assert.equal(html.match(/<h1\b/g)?.length, 1, file + ' 主标题缺失或重复')
  if (file !== '404.html') {
    assert.ok(html.includes(`rel="canonical" href="${url}"`), file + ' canonical 不匹配')
    assert.ok(html.includes(`property="og:url" content="${url}"`), file + ' 分享 URL 不匹配')
  }
  for (const [, ref] of html.matchAll(/\s(?:href|src|component-url|renderer-url)="([^"]+)"/g)) {
    const target = new URL(ref, url)
    if (target.origin !== origin) continue
    const name = decodeURIComponent(target.pathname.slice(1)) + (target.pathname.endsWith('/') ? 'index.html' : '')
    assert.ok(files.has(name), `${file} 引用了不存在的文件 ${ref}`)
    references.add(name)
  }
}
for (const file of pages) assert.ok(references.has(file), '没有站内入口 ' + file)
assert.ok([...references].some(file => file.startsWith('_astro/')))
console.log(`静态校验通过，${pages.length} 个收录页面、404、站点地图、域名文件和站内资源均已检查。`)
