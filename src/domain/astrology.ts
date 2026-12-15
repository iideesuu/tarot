import { AstroTime, Body, Ecliptic, GeoVector, SiderealTime, e_tilt } from 'astronomy-engine'
import { resolveBirthTime, type LocalBirthTime } from './birth-time.ts'

export interface BirthData extends LocalBirthTime {
  latitude: number
  longitude: number
  location?: string
}

export interface ZodiacSign {
  id: string
  name: string
  nameEn: string
  symbol: string
  element: '火' | '土' | '风' | '水'
  quality: '本位' | '固定' | '变动'
}

export const ZODIAC_SIGNS: ZodiacSign[] = [
  { id: 'aries', name: '白羊座', nameEn: 'Aries', symbol: '♈', element: '火', quality: '本位' },
  { id: 'taurus', name: '金牛座', nameEn: 'Taurus', symbol: '♉', element: '土', quality: '固定' },
  { id: 'gemini', name: '双子座', nameEn: 'Gemini', symbol: '♊', element: '风', quality: '变动' },
  { id: 'cancer', name: '巨蟹座', nameEn: 'Cancer', symbol: '♋', element: '水', quality: '本位' },
  { id: 'leo', name: '狮子座', nameEn: 'Leo', symbol: '♌', element: '火', quality: '固定' },
  { id: 'virgo', name: '处女座', nameEn: 'Virgo', symbol: '♍', element: '土', quality: '变动' },
  { id: 'libra', name: '天秤座', nameEn: 'Libra', symbol: '♎', element: '风', quality: '本位' },
  { id: 'scorpio', name: '天蝎座', nameEn: 'Scorpio', symbol: '♏', element: '水', quality: '固定' },
  { id: 'sagittarius', name: '射手座', nameEn: 'Sagittarius', symbol: '♐', element: '火', quality: '变动' },
  { id: 'capricorn', name: '摩羯座', nameEn: 'Capricorn', symbol: '♑', element: '土', quality: '本位' },
  { id: 'aquarius', name: '水瓶座', nameEn: 'Aquarius', symbol: '♒', element: '风', quality: '固定' },
  { id: 'pisces', name: '双鱼座', nameEn: 'Pisces', symbol: '♓', element: '水', quality: '变动' },
]

export const planetMeta = {
  sun: { name: '太阳', nameEn: Body.Sun, symbol: '☉', description: '自我核心、生命力与表达方式' },
  moon: { name: '月亮', nameEn: Body.Moon, symbol: '☽', description: '情绪需求、安全感与本能反应' },
  mercury: { name: '水星', nameEn: Body.Mercury, symbol: '☿', description: '思考、学习与沟通方式' },
  venus: { name: '金星', nameEn: Body.Venus, symbol: '♀', description: '关系、审美与价值感' },
  mars: { name: '火星', nameEn: Body.Mars, symbol: '♂', description: '行动、欲望与边界' },
  jupiter: { name: '木星', nameEn: Body.Jupiter, symbol: '♃', description: '成长、信念与扩张' },
  saturn: { name: '土星', nameEn: Body.Saturn, symbol: '♄', description: '责任、结构与长期功课' },
  uranus: { name: '天王星', nameEn: Body.Uranus, symbol: '♅', description: '革新、自由与突变' },
  neptune: { name: '海王星', nameEn: Body.Neptune, symbol: '♆', description: '想象、共情与理想' },
  pluto: { name: '冥王星', nameEn: Body.Pluto, symbol: '♇', description: '深层转化、权力与重生' },
} as const

const axes = {
  ascendant: { name: '上升', nameEn: 'Ascendant', symbol: 'ASC' },
  midheaven: { name: '天顶', nameEn: 'Midheaven', symbol: 'MC' },
  descendant: { name: '下降', nameEn: 'Descendant', symbol: 'DSC' },
  imumCoeli: { name: '天底', nameEn: 'Imum Coeli', symbol: 'IC' }
} as const

type PlanetId = keyof typeof planetMeta
type AxisId = keyof typeof axes
type Position = ReturnType<typeof zodiacPosition> & { house: number }
type AxisPosition = Position & typeof axes[AxisId] & { id: AxisId }
export type PlanetPosition = Position & typeof planetMeta[PlanetId] & { id: PlanetId; retrograde: boolean }

export interface ChartAspect {
  planetA: PlanetId
  planetB: PlanetId
  type: '合相' | '六合' | '刑相' | '拱相' | '对冲'
  angle: number
  orb: number
  tone: 'harmonious' | 'challenging' | 'neutral'
}

