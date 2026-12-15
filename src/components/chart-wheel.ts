// SVG y grows downwards. ASC sits at 9 o'clock, longitudes increase anticlockwise.
export function wheelPoint(ascendant: number, longitude: number, radius: number) {
  const angle = (longitude - ascendant) * Math.PI / 180
  return { x: 260 - radius * Math.cos(angle), y: 260 + radius * Math.sin(angle) }
}

export function zodiacSector(ascendant: number, index: number) {
  const start = index * 30
  const end = start + 30
  const a = wheelPoint(ascendant, start, 232)
  const b = wheelPoint(ascendant, end, 232)
  const c = wheelPoint(ascendant, end, 196)
  const d = wheelPoint(ascendant, start, 196)
  return {
    path: `M ${a.x} ${a.y} A 232 232 0 0 0 ${b.x} ${b.y} L ${c.x} ${c.y} A 196 196 0 0 1 ${d.x} ${d.y} Z`,
    label: wheelPoint(ascendant, start + 15, 214)
  }
}

// At radius 150, 13° leaves just over 33 units for a 30-unit marker.
// Pack from each direction on the circle, then average to centre each cluster.
// This also handles a cluster straddling 360°. Only labels move, never aspects.
export function labelAngles(longitudes: number[]) {
  const gap = 13
  const sorted = longitudes.map((angle, index) => ({ angle, index })).sort((a, b) => a.angle - b.angle)
  const result = [...longitudes]
  const n = sorted.length
  for (const [i, item] of sorted.entries()) {
    let forward = item.angle
    let backward = item.angle
    for (let j = 1; j < n; j++) {
      const left = sorted[(n + i - j) % n].angle - (i < j ? 360 : 0)
      const right = sorted[(i + j) % n].angle + (i + j >= n ? 360 : 0)
      forward = Math.max(forward, left + j * gap)
      backward = Math.min(backward, right - j * gap)
    }
    result[item.index] = (forward + backward) / 2
  }
  return result
}
