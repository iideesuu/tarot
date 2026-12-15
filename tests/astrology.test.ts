import assert from 'node:assert/strict'
import test from 'node:test'
import { CITIES, QUICK_CITIES } from '../src/data/cities.ts'
import { birthInstants, formatOffset, resolveBirthTime } from '../src/domain/birth-time.ts'
import { calculateNatalChart, zodiacPosition } from '../src/domain/astrology.ts'
import { labelAngles, wheelPoint, zodiacSector } from '../src/components/chart-wheel.ts'

const beijing = { date: '2024-07-02', time: '00:00', latitude: 39.9042, longitude: 116.4074, timezone: 'Asia/Shanghai' }
const newYork = { date: '2024-07-01', time: '12:00', latitude: 40.71, longitude: -74.01, timezone: 'America/New_York' }

test('city groups contain each preset exactly once with a valid time zone', () => {
  assert.equal(CITIES.length, 44)
  assert.equal(new Set(CITIES.map(city => city.id)).size, CITIES.length)
  assert.ok(QUICK_CITIES.every(city => CITIES.includes(city)))
  for (const city of CITIES) {
    const result = birthInstants({ ...city, date: '2024-07-01', time: '12:00' })
    assert.equal(result.length, 1)
  }
})

test('historical DST, fixed offsets and IANA dates resolve independently of the host time zone', () => {
  assert.equal(resolveBirthTime(newYork).offsetHours, -4)
  assert.equal(resolveBirthTime({ ...newYork, date: '2024-01-01' }).offsetHours, -5)
  assert.equal(resolveBirthTime({ ...beijing, date: '1990-07-01' }).offsetHours, 9)
  assert.equal(resolveBirthTime(beijing).instant.toISOString(), '2024-07-01T16:00:00.000Z')
  assert.equal(resolveBirthTime({ ...beijing, timezone: 5.75 }).instant.toISOString(), '2024-07-01T18:15:00.000Z')
  assert.equal(formatOffset(-4), 'UTC-04:00')
  assert.equal(formatOffset(5.75), 'UTC+05:45')
})

test('clock gaps are rejected and both occurrences of a repeated time are selectable', () => {
  const skipped = { ...newYork, date: '2024-03-10', time: '02:30' }
  const repeated = { ...newYork, date: '2024-11-03', time: '01:30' }
  assert.throws(() => calculateNatalChart(skipped), /不存在/)
  assert.throws(() => calculateNatalChart(repeated), /两次/)
  assert.deepEqual(birthInstants(repeated).map(item => item.offsetHours), [-4, -5])
  const first = resolveBirthTime({ ...repeated, disambiguation: 'earlier' })
  const last = resolveBirthTime({ ...repeated, disambiguation: 'later' })
  assert.equal(first.instant.toISOString(), '2024-11-03T05:30:00.000Z')
  assert.equal(last.instant.toISOString(), '2024-11-03T06:30:00.000Z')
})

test('invalid dates, offsets, time zones and coordinates fail before rendering', () => {
  for (const invalid of [
    { date: '2024-02-30' }, { date: '2023-02-29' }, { time: '24:00' }, { time: '02:60' },
    { latitude: 91 }, { longitude: -181 }, { longitude: NaN }, { timezone: 15 },
    { timezone: 'Nowhere/Unknown' }
  ]) {
    assert.throws(() => calculateNatalChart({ ...beijing, ...invalid }))
  }
})

test('arcminute rounding carries into degrees, adjacent signs, and the next revolution', () => {
  assert.equal(zodiacPosition(268.999584682).formatted, '射手座 29°00′')
  assert.equal(zodiacPosition(29.999).formatted, '金牛座 0°00′')
  assert.equal(zodiacPosition(359.999).formatted, '白羊座 0°00′')
  assert.equal(zodiacPosition(-1).formatted, '双鱼座 29°00′')
})

test('Pluto matches the JPL geocentric ephemeris and can be retrograde', () => {
  // JPL Horizons, COMMAND=999 CENTER=500@399 QUANTITIES=31; UTC 2024-07-01/02 16:00.
  const chart = calculateNatalChart(beijing)
  const pluto = chart.planets[9]
  const tomorrow = calculateNatalChart({ ...beijing, date: '2024-07-03' }).planets[9]
  assert.ok(Math.abs(pluto.longitude - 301.3663879) < 0.01)
  assert.ok(Math.abs(tomorrow.longitude - 301.3446475) < 0.01)
  assert.equal(pluto.retrograde, true)
  assert.equal(pluto.sign.id, 'aquarius')
  assert.equal(pluto.house, 10)
  const sameInstant = calculateNatalChart(newYork)
  assert.equal(sameInstant.julianDay, chart.julianDay)
  assert.equal(sameInstant.planets[9].longitude, pluto.longitude)
  assert.equal(sameInstant.ascendant.sign.id, 'virgo')
  assert.equal(sameInstant.midheaven.house, 9)
  assert.equal(sameInstant.planets[2].house, 11)
})

test('the April 2024 solar eclipse produces a close Sun–Moon conjunction', () => {
  const chart = calculateNatalChart({ ...beijing, date: '2024-04-08', time: '18:21', timezone: 0 })
  assert.ok(chart.aspects.some(a => a.planetA === 'sun' && a.planetB === 'moon' && a.type === '合相' && a.orb < 0.2))
})

test('natal chart keeps the original planet order, four axes, equal houses and sorted aspects', () => {
  const chart = calculateNatalChart({ date: '1994-09-18', time: '05:10', latitude: 30.67, longitude: 104.06, timezone: 8 })
  assert.deepEqual(chart.planets.map(p => p.id), [
    'sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'
  ])
  assert.equal(chart.planets[0].sign.id, 'virgo')
  assert.equal(chart.ascendant.sign.id, 'virgo')
  assert.equal(chart.midheaven.sign.id, 'gemini')
  assert.ok(Math.abs(Math.abs(chart.ascendant.longitude - chart.descendant.longitude) - 180) < 1e-8)
  assert.ok(Math.abs(Math.abs(chart.midheaven.longitude - chart.imumCoeli.longitude) - 180) < 1e-8)
  assert.equal(chart.houses.length, 12)
  for (const planet of chart.planets) {
    assert.ok(planet.longitude >= 0 && planet.longitude < 360)
    assert.ok((planet.longitude - chart.houses[planet.house - 1] + 360) % 360 < 30)
  }
  assert.ok(chart.aspects.every((a, i) => a.orb <= 8 && (i === 0 || chart.aspects[i - 1].orb <= a.orb)))
  assert.equal(calculateNatalChart({ ...beijing, date: '2024-09-01' }).planets[0].sign.id, 'virgo')
})

test('wheel aligns house cusps and zodiac midpoints, including exact zero longitude', () => {
  const asc = 184.83
  assert.deepEqual(wheelPoint(asc, asc, 196), { x: 64, y: 260 })
  assert.deepEqual(zodiacSector(asc, 0).label, wheelPoint(asc, 15, 214))
  assert.deepEqual(labelAngles([0, 45, 135]), [0, 45, 135])
})

test('planet labels avoid overlaps in the default chart and around the 0° seam', () => {
  const chart = calculateNatalChart({ ...beijing, date: '2000-01-01' })
  for (const positions of [chart.planets.map(p => p.longitude), [0, 1, 2, 358, 359], Array(10).fill(0)]) {
    const labels = labelAngles(positions).map(angle => wheelPoint(chart.ascendant.longitude, angle, 150))
    for (const [i, a] of labels.entries()) {
      for (const b of labels.slice(i + 1)) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 30)
    }
  }
})