export interface NatalChart {
  birth: BirthData
  offsetHours: number
  julianDay: number
  planets: PlanetPosition[]
  ascendant: AxisPosition
  midheaven: AxisPosition
  descendant: AxisPosition
  imumCoeli: AxisPosition
  houses: number[]
  aspects: ChartAspect[]
}

const RAD = Math.PI / 180
const normalize = (angle: number) => ((angle % 360) + 360) % 360

export function zodiacPosition(angle: number) {
  const longitude = normalize(angle)
  // Round once before splitting into signs, degrees and minutes. Carry through 360°.
  const arcMinutes = Math.round(longitude * 60) % (360 * 60)
  const sign = ZODIAC_SIGNS[Math.floor(arcMinutes / 1800)]
  const degree = Math.floor(arcMinutes / 60) % 30
  const minute = arcMinutes % 60
  const degrees = `${degree}°${String(minute).padStart(2, '0')}′`
  return { longitude, sign, degree, minute, degrees, formatted: `${sign.name} ${degrees}` }
}

function chartAxes(time: AstroTime, { latitude, longitude }: BirthData) {
  // SiderealTime is apparent sidereal time in hours. Use true obliquity of date.
  const lst = (SiderealTime(time) * 15 + longitude) * RAD
  const eps = e_tilt(time).tobl * RAD
  const sin = Math.sin(lst)
  const cos = Math.cos(lst)
  const asc = normalize(Math.atan2(cos, -sin * Math.cos(eps) - Math.tan(latitude * RAD) * Math.sin(eps)) / RAD)
  const mc = normalize(Math.atan2(sin, cos * Math.cos(eps)) / RAD)
  const axis = (id: AxisId, angle: number): AxisPosition => ({
    id, ...axes[id], ...zodiacPosition(angle), house: houseFor(angle, asc)
  })
  return {
    ascendant: axis('ascendant', asc),
    midheaven: axis('midheaven', mc),
    descendant: axis('descendant', asc + 180),
    imumCoeli: axis('imumCoeli', mc + 180)
  }
}

function houseFor(longitude: number, ascendant: number) {
  return Math.floor(normalize(longitude - ascendant) / 30) + 1
}

const aspectDefinitions: [number, ChartAspect['type'], ChartAspect['tone'], number][] = [
  [0, '合相', 'neutral', 8],
  [60, '六合', 'harmonious', 5],
  [90, '刑相', 'challenging', 6],
  [120, '拱相', 'harmonious', 6],
  [180, '对冲', 'challenging', 8]
]

function findAspects(planets: PlanetPosition[]) {
  const aspects: ChartAspect[] = []
  for (const [index, a] of planets.entries()) {
    for (const b of planets.slice(index + 1)) {
      const distance = Math.abs(a.longitude - b.longitude)
      const separation = Math.min(distance, 360 - distance)
      for (const [angle, type, tone, limit] of aspectDefinitions) {
        const orb = Math.abs(separation - angle)
        if (orb <= limit) aspects.push({ planetA: a.id, planetB: b.id, type, angle, tone, orb })
      }
    }
  }
  return aspects.sort((a, b) => a.orb - b.orb)
}

function longitudeAt(body: Body, time: AstroTime) {
  // Apparent geocentric longitude on the ecliptic of date, including Pluto.
  return Ecliptic(GeoVector(body, time, true)).elon
}

export function calculateNatalChart(birth: BirthData): NatalChart {
  if (!Number.isFinite(birth.latitude) || Math.abs(birth.latitude) >= 90
    || !Number.isFinite(birth.longitude) || Math.abs(birth.longitude) > 180) {
    throw new Error('请检查地点坐标。')
  }
  const { instant, offsetHours } = resolveBirthTime(birth)
  const time = new AstroTime(instant)
  const angles = chartAxes(time, birth)
  const asc = angles.ascendant.longitude
  const houses = Array.from({ length: 12 }, (_, index) => normalize(asc + index * 30))
  // A centred difference avoids bias near stations. Wrap negative motion at 0°.
  const before = time.AddDays(-1 / 24)
  const after = time.AddDays(1 / 24)
  const planets = (Object.keys(planetMeta) as PlanetId[]).map(id => {
    const meta = planetMeta[id]
    const body = meta.nameEn
    const longitude = longitudeAt(body, time)
    const motion = normalize(longitudeAt(body, after) - longitudeAt(body, before))
    return {
      id, ...meta, ...zodiacPosition(longitude),
      house: houseFor(longitude, asc), retrograde: motion > 180
    }
  })
  return {
    birth: { ...birth }, offsetHours, julianDay: time.ut + 2451545,
    planets, ...angles, houses, aspects: findAspects(planets)
  }
}
