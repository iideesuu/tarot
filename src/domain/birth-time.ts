export interface LocalBirthTime {
  date: string
  time: string
  timezone: number | string // Fixed UTC offset in hours, or an IANA time zone.
  disambiguation?: 'earlier' | 'later'
}

const HOUR = 3_600_000

function wallTime(date: string, time: string) {
  const input = `${date}T${time}:00Z`
  const instant = new Date(input)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)
    || !Number.isFinite(instant.getTime()) || instant.toISOString() !== input.replace('Z', '.000Z')) {
    throw new Error('请输入真实存在的出生日期和时间。')
  }
  return instant.getTime()
}

// Return the equivalent wall-clock reading on a UTC timeline. Include seconds
// so historical offsets such as Shanghai's UTC+08:05:43 remain reversible.
function localClock(timeZone: string) {
  let formatter: Intl.DateTimeFormat
  try {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    })
  } catch {
    throw new Error('无法识别所选时区，请检查浏览器时区数据。')
  }
  return (timestamp: number) => {
    const parts = Object.fromEntries(formatter.formatToParts(timestamp).map(part => [part.type, part.value]))
    return Date.parse(`${parts.year.padStart(4, '0')}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}Z`)
  }
}

export function birthInstants({ date, time, timezone }: LocalBirthTime) {
  const wall = wallTime(date, time)
  if (typeof timezone === 'number') {
    if (!Number.isFinite(timezone) || Math.abs(timezone) > 14) throw new Error('请检查出生地时区。')
    return [{ instant: new Date(wall - timezone * HOUR), offsetHours: timezone }]
  }
  if (!timezone) throw new Error('请检查出生地时区。')
  const local = localClock(timezone)
  // Probe both sides of a clock transition. Round-tripping each candidate
  // distinguishes a skipped time from a repeated time without guessing.
  const probes = [wall - 24 * HOUR, wall, wall + 24 * HOUR]
  const offsets = new Set(probes.map(probe => local(probe) - probe))
  const candidates = [...offsets]
    .filter(offset => local(wall - offset) === wall)
    .sort((a, b) => b - a)
    .map(offset => ({ instant: new Date(wall - offset), offsetHours: offset / HOUR }))
  if (!candidates.length) throw new Error('当地在这一天调整了时钟，这个时间不存在。请核对出生时间。')
  return candidates
}

export function resolveBirthTime(birth: LocalBirthTime) {
  const candidates = birthInstants(birth)
  if (candidates.length > 1 && !birth.disambiguation) {
    throw new Error('当地时钟回拨，这个时间出现了两次。请选择第一次或第二次。')
  }
  return candidates[birth.disambiguation === 'later' ? candidates.length - 1 : 0]
}

export function formatOffset(hours: number) {
  const seconds = Math.round(Math.abs(hours) * 3600)
  const pad = (n: number) => String(n).padStart(2, '0')
  const hhmm = `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor(seconds / 60) % 60)}`
  return `UTC${hours < 0 ? '-' : '+'}${hhmm}${seconds % 60 ? ':' + pad(seconds % 60) : ''}`
}
