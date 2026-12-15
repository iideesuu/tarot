/**
 * Original gilded night deck. Generate with Node 24 in a dev container
 * with public/deck writable. Every file is self-contained and font-free.
 * Coordinates are in a 300 × 500 print frame with a 19-unit inner margin.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { tarotCards } from '../src/data/cards.ts'

const out = new URL('../public/deck/', import.meta.url)
mkdirSync(out, { recursive: true })

const ink = '#0e112b', deep = '#191c3e', blue = '#374473', iris = '#8179bf'
const gold = '#e7bc77', pale = '#fff0bd', aqua = '#94d6d1', coral = '#ed9386'
const foil = 'url(#g)', silk = 'url(#s)', hatch = 'url(#h)', glow = 'url(#l)'
const none = 'none'
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const round = n => Math.round(n * 10) / 10
const paint = (fill, stroke, width) => `fill="${fill}" stroke="${stroke}" stroke-width="${width}"`
const p = (d, fill = none, stroke = gold, width = 1.4) => `<path d="${d}" ${paint(fill, stroke, width)}/>`
const line = (d, color = gold, width = 1.2) => p(d, none, color, width)
const shape = (d, fill) => p(d, fill, none, 0)
const circle = (x, y, r, fill = none, stroke = gold, w = 1) => `<circle cx="${x}" cy="${y}" r="${r}" ${paint(fill, stroke, w)}/>`
const place = (x, y, content, size = 1, angle = 0, mirror = false) =>
  `<g transform="translate(${x} ${y})${angle ? ` rotate(${angle})` : ''}${mirror || size !== 1 ? ` scale(${mirror ? -size : size} ${size})` : ''}">${content}</g>`
const pair = content => content + place(300, 0, content, 1, 0, true)
const pairLocal = content => content + place(0, 0, content, 1, 0, true)
const flip = content => content + place(300, 500, content, 1, 180)
const dim = (opacity, content) => `<g opacity="${opacity}">${content}</g>`
const at = (r, deg) => {
  const a = deg * Math.PI / 180
  return [round(r * Math.sin(a)), round(-r * Math.cos(a))]
}
const ray = (r, d, n = 48, color = gold) => line(seq(n, i => {
  const a = i * 360 / n
  return `M${at(r, a)}L${at(r + d * (i % 2 ? .45 : i % 4 ? .75 : 1), a)}`
}), color, .95)
const spire = (r, points = 4, ratio = .23) =>
  'M' + seq(2 * points, i => at(i % 2 ? r * ratio : r, i * 180 / points).join(' ') + ' ') + 'Z'
const gem = (x, y, size, color = pale) => place(x, y, shape(spire(size), color))
const roundel = (x, y, r, color = gold) => place(x, y,
  circle(0, 0, r * 1.8, glow, none) + ray(r + 4, r * .65, 52, color) +
  circle(0, 0, r, none, color, 1.6) + circle(0, 0, r - 4, none, color, .6))
const crescent = (x, y, size, angle = 0) => place(x, y,
  p('M24-39C-8-54-49-29-46 5S-5 61 31 34C-12 33-21-20 24-39Z', foil, pale, 1.4) +
  line('M7-41C-37-35-47 24 7 41M-4-40Q-29-29-33-8', '#875844', 1), size / 46, angle)

function jewel(x, y, r, count = 8) {
  return place(x, y, p(spire(r, count, .36), foil, pale, 1.2)
    + shape(seq(count, i => `M0 0L${at(r - 1, i * 360 / count)}L${at(r * .36, (i + .5) * 360 / count)}Z`), '#a96e4a')
    + circle(0, 0, round(r * .15), pale, ink, 1))
}

function sky(seed) {
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const dust = seq(92, () => `M${round(26 + random() * 247)} ${round(45 + random() * 403)}h.1`)
  return dim(.68, line(dust, pale, 1.6)) + shape(seq(16, () => {
    const x = round(34 + random() * 232), y = round(63 + random() * 340)
    const r = round(2 + random() * 4)
    return `M${x} ${y - r}l1 ${r - 1} ${r - 1} 1 -${r - 1} 1 -1 ${r} -1 -${r} -${r - 1} -1 ${r - 1} -1Z`
  }), gold)
}

// Engraved number punches avoid dependency on Roman numeral font support.
const punches = {
  0: 'M0-7C-7-7-7 7 0 7S7-7 0-7Z',
  I: 'M0-7V7M-2-7H2M-2 7H2',
  V: 'M-5-7L0 7L5-7M-6-7H-3M3-7H6',
  X: 'M-4-7L4 7M4-7L-4 7M-5-7H-2M2-7H5M-5 7H-2M2 7H5',
  A: 'M-5 7L0-7L5 7M-3 2H3M-6 7H-3M3 7H6',
  P: 'M-4 7V-7H0C7-7 7 1 0 1H-4M-6 7H-2',
  N: 'M-5 7V-7L5 7V-7M-7-7H-5M3-7H7M-7 7H-3',
  Q: 'M0-7C-8-7-8 7 0 7S8-7 0-7ZM0 3L6 9',
  K: 'M-4-7V7M5-7L-4 2M-1 0L5 7M-6-7H-2'
}
function number(id) {
  const mark = id.normalize('NFKC')
  const width = letter => letter === 'I' ? 7 : 13
  let x = -[...mark].reduce((acc, ch) => acc + width(ch), 0) / 2
  return [...mark].map(ch => {
    const start = x + width(ch) / 2
    x += width(ch)
    return place(start, 0, line(punches[ch], pale, 1.8))
  }).join('')
}

const corners = flip(pair(
  line('M13 66V14H66M17 49Q42 44 48 18M23 45Q41 41 45 23M18 77V51Q51 45 51 19H89', gold, 1.2)
  + p('M17 17Q40 16 29 27Q18 40 17 17ZM17 17L30 30', foil, gold, .85)
  + gem(39, 38, 5, gold) + gem(16, 68, 3, gold)
))
const frame = `<rect x="6" y="6" width="288" height="488" rx="9" fill="none" stroke="url(#g)" stroke-width="2"/>
<rect x="10" y="10" width="280" height="480" rx="6" fill="none" stroke="#c7955f" stroke-width=".7"/>`
  + line('M18 51V449Q45 454 51 482H249Q255 454 282 449V51Q255 46 249 18H51Q45 46 18 51Z', foil, 1.5)
  + corners + flip(pair(gem(14, 250, 4, gold) + line('M14 88V232M14 240v2M60 14H123', gold, .75)))
const panel = 'M19 52V448Q47 454 52 481H248Q254 454 281 448V52Q254 46 248 19H52Q46 46 19 52Z'
const crest = pair(line('M44 61Q83 26 121 32L133 18M54 60Q82 37 113 37L121 44H143', gold, .95) + gem(92, 42, 5, gold))
  + p('M113 19H187L194 30L181 48H119L106 30Z', ink, gold, 1.5)
const foot = pair(line('M44 446Q80 475 146 469M78 458Q98 468 131 463', gold, 1.2))
  + circle(150, 468, 12, ink, gold) + gem(150, 468, 9)
const defs = `<defs>
<linearGradient id="g" x2=".65" y2="1"><stop stop-color="#ffefb3"/><stop offset=".46" stop-color="#e6ac62"/><stop offset=".72" stop-color="#ffe9ac"/><stop offset="1" stop-color="#b97c47"/></linearGradient>
<linearGradient id="s" x2=".48" y2="1"><stop stop-color="#a09bde"/><stop offset=".45" stop-color="#7169ab"/><stop offset="1" stop-color="#343461"/></linearGradient>
<radialGradient id="n" cy=".42" r=".72"><stop stop-color="#39446c"/><stop offset=".48" stop-color="#23264e"/><stop offset="1" stop-color="#0c1028"/></radialGradient>
<radialGradient id="l"><stop stop-color="#ffe3ab" stop-opacity=".46"/><stop offset=".55" stop-color="#be9ede" stop-opacity=".16"/><stop offset="1" stop-color="#aa90be" stop-opacity="0"/></radialGradient>
<pattern id="h" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(36)"><path d="M0 0v5" stroke="#fce3ac" stroke-width="1" opacity=".6"/></pattern>
<clipPath id="b"><path d="${panel}"/></clipPath>
</defs>`

function print(id, scene, label = '') {
  const front = Boolean(label)
  const body = (front ? sky(tarotCards.findIndex(card => card.id === id) + 121) : '') + scene
  const badge = front ? crest + place(150, 33, number(label)) + foot : ''
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 500" width="300" height="500" stroke-linecap="round" stroke-linejoin="round">
${defs}
<rect width="300" height="500" rx="10" fill="${ink}"/>
<g clip-path="url(#b)">${shape(panel, 'url(#n)')}${body}</g>
${frame}${badge}
</svg>
`
  writeFileSync(new URL(id + '.svg', out), svg)
}

function foliage(x, y, angle = 0, scale = 1, color = aqua) {
  return place(x, y, line('M0 0Q-2-47 11-98', gold, 1.6)
    + seq(5, i => place(round(.5 * i * i), -6 - i * 18, p('M0 0Q-18-5-20-26Q0-20 0 0Z', color, gold, 1) + line('M0 0L-15-19', ink, .85), 1 - i * .09, 0, i % 2))
    + p('M10-89Q2-104 17-117Q23-101 10-89Z', foil, gold, .7), scale, angle)
}

const ridges = (y = 284) => place(0, y,
  p('M8 24L43-18L74 5L110-41L142-9L161-20L174-9L221-51L264-2L288-32V219H8Z', blue, iris)
  + shape('M43-18L74 5L57 3L45-10L35 0ZM110-41L142-9L119-17L114-14L106-24L91-18ZM221-51L264-2L238-20L227-18L218-34L201-28L205-34Z', aqua)
  + shape('M110-41L142-9L161-20L173-9L221-51L256 28L172 44Z', hatch)
  + p('M0 8L35-2L86 23L138 8L170 17L245-14L300 22V216H0Z', deep, '#9287bc')
  + line('M33 8L77 30L126 18M218 6L249-5L289 19M109 27L146 20', iris, 1))
function lake(y = 340) {
  const surf = seq(16, i => `M10 ${i * 9}q32 -${2 + i % 5} 63 0t63 0t63 0t63 0t63 0`)
  return place(0, y, shape('M9 0H291V230H9Z', '#18304b') + dim(.55, line(surf, aqua, 1.15))
    + line('M20 1H280M123 8h53M137 14h48M113 24h52M146 29h19M122 37h65M106 48h44M135 60h52M115 71h58M140 87h14', gold, 1.65))
}

function emblem() {
  const petals = seq(12, i => place(0, 0, p('M0-10Q-36-47 0-86Q36-47 0-10Z', none, gold, 1.1), 1, i * 30))
  const crown = pair(line('M22 130Q97 132 150 53M22 166Q123 129 150 53M22 217Q67 122 150 53', gold, 1)
    + place(50, 69, jewel(0, 0, 15), .95) + foliage(49, 174, 27, .7, iris))
    + circle(150, 96, 35, ink, gold, 1.6) + crescent(150, 96, 26, -55) + gem(160, 90, 11)
  return dim(.85, sky(385) + flip(crown)) + place(150, 250,
    circle(0, 0, 127, glow, gold) + circle(0, 0, 120, deep, gold, 2)
    + ray(96, 22, 72) + circle(0, 0, 93, ink, gold, 1.8) + petals
    + circle(0, 0, 55, deep, gold) + jewel(0, 0, 50)
    + p('M-29 0Q0-28 29 0Q0 28-29 0Z', ink, pale, 1.6)
    + circle(0, 0, 11, aqua, gold, 1.6) + circle(0, 0, 7, ink, none) + gem(0, 0, 5))
}

const tower = p('M-20 110L-15 18L-21 10V-4H-13V3H-6V-4H6V3H13V-4H21V10L15 18L20 110Z', silk, gold, 1.6)
  + shape('M-15 18H-1L-4 110H-20Z', hatch)
  + line('M-19 11H19M-15 18H15M-17 60H17M-15 70H-7M5 88H17', gold, 1.4)
  + p('M-5 46V33Q0 23 5 33V46Z', ink, pale, 1.5)

function moon() {
  const jackal = p('M-30 6Q-42-8-29-23Q-30-10-18-12Q-12-43-3-49L3-77L10-64L31-79L25-58L14-53L19-36L12-27L15 1L22 5L21 9H-26Z', ink, pale, 1.8)
    + line('M3-55L-6-34L5-43L1-26M-14-2Q-14-20-3-14L2 4M12-32L7 1', gold, 1.3) + circle(13, -59, 1.8, aqua, none)
  const path = 'M148 259Q171 265 147 279Q121 292 159 302Q202 313 153 328Q128 337 181 365L120 367Q98 340 141 323Q171 312 143 305Q106 294 143 277Q164 269 148 259Z'
  return roundel(150, 151, 66) + crescent(150, 151, 54, -17) + jewel(172, 157, 21)
    + ridges(268) + pair(place(53, 194, tower, 1.03))
    + p('M0 269Q70 284 151 259Q233 296 300 266V500H0Z', '#283453', aqua, 1.2)
    + p(path, foil, pale, 1.1) + pair(place(91, 352, jackal, .97))
    + lake(357) + pair(foliage(47, 460, 17, .85))
    + place(150, 407, p('M0-25Q-17-17-8 3L0 22L8 3Q17-17 0-25Z', coral, pale)
    + pairLocal(p('M-8-11Q-19-11-21-23Q-11-35-22-42L-24-29L-33-37Q-38-19-26-20Q-20-4-8-6', coral, gold)
      + line('M-7-4L-22-8L-27 0M-6 1L-24 2L-31 11M-4 8L-15 13L-17 21M0-19Q-1-31-12-40', gold, 1.8)))
}

function star() {
  const urn = p('M-15-20C-47-57-52 26-24 18M15-20C47-57 52 26 24 18', none, gold, 5)
    + p('M-17-47H17Q6-34 21-20C49 13 9 25 16 42H-16C-9 25-49 13-21-20Q-6-34-17-47Z', silk, pale, 2)
    + line('M-16-41H16M-15-30H15M-25-14H25M-26 9H26M-12 34H12', gold, 3)
    + line('M-13-23C-40 11-5 18-5 33M10-23C31 11 1 16 2 33', pale, 1.4)
    + jewel(0, 0, 14, 6)
  return roundel(150, 151, 61, aqua) + jewel(150, 151, 80)
    + seq(7, i => {
      const [x,y] = at(109, 51.43 * i + 25.7)
      return jewel(150 + x, 163 + y, 13, 6)
    }) + ridges(333) + lake(374)
    + pair(place(80, 297, urn, 1.06, 113)
      + p('M130 303C109 330 158 361 117 395L90 395C146 360 96 333 130 303Z', aqua, pale, 1.6)
      + line('M126 309C112 337 152 357 101 394', blue, 2)
      + line('M113 391C52 394 83 407 135 400M80 401Q104 413 141 405M42 411Q86 429 127 419', aqua, 1.8)
      + foliage(33, 465, 13, .75))
}

// Four engraved suit emblems. Coordinates centered for pips, regalia and altars.
const colors = { cups: aqua, wands: coral, swords: '#a9bff5', pentacles: '#cadf96' }
const wand = p('M-6 54L-5-29L0-50L6-29L5 54L0 60Z', '#af5356', pale, 2.5)
  + line('M-5-15H5M-6 28H5M-6 48H5M-4 8L5 2M-4 16L5 10M-4 24L5 18', gold, 3)
  + p('M0-16Q-31-14-31-42Q-5-40 0-16ZM2-4Q7-32 32-29Q28-7 2-4Z', coral, gold, 1.7)
  + line('M-28-38L0-16M27-26L3-4', ink, 1.4)
  + p('M0-30Q-16-40 3-66Q16-37 0-30Z', foil, pale, 2) + gem(0, 37, 6)

const cup = pairLocal(line('M28-29C62-43 43 1 22-4', foil, 5))
  + p('M-32-37H32Q30 3 6 8L4 25L24 35V40H-24V35L-4 25L-6 8Q-30 3-32-37Z', '#376783', pale, 2.2)
  + p('M-32-37Q0-47 32-37Q0-27-32-37Z', aqua, gold, 2.3)
  + p('M-26-12Q0 5 26-12Q0 32-26-12ZM-23 35H23L3 25H-3Z', foil)
  + line('M-29-28Q0-19 29-28M-19-23Q-15-7-3-2M19-23Q15-7 3-2', aqua, 2)
  + gem(0, -13, 13) + circle(0, 17, 6, foil, pale, 2)

const sword = p('M0-66L10-43L6 22H-6L-10-43Z', colors.swords, pale, 2.2)
  + shape('M0-64L9-43L5 22H0Z', '#536496')
  + line('M0-46V16', pale, 1.5)
  + p('M-5 22H5V55H-5Z', silk, gold, 2)
  + p('M-30 12Q0 25 30 12L24 25L0 31L-24 25Z', foil, pale, 1.5)
  + line('M-5 39L5 34M-5 46L5 41M-5 53L5 48', gold, 2.3)
  + p('M0 13L7 21L0 29L-7 21Z', ink) + circle(0, 59, 6, foil, pale, 2)
const coin = circle(0, 0, 43, foil, pale, 2.6) + circle(0, 0, 37, '#25414b', ink, 1.5)
  + circle(0, 0, 33, none, colors.pentacles, 1.8)
  + line('M0-29L17 24L-28-9H28L-17 24Z', foil, 3.7)
  + gem(0, 1, 7, colors.pentacles)
const emblems = { cups: cup, wands: wand, swords: sword, pentacles: coin }
const crown = p('M-39-31L-19-17L-16-37L0-18L15-38L20-16L39-32L31 0Q0-7-31 0Z', foil, pale, 1.7)
  + p('M-32-8Q0-15 32-8L31 1Q0-4-31 1Z', ink, gold, 1.4)
  + p('M0-21L7-12L0-3L-7-12Z', coral, pale, 1.6) + pairLocal(circle(36, -31, 3, pale, gold))
const feather = p('M0 0Q-16-86-72-92Q-65-72-45-58L-52-55Q-43-44-28-37H-37Q-10-21 0 0Z', coral, gold)
  + line('M0 0L-62-85M-29-40L-25-58M-19-26L-34-31M-43-59L-42-74', gold, 1.7)
const portrait = p('M-14 25L-13 4Q-31-28 1-29Q20-28 19-7L26 4L19 7L18 17Q14 21 6 19L6 34Z', '#dfac84', pale, 1.4)
  + line('M9-6L16-7M11-2Q14 0 17-2M14 10H19', ink, 1.5)
  + p('M-13 21Q-42 3-25-21Q-12-45 14-32Q26-25 20-18Q3-16-5-1Q-17-12-13 3Q-8 12-13 21Z', ink, gold)
  + line('M-25-6Q-19-24 2-26M-18-12Q-8-22 3-21', gold, 1.15) + circle(-8, 6, 3.4, foil, pale)
const mane = p('M-17-14Q-57 14-39 42Q-19 65-59 84Q-30 99-10 73L6 35Z', ink, gold)
  + line('M-32 0Q-47 26-26 43T-44 83M-23 16Q-4 54-25 69', iris, 2)
const beard = p('M-7-4L6 11L20 10Q27 26 11 53Q-18 30-7-4Z', '#d7d5cf', pale)
  + line('M-3 13L11 40M15 36L10 17', '#995d56', 1.5)
const helmet = p('M-27 10C-55-63 22-73 30-14L-17-5L-10 21Z', silk, pale, 2.4)
  + p('M-16-7L29-13L28-4L-7 2L-8 22L-16 18Z', foil)
  + line('M-29-11Q-22-39 6-38M-21-14Q-15-30 4-33', pale, 1.4) + circle(-14, 2, 6, gold, pale)
const profiles = {
  page: portrait + place(-14, -18, feather, .7, 2) + p('M-32-11Q-22-46 3-39Q26-39 27-24Q-1-26-32-11Z', iris, pale),
  knight: portrait + place(-12, -39, feather, .9, -11) + helmet,
  queen: mane + portrait + place(0, -22, crown, .9, 5) + place(0, -67, jewel(0, 0, 10)),
  king: portrait + beard + place(-2, -21, crown, 1.06, 2)
}

function court(role, color) {
  const cloth = p('M-70 112Q-66 46-19 26Q11 27 40 62L60 109Q-14 156-70 112Z', silk, gold, 1.9)
    + p('M-66 103Q-59 48-22 33L19 75L42 114Q-19 141-66 103Z', ink, color, 3)
    + line('M-40 49L23 114M-49 63L7 120M-57 79L-11 122', color, 2.4)
  const collar = p('M-22 15L16 31L23 52L-27 33Z', foil, pale)
    + line('M-20 27L15 41', ink, 2.4) + circle(-20, 46, 11, color, gold, 2) + gem(-20,46,7, ink)
  return roundel(150, 197, 92) + circle(150, 197, 87, deep, color, 1.5)
    + place(152, 169, cloth + profiles[role] + collar, 1.12)
}

const pips = [
  [], [[150,250]], [[150,174],[150,324]], [[150,125],[91,301],[209,301]],
  [[92,162],[208,162],[92,322],[208,322]],
  [[82,133],[218,133],[150,242],[82,351],[218,351]],
  [[94,121],[206,121],[94,245],[206,245],[94,369],[206,369]],
  [[80,117],[220,117],[80,245],[150,245],[220,245],[80,373],[220,373]],
  [[90,106],[210,106],[90,199],[210,199],[90,293],[210,293],[90,386],[210,386]],
  [[73,120],[150,120],[227,120],[73,245],[150,245],[227,245],[73,370],[150,370],[227,370]],
  [[77,105],[150,105],[223,105],[106,198],[194,198],[106,291],[194,291],[77,384],[150,384],[223,384]]
]
function minors(card) {
  const { suit, rank, number: n } = card
  const color = colors[suit]
  const seal = `<defs><g id="pip">${emblems[suit]}</g></defs>`
  const mark = (x, y, size, angle = 0) => place(x, y, '<use href="#pip"/>', round(size * (['cups','pentacles'].includes(suit) ? 1.12 : 1)), angle)
  const landscape = dim(.88, suit === 'cups' ? lake(418) : ridges(440))
    + pair(foliage(34, 449, 1, .59, color))
  const filigree = dim(.6, line('M35 260V156Q35 82 150 65Q265 82 265 156V260M41 261V157Q41 86 150 69Q259 86 259 157V261', color, .9))
  if (n > 10) return seal + filigree + landscape + court(rank, color)
    + circle(150, 349, 73, deep, foil, 2.5) + circle(150, 349, 67, ink, color, 1.5)
    + mark(150, 349, .92) + pair(foliage(109, 429, -44, .85, color))
  if (n === 1) return seal + filigree + roundel(150, 225, 103, color) + landscape
    + pair(foliage(141, 426, -42, 1, color)) + mark(150, 222, 2.35)
  const scale = [0,0,1.12,1.07,1.04,.89,.81,.7,.63,.68,.59][n]
  const pts = pips[n]
  const filaments = pts.map(([x,y]) => `M150 245L${x} ${y}`).join('')
  return seal + filigree + landscape + dim(.35, line(filaments, color) + circle(150,245,104,none,color,.8))
    + pts.map(([x,y]) => mark(x, y, scale, suit === 'wands' ? (x - 150) * .13 : 0)).join('')
}

const roman = ['', 'A', 'II','III','IV','V','VI','VII','VIII','IX','X']

// Major arcana. Each tableau is drawn individually using the same engraving tools.
const infinity = place(150, 100, p('M0 0C-61-68-61 68 0 0S61 68 0 0Z', none, foil, 5))
function daylight(x, y, r) {
  return roundel(x, y, r + 4) + circle(x, y, r - 4, foil, pale, 1.8)
}
const garland = (color = aqua) => pair(foliage(56, 460, 6, .95, color) + foliage(76, 464, 38, .68, color))

function fool() {
  const cliff = 'M0 324L38 316L71 322L104 311L160 318L184 329L156 340L148 356L128 366L94 445L108 478H0Z'
  const traveller = place(140, 150, portrait + place(-18, -23, feather, .68, -29), .93, -14)
    + p('M124 169L165 179L204 157L218 146L213 161L175 198L132 207Z', foil, pale)
    + p('M117 221L153 234L167 262L201 272L213 269L223 278L201 285L153 277L133 254L120 308L137 316L102 315L103 228Z', ink, pale, 2)
    + p('M122 160Q99 181 103 202L78 247L145 264L151 229L137 174Z', coral, gold, 2)
    + p('M119 164Q79 184 47 146Q53 207 104 214L130 178Z', silk, gold)
    + line('M90 240L143 254M109 208L143 214M97 235L113 220M62 169Q80 193 106 192', pale, 2)
    + line('M46 119L185 210', foil, 4)
    + p('M67 132C87 161 45 172 41 149L57 126Z', ink, gold, 2)
    + jewel(117, 183, 11) + line('M211 154L199 119', aqua, 2.5) + jewel(199, 118, 10, 6)
  return daylight(209, 102, 33) + ridges(332) + lake(394)
    + p(cliff, blue, gold, 2) + shape(cliff, hatch)
    + line('M151 330L110 356L96 396M112 321L50 340L32 429M85 328L83 373L57 409L66 451', ink, 2.5)
    + traveller + foliage(38, 328, 6, .55) + foliage(232, 471, 13, .85)
}
function magician() {
  const table = p('M48 337H252L260 358H40ZM54 359V446H69V359M231 359V446H246V359', ink, gold, 2)
  return infinity + roundel(150,183,49)
    + p('M131 204L98 185L81 110L63 115L74 222L103 251L86 341H205L183 251L219 281L231 269L200 215L162 204Z', '#b85260', gold, 2)
    + place(147, 173, portrait, 1.03)
    + p('M131 195L159 207L172 267L184 337H107L123 261Z', silk)
    + line('M122 260L168 251M121 267L168 258M78 139L91 201L107 215M185 215L216 265', pale, 2)
    + place(63, 111, wand, .84, -9) + jewel(142, 229, 15)
    + garland(coral) + table + place(72, 304, cup, .7) + place(137, 308, coin, .58)
    + place(212, 315, sword, .61, 74) + jewel(150,399,31)
}

const column = p('M24 367V137H63V368ZM19 121H69V138H19ZM18 367H69V392H18Z', deep, gold, 2)
  + line('M29 142V361M39 142V361M48 142V361M57 142V361M23 128H65M20 377H68', gold, .85)
const cloak = p('M-14 12Q-63 22-52 107L-81 213Q-18 249 81 213L52 107Q63 22 14 12Z', silk, gold, 2)
  + p('M-12 19Q-5 119-39 222L38 222Q5 96 12 19Z', deep, gold, 2)
  + pairLocal(line('M-37 58L-27 126L-63 205M-38 88L-46 132M-17 123L-19 179L-31 209', pale, 1.4))
  + jewel(0, 59, 14)
function priestess() {
  return pair(column + gem(44, 95, 15, aqua)) + p('M63 143Q150 202 237 143V386H63Z', hatch)
    + p('M237 139H262V367H237Z', foil)
    + roundel(150,158,61) + place(150, 159, cloak + mane + portrait)
    + place(150,116,p('M-37-27Q0 17 37-27L25 18H-25Z', silk, pale) + circle(0,-4,17,foil,pale))
    + p('M88 274Q119 265 150 278Q178 265 212 274L206 318Q171 307 150 321Q120 307 94 318Z', pale, gold, 2)
    + line('M150 281V317M99 287L136 290M99 296L136 299M164 290L200 287M164 299L200 296', ink, 2)
    + lake(374) + crescent(150,393,45,-106)
}
function empress() {
  const wheat = seq(3, i => foliage(45 + 26 * i, 445 + i * 3, i * 14, 1.25 - .23 * i, foil))
  return ridges(308) + roundel(150,166,74, aqua)
    + seq(12, i => {
      const [x,y] = at(67,i*30)
      return gem(150+x,166+y,6)
    })
    + place(150, 172, cloak + profiles.queen, 1.12)
    + pair(wheat)
    + place(152,349,p('M0-27C39-87 107-12 0 59C-107-12-39-87 0-27Z', '#9c4e64', pale, 2)
       + circle(0,-9,17, none,pale,3) + line('M0 8V34M-13 21H13', pale, 3))
}
const ram = p('M-26-4C-46-44 4-54 9-24C12-45 45-46 41-16Q39 0 24 3L12 32L-9 28L-15 2Z', foil, pale, 2)
  + line('M-10 18L-15-16Q-5-22 2-8L16-17L14 19M-19-6C-39-25-15-37-10-24M19-9C45-35 15-40 15-23', ink, 2)
function emperor() {
  return ridges(263) + p('M56 397V132H244V397Z', blue, gold, 2)
    + shape('M66 392V152H234V392Z', hatch)
    + pair(place(56,136,ram,.72)) + roundel(150,166,48)
    + place(150, 169, cloak + profiles.king) + pair(p('M48 264H99V401H48Z', deep, gold, 2)
      + place(72,274,ram,.6) + line('M56 309V386M67 311V386M78 311V386M89 311V386'))
    + p('M32 401H268V416H32ZM23 416H277V432H23Z', blue)
    + line('M111 231V383M92 250H130', foil, 4) + circle(111,224,14,none,foil,4)
    + circle(187,286,21,foil,pale,2)
}

function hierophant() {
  const novice = place(72,348, p('M-38 88Q-38 16-7 11Q28 5 42 82Z', silk, pale)
    + circle(0,0,25,ink,gold,2) + circle(0,-10,15,foil,pale)
    + line('M-23 19L0 62L26 21M-26 22L0 77L30 26', gold, 2), .95)
  return pair(column) + roundel(150,150,61)
    + place(150,148,cloak + portrait + beard)
    + seq(3, i => place(150,126-i*16,crown,.89-i*.12))
    + line('M199 113V314M185 137H213M180 155H218M175 173H223', foil, 4)
    + pair(novice)
    + pair(place(150,381,circle(0,-40,13,deep,pale,4)+line('M0-27V53H10V45M1 37H11', foil, 6),.84,39))
}

const wings = pairLocal(
  p('M-10 63C-110 49-129-26-122-91Q-92-40-37-47L-4-19Z', silk, pale, 1.8)
  + line('M-40-30Q-103-35-121-85M-44-19Q-104-23-120-60M-39-5Q-102-5-119-38M-28 14Q-87 12-111-15M-32 33Q-78 28-97 13', pale, 1.6)
  + shape('M-51-23L-58 7L-99-29Z', hatch))
function lovers() {
  const figure = place(79,239,cloak + mane + portrait, .82, -6)
  return ridges(354) + place(150,155,wings,.97) + daylight(150,135,38) + jewel(150,135,27,6)
    + figure + place(221,241,cloak + portrait, .82,6,true)
    + p('M150 297C191 246 234 324 150 382C66 324 109 246 150 297Z', '#a64c68', pale, 2.2)
    + jewel(150,324,26) + garland()
}
function chariot() {
  const sphinx = p('M-46 65Q-52-12-20-30L18-35Q41-3 51 61L30 80H-49Z', blue, gold, 2)
    + p('M-39-9L-27-56Q0-100 32-50L40-5L22 19H-21Z', foil, pale, 1.6)
    + line('M-27-42H29M-32-29H32M-35-15H35M-33-3H33', ink, 4)
    + place(0,-18,portrait,.93) + p('M-26 21L0 59L28 21Z', foil)
  return ridges(295) + p('M55 296V109H245V296ZM39 103L150 62L261 103L150 135Z', silk, pale,2)
    + seq(5, i => gem(78+i*36,104,7)) + roundel(150,180,50)
    + place(150,185,cloak + portrait + place(0,-22,crown),.94)
    + p('M45 255H255V388H45Z', deep, gold, 3)
    + place(82,355,sphinx,1,0,true) + place(218,355,sphinx)
    + circle(150,293,38,ink,pale,2) + jewel(150,293,30)
}

function strength() {
  const lion = p(spire(87,19,.86), '#be5e45', gold, 2) + ray(61,25,38)
    + pairLocal(circle(-39,-37,16,foil,pale,2))
    + p('M-48-39Q0-66 48-39L39 13L19 42L0 55L-19 42L-39 13Z', foil, pale, 2)
    + pairLocal(p('M-38-25L-9-17L-16-9Z',ink,ink) + line('M-38-31L-13-25L-6 5M0 19Q-9 33-24 21M-20 11L-40 13M-18 17L-42 23', ink,2))
    + p('M-13 6H13L0 19Z', ink, ink)
  return infinity + ridges(340) + roundel(111,181,47)
    + place(109,184,cloak + mane + portrait, 1.07, 13)
    + place(185,324,lion)
    + p('M74 227L122 249L168 238Q186 230 207 247L168 251L115 272L70 249Z', pale, gold, 1.8)
    + garland()
}
function hermit() {
  const lantern = roundel(0,0,44) + p('M-33-32L0-53L33-32L26 24L36 38H-36L-26 24Z', deep, pale, 2)
    + line('M-33-32H33M-26 24H26M0-53V-75', gold, 2.4) + jewel(0,-4,23,6)
  return crescent(87,110,33, -20) + ridges(351)
    + place(178,181,cloak + portrait + beard,1.12,5,true)
    + p('M195 225Q222 117 140 164Q182 90 212 171L238 243L268 440L170 431Q210 324 195 225Z', blue,pale,1.6)
    + line('M203 172Q220 229 213 371M219 224L246 426M122 276L102 424',gold,1.6)
    + line('M142 219L86 210', foil, 8) + place(78,269,lantern,.79)
    + line('M149 228L137 441', gold,5)
    + p('M18 450L139 410L274 444L290 481H12Z', ink, pale, 1.7)
}

function wheel() {
  const glyph = (d) => circle(0,0,17,ink,gold,1.8) + line(d,pale,2)
  const signs = ['M-9 7L0-9L9 7Z','M-9-7L0 9L9-7Z','M-9 7L0-9L9 7ZM-9 0H9','M-9-7L0 9L9-7ZM-9 0H9']
  const rim = circle(0,0,117, ink, gold,3) + circle(0,0,109,silk,pale,1.5)
    + circle(0,0,81,deep,gold,2) + circle(0,0,75)
    + seq(8,i => place(0,0,line('M0-18V-78',gold,4) + line('M-5-24V-71M5-24V-71',gold,1)
      + place(0,-94,i%2?gem(0,0,11):glyph(signs[i/2])),1,i*45))
    + circle(0,0,30,blue,pale,2) + jewel(0,0,25)
  return place(150,248,ray(120,30,96) + rim)
    + place(150,102,crown) + place(150,384,crown,1,180)
    + flip(pair(place(52,94,jewel(0,0,21,6)))) + pair(foliage(65,411,48,.6))
}

function justice() {
  const scale = line('M37 174L0 260H74ZM36 174V259',pale,1.8)
    + p('M-2 259Q37 316 76 259Z', foil,pale,2)
    + line('M8 266H67',ink,2)
  return pair(column) + roundel(150,237,88)
    + pair(line('M150 166Q119 145 76 172',foil,6) + circle(76,172,6,ink,gold,2) + place(39,0,scale))
    + place(150,253,sword,2.24) + circle(150,177,13,ink,gold,2) + gem(150,177,10)
    + place(150,112,crown,.9) + pair(foliage(66,449,14,.8))
}

function hanged() {
  return ridges(385) + roundel(150,347,65)
    + p('M36 446L54 99L45 65L67 98H233L255 65L246 99L263 446L237 449L221 121H78L63 447Z', '#463054', gold,2)
    + pair(foliage(55,164,-14,.82) + line('M61 136L51 305M65 138L62 228M55 333L51 409', gold))
    + p('M129 100H157L169 227H143L137 123L129 120ZM147 221L89 182L152 162L155 178L119 187L153 205Z',coral,pale,2)
    + line('M132 113H157M134 120H156M136 127H157',foil,4)
    + p('M126 225L94 256L131 314H166L200 256L172 225Z', silk, pale,2)
    + line('M121 234L129 300M174 234L167 302M127 229H170',gold,3)
    + jewel(150,265,16) + place(150,341,portrait,1.12,180)
}

const horse = p('M-103 63Q-57 12-53-37L-59-79L-32-63L-20-90L-6-54L18-42L71 16L61 32L42 34L-12 5L-26 26L37 67Z', '#e7d8c6', pale,2.2)
  + p('M-49-56Q-89-44-93-7L-86-12L-104 19Q-67 10-58-9Z', silk, gold,1.9)
  + line('M-34-46L47 35M23-22L-14 6M52 4L29 25M-49-49Q-38 24 7 52M-79-10L-58-43', ink,2.5)
  + circle(-4,-26,5,ink,gold,2) + circle(57,15,3,ink,ink) + gem(-38,-14,11,coral)
function death() {
  const rose = seq(5,i=>place(0,0,p('M-9 0Q-34-28 0-32Q34-28 9 0Z', '#f1e8de', gold,1.2),1,i*72))
    + jewel(0,0,12,5)
  return daylight(216,265,46) + ridges(306)
    + p('M42 97C102 148 143 49 238 108L238 224Q185 177 115 221Q63 241 42 206Z',ink,pale,2)
    + place(136,158,rose,1.33)
    + line('M42 82V427',foil,5) + gem(42,81,11)
    + place(150,361,horse,1.17)
    + place(115,265,p('M-22-8Q0-34 22-8L18 7L9 14L7 27H-7L-9 14L-18 7Z', pale)
      + pairLocal(circle(-9,1,6,ink,none)) + line('M-5 17V25M0 17V25M5 17V25',ink,2) + helmet,1.14)
    + pair(foliage(63,456,49,.64,iris))
}
function temperance() {
  return ridges(340) + lake(391) + place(150,206,wings)
    + roundel(150,155,52) + place(150,157,cloak + mane + portrait)
    + p('M84 230C179 219 122 324 219 316C118 341 170 232 84 240Z',aqua,pale,1.5)
    + place(65,217,cup,.84,123) + place(225,342,cup,.84,-26)
    + p('M130 313H170L150 349Z', foil,pale,1.6) + garland()
}
function devil() {
  const horn = p('M-31-23Q-98-19-93-120Q-70-59-14-71Z',foil,pale,1.8)
    + line('M-83-97L-88-85M-71-81L-80-64M-57-71L-69-47M-41-66L-50-39', ink, 1.5)
  const chains = seq(8, i => place(61+i*10,338+i*7,p('M-13-6H12Q22 0 12 6H-13Q-23 0-13-6Z',none,foil,2.5),.79,i%2?10:65))
  return roundel(150,213,89,coral)
    + place(150,211,pairLocal(horn) + p('M-50-55L0-40L50-55L33 41L0 95L-33 41Z',ink,coral,2.8)
      + pairLocal(p('M-27-10L-12 5L-35-4Z',coral,coral,2) + line('M-32-20L-13-8L-6 28L-8 36M-10 52L0 48',gold,2))
      + line('M-18 38L0 46L18 38',coral,2))
    + place(150,120,coin,.73,180)
    + pair(circle(59,328,23,deep,foil,4) + chains + foliage(51,455,44,.66,coral))
    + gem(150,392,18,coral)
}

function blazingTower() {
  const sparks = seq(7,i=>place(45+13*(i%3),160+i*31,p('M0 0Q-15-5 7-25Q10-5 0 0Z',coral,pale,1.4),.65,17))
  return ridges(390) + place(150,199,tower,1.98,-4) + pair(sparks)
    + place(194,146,crown,1.28,34)
    + p('M65 55L166 124L133 131L185 190L132 178L161 222L77 152L112 146L77 112L101 111Z',foil,pale,2.2)
    + p('M31 486L44 419L79 407L112 373L165 392L210 383L260 428L281 490Z', ink,gold,1.6)
    + line('M50 434L105 411L132 399M158 406L203 394L244 431M110 382L89 429',iris,2)
}
function sun() {
  const blossom = place(0,0,p(spire(31,15,.63),foil,pale,1.6) + circle(0,0,15,ink,gold,2)
    + circle(0,0,13,hatch,gold,1.2))
  return daylight(150,173,86) + pair(line('M93 159Q111 143 132 162M102 166Q116 174 131 165',ink,2.7))
    + line('M149 154L142 187L154 189M130 202Q150 219 170 202',ink,2)
    + ridges(331) + place(185,370,horse,.97)
    + pair(foliage(54,455,6,1.24,colors.pentacles) + place(65,315,blossom,1.04)
      + place(104,408,blossom,.84))
}
function judgement() {
  const souls = seq(3,i=>place(69+i*80,370-i%2*22,
    p('M-27 67L-15 2L-42-37L-36-41L0-10L39-42L43-37L15 2L27 67Z',silk,pale,1.9)
    + circle(0,-19,12,foil,pale,1.6)))
  return place(150,181,wings) + daylight(145,131,40) + place(144,142,portrait,.98)
    + p('M163 151L169 151Q207 207 248 229L177 264Q195 211 163 151Z',foil,pale,2)
    + p('M150 178L190 192L158 272L96 247L125 177Z', '#ede1b7',gold,1.8)
    + line('M153 192L131 251M120 209L168 227','#b44956',10)
    + line('M186 267L166 311M207 264L210 303M227 250L254 282',foil,3)
    + lake(385) + souls
}
function world() {
  const laurel = seq(12, i => {
    const a = -155 + i * 12.7
    const [x,y] = at(107,a)
    return place(150+x, round(250+y*1.59),
      p('M0 15Q-21 0-13-27Q0-22 0 0Q7-24 23-23Q20-2 0 15Z',aqua,gold,1.2)
        + line('M0 12L-10-17M0 12L16-16',deep,1.5),.88, a+90)
  })
  return pair(laurel) + flip(jewel(150,89,26))
    + place(150,182,portrait,.88,-12)
    + p('M136 195Q157 229 215 172L217 184L175 241L164 264L184 311L134 355L127 351L157 307L141 294L119 368L105 367L118 262L128 232L78 271L74 257Z',foil,pale,1.8)
    + p('M85 290Q179 276 184 201Q169 251 228 262Q139 308 85 290Z', silk, pale,1.5)
    + line('M67 242L86 284M204 156L225 197',pale,4)
    + place(50,87,wand,.46) + place(249,87,cup,.55)
    + place(50,415,sword,.45) + place(248,415,coin,.55)
}

const tableaux = {
  'the-fool': fool,
  'the-magician': magician,
  'the-high-priestess': priestess,
  'the-empress': empress,
  'the-emperor': emperor,
  'the-hierophant': hierophant,
  'the-lovers': lovers,
  'the-chariot': chariot,
  strength,
  'the-hermit': hermit,
  'wheel-of-fortune': wheel,
  justice,
  'the-hanged-man': hanged,
  death,
  temperance,
  'the-devil': devil,
  'the-tower': blazingTower,
  'the-star': star,
  'the-moon': moon,
  'the-sun': sun,
  judgement,
  'the-world': world
}

print('back', emblem())
for (const card of tarotCards) {
  const major = card.arcana === 'major'
  const scene = major ? tableaux[card.id]() : minors(card)
  const label = major ? card.numberLabel : roman[card.number] ?? card.numberLabel
  print(card.id, scene, label)
}
console.log(`Generated ${tarotCards.length} cards and one back.`)
