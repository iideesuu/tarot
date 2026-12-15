import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium } from 'playwright-core'

const origin = 'http://127.0.0.1:8080'
const server = spawn(process.execPath, ['/server.mjs'], { stdio: 'inherit' })
const historyKey = 'moli-tarot-history'
const errors = []
let browser

async function visit(page, path) {
  const response = await page.goto(origin + path)
  assert.equal(response.status(), 200, path)
  if (path.startsWith('/draw/') || path.startsWith('/natal-chart/')) {
    await page.waitForSelector('astro-island:not([ssr])', { state: 'attached' })
  }
  await checkWidth(page)
}

async function checkWidth(page) {
  const excess = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  assert.ok(excess <= 1, page.url() + ' 横向溢出 ' + excess)
}

async function library(page) {
  await visit(page, '/cards/')
  const visible = page.locator('.library-card:visible')
  assert.equal(await visible.count(), 78)
  await page.selectOption('#card-suit', 'cups')
  assert.equal(await visible.count(), 14)
  await page.fill('#card-search', 'The Moon')
  assert.ok(await page.isVisible('#no-results'))
  await page.selectOption('#card-suit', 'all')
  assert.equal(await visible.count(), 1)
  assert.equal(await visible.getAttribute('href'), '/cards/the-moon/')
  await page.fill('#card-search', '冒险失控')
  assert.ok(await page.isVisible('a[href="/cards/the-fool/"] .reverse-terms'))
  await page.click('#clear-filters')
  assert.equal(await visible.count(), 78)
  await visit(page, '/cards/the-fool/')
  assert.equal(await page.locator('h1').textContent(), '愚人')
  assert.equal(await page.locator('.keyword-row').count(), 2)
  console.log('✓ 百科筛选、正逆位关键词、清除与详情')
}

async function readings(page) {
  await visit(page, '/draw/?topic=growth&spread=single')
  assert.equal(await page.inputValue('.setup-fields select'), 'growth')
  await page.fill('.setup-fields input', '本次不保存的问题')
  await page.click('.draw-button')
  assert.equal(await page.locator('.result-card').count(), 1)
  assert.equal(await page.evaluate(() => document.activeElement.id), 'reading-title')
  const stored = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), historyKey)
  assert.equal((await stored())[0].question, undefined)
  await page.click('.result-header button')
  await page.click('.spread-option:nth-child(2)')
  await page.fill('.setup-fields input', '我在担心什么？')
  await page.click('.history-options label')
  await page.click('.reversed-toggle label')
  await page.click('.draw-button')
  assert.equal(await page.locator('.history-item').count(), 0)
  assert.equal(await page.locator('.result-card').count(), 3)
  assert.equal(await page.locator('.revealed-card.reversed').count(), 0)
  const [latest] = await stored()
  assert.equal(latest.question, '我在担心什么？')
  assert.equal(latest.cards.length, 3)
  await checkWidth(page)

  // Simulate an older record with shuffled positions alongside a damaged one.
  await page.evaluate(({ key, latest }) => {
    localStorage.setItem(key, JSON.stringify([null, { ...latest, cards: latest.cards.reverse() }]))
  }, { key: historyKey, latest })
  await page.reload()
  await page.click('.history-item')
  const urls = await page.locator('.card-link').evaluateAll(links => links.map(link => link.pathname))
  assert.deepEqual(urls, latest.cards.map(item => '/cards/' + item.cardId + '/'))
  assert.equal(await page.evaluate(() => document.activeElement.id), 'reading-title')
  await page.click('.result-header button')
  await page.click('.mode-switch button:nth-child(2)')
  await page.click('.spread-option:nth-child(2)')
  const selects = page.locator('.manual-row select')
  for (let i = 0; i < 3; i++) await selects.nth(i).selectOption('the-fool')
  await page.click('.draw-button')
  assert.ok(await page.isVisible('.form-error'))
  await selects.nth(1).selectOption('the-star')
  await selects.nth(2).selectOption('the-moon')
  await page.locator('.orientation-switch').first().locator('button').last().click()
  await page.click('.draw-button')
  assert.equal(await page.locator('.revealed-card.reversed').count(), 1)
  assert.equal(await page.locator('.card-link').first().getAttribute('href'), '/cards/the-fool/')
  await page.click('.result-header button')
  await page.locator('.history-remove').first().click()
  assert.equal((await stored()).length, 1)
  await page.click('.history-strip .text-link')
  assert.equal(await stored(), null)
  console.log('✓ 随机抽牌、问题隐私、乱序历史恢复、手动重复校验、逆位与删除')
}

