<script setup lang="ts">
import AstroGlyph from './AstroGlyph.vue'
import { ZODIAC_SIGNS, type NatalChart, type ChartAspect } from '../domain/astrology.ts'
import { labelAngles, wheelPoint, zodiacSector } from './chart-wheel.ts'

// The result is an immutable snapshot. Re-entering the form unmounts this wheel.
const { chart, aspects } = defineProps<{ chart: NatalChart; aspects: ChartAspect[] }>()
const asc = chart.ascendant.longitude
const point = (longitude: number, radius: number) => wheelPoint(asc, longitude, radius)
const sectors = ZODIAC_SIGNS.map((sign, index) => ({ sign, ...zodiacSector(asc, index) }))
const houses = chart.houses.map(cusp => ({
  inner: point(cusp, 110), outer: point(cusp, 196), label: point(cusp + 15, 182)
}))
const axes = [chart.ascendant, chart.midheaven, chart.descendant, chart.imumCoeli].map(axis => ({
  ...axis, label: point(axis.longitude, 252), edge: point(axis.longitude, 232), tick: point(axis.longitude, 236)
}))
const labels = labelAngles(chart.planets.map(planet => planet.longitude))
const markers = chart.planets.map((planet, i) => ({
  planet, anchor: point(planet.longitude, 110), label: point(labels[i], 150)
}))
const anchors = new Map(markers.map(({ planet, anchor }) => [planet.id, anchor]))
const colors = { challenging: '#df8c96', harmonious: '#84c2a1', neutral: '#b8a9e5' }
const connections = aspects.map(aspect => ({
  id: `${aspect.planetA}-${aspect.planetB}`,
  a: anchors.get(aspect.planetA)!, b: anchors.get(aspect.planetB)!, color: colors[aspect.tone]
}))
</script>

<template>
  <section class="astro-wheel-panel" aria-label="本命星盘图">
    <div class="astro-wheel-wrap">
      <svg class="astro-wheel" viewBox="-10 -10 540 540" role="img"
        aria-label="本命星盘。左侧为上升点，沿逆时针方向排列十二宫。星体位置与相位请参阅下方文字。"
        text-anchor="middle" dominant-baseline="middle">
        <defs>
          <radialGradient id="astroWheelBg">
            <stop offset="0" stop-color="#29214b" />
            <stop offset="1" stop-color="#0c1024" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="260" r="232" fill="url(#astroWheelBg)" stroke="#a57827" stroke-opacity=".55" />
        <g v-for="({ sign, path, label }, index) in sectors" :key="sign.id">
          <path :d="path" :fill="index % 2 ? 'rgba(184,169,229,.09)' : 'rgba(230,189,99,.07)'"
            stroke="rgba(230,189,99,.28)" />
          <AstroGlyph class="astro-zodiac-symbol" :symbol="sign.symbol" :x="label.x - 11" :y="label.y - 11" width="22" height="22" />
        </g>
        <g v-for="({ inner, outer, label }, index) in houses" :key="index">
          <line :x1="inner.x" :y1="inner.y" :x2="outer.x" :y2="outer.y" stroke="rgba(233,231,245,.25)" />
          <text v-bind="label" class="astro-house-label">{{ index + 1 }}</text>
        </g>
        <g v-for="axis in axes" :key="axis.id">
          <line :x1="axis.edge.x" :y1="axis.edge.y" :x2="axis.tick.x" :y2="axis.tick.y" stroke="#e6bd63" />
          <text v-bind="axis.label" class="astro-axis-label">{{ axis.symbol }}</text>
        </g>
        <circle cx="260" cy="260" r="110" fill="none" stroke="rgba(233,231,245,.24)" />
        <line v-for="line in connections" :key="line.id" :x1="line.a.x" :y1="line.a.y"
          :x2="line.b.x" :y2="line.b.y" :stroke="line.color" stroke-opacity=".78" stroke-width="1.5" />
        <g v-for="{ planet, anchor, label } in markers" :key="planet.id">
          <line :x1="anchor.x" :y1="anchor.y" :x2="label.x" :y2="label.y" stroke="#e6bd63" stroke-opacity=".62" />
          <circle :cx="anchor.x" :cy="anchor.y" r="2.5" fill="#e6bd63" />
          <circle :cx="label.x" :cy="label.y" r="15" fill="#171d3d" stroke="#e6bd63" stroke-opacity=".7" />
          <AstroGlyph class="astro-planet-glyph" :symbol="planet.symbol" :x="label.x - 10" :y="label.y - 10" width="20" height="20" />
          <title>{{ planet.name }} · {{ planet.formatted }} · 第{{ planet.house }}宫</title>
        </g>
      </svg>
    </div>
    <p class="astro-wheel-caption">热带黄道 · 等宫制 · 金色圆点标记实际位置</p>
  </section>
</template>