async function astrology(page) {
  await visit(page, '/natal-chart/')
  assert.ok(await page.locator('.astro-field input, .astro-field select').evaluateAll(
    fields => fields.every(field => parseFloat(getComputedStyle(field).fontSize) >= 16)))
  const cityIds = await page.locator('#birth-city option').evaluateAll(nodes => nodes.map(node => node.value))
  assert.equal(new Set(cityIds).size, cityIds.length)
  await page.click('.astro-submit')
  await page.waitForSelector('.astro-wheel')
  const markers = await page.locator('.astro-wheel circle[r="15"]').evaluateAll(nodes =>
    nodes.map(node => [node.cx.baseVal.value, node.cy.baseVal.value]))
  assert.equal(markers.length, 10)
  for (const [index, [x, y]] of markers.entries()) {
    for (const [a, b] of markers.slice(index + 1)) {
      assert.ok(Math.hypot(a - x, b - y) >= 30, '星体标记重叠')
    }
  }
  assert.equal(await page.locator('.astro-house-label').count(), 12)
  assert.equal(await page.locator('.astro-placement').count(), 10)
  await checkWidth(page)
  await page.click('.astro-result-header button')
  await page.selectOption('#birth-city', 'new-york')
  await page.fill('input[type=date]', '2024-03-10')
  await page.fill('input[type=time]', '02:30')
  assert.ok(await page.isDisabled('.astro-submit'))
  await page.fill('input[type=date]', '2024-11-03')
  await page.fill('input[type=time]', '01:30')
  await page.selectOption('.astro-full-row select', 'later')
  await page.click('.astro-submit')
  assert.match(await page.innerText('.astro-result-header'), /UTC-05:00/)
  await page.click('.astro-result-header button')
  await page.fill('input[type=date]', '2024-07-01')
  await page.fill('input[type=time]', '12:00')
  await page.click('.astro-submit')
  assert.match(await page.innerText('.astro-result-header'), /UTC-04:00/)
  assert.match(await page.innerText('.astro-axis-card'), /处女座/)
  assert.match(await page.locator('.astro-placement').last().innerText(), /水瓶座[\s\S]*逆行/)
  console.log('✓ 星盘计算、标记避让、夏令时跳时和回拨、冥王星逆行')
}

try {
  for (let i = 0; i < 50; i++) {
    if (await fetch(origin).then(r => r.ok).catch(() => false)) break
    await delay(100)
  }
  const missing = await fetch(origin + '/missing-page/')
  assert.equal(missing.status, 404)
  assert.match(await missing.text(), /noindex/)
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  const page = await browser.newPage({ viewport: { width: 375, height: 820 }, locale: 'zh-CN', reducedMotion: 'reduce' })
  page.setDefaultTimeout(7000)
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
  page.on('request', req => { if (!req.url().startsWith(origin + '/')) errors.push(req.url()) })
  await visit(page, '/')
  await visit(page, '/guide/')
  await library(page)
  await readings(page)
  await astrology(page)
  await page.setViewportSize({ width: 1280, height: 900 })
  await checkWidth(page)
  await visit(page, '/')
  const plain = await browser.newPage({ javaScriptEnabled: false })
  await visit(plain, '/cards/')
  assert.equal(await plain.locator('.library-card:visible').count(), 78)
  assert.deepEqual(errors, [])
  console.log('✓ 404、移动版与桌面版、无脚本百科，无外站请求或浏览器错误')
} finally {
  await browser?.close()
  server.kill()
}
