<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { planetMeta, type NatalChart, type PlanetPosition } from '../domain/astrology.ts'
import { formatOffset } from '../domain/birth-time.ts'
import AstroGlyph from './AstroGlyph.vue'
import ChartWheel from './ChartWheel.vue'

const { chart, name } = defineProps<{ chart: NatalChart; name: string }>()
defineEmits<{ reset: [] }>()
const title = ref<HTMLElement>()
onMounted(() => title.value?.focus())

const { birth, planets, ascendant, midheaven, descendant, imumCoeli } = chart
const axes = [ascendant, midheaven, descendant, imumCoeli]
const bigThree = [planets[0], planets[1], ascendant]
const aspects = chart.aspects.slice(0, 8)
const firstAspect = aspects[0]
const tones = {
  challenging: '可以留意两种需求在哪些时刻发生冲突。',
  neutral: '可以观察这两种主题何时一起出现。',
  harmonious: '可以留意这两种力量如何相互支持。'
}

const styles = { 火: '主动表达', 土: '重视实际行动', 风: '借助交流来理解问题', 水: '留意情绪变化' }
function interpretation(planet: PlanetPosition) {
  return `${planet.name}象征${planet.description}。在这些事情上，${planet.sign.name}的${planet.sign.element}象特质提示你观察自己是否更倾向于${styles[planet.sign.element]}。`
}

const elements = Object.keys(styles) as (keyof typeof styles)[]
const counts = elements.map(element => ({
  element, count: planets.filter(planet => planet.sign.element === element).length
}))
const maximum = Math.max(...counts.map(item => item.count))
const dominant = counts.filter(item => item.count === maximum).map(item => item.element + '象')
</script>

<template>
  <div class="astro-result">
    <div class="astro-result-header">
      <div>
        <p class="eyebrow">星体已经就位</p>
        <h2 ref="title" tabindex="-1">{{ name || '你' }}的本命星盘</h2>
        <p>{{ birth.date }} · {{ birth.time }} {{ formatOffset(chart.offsetHours) }} · {{ birth.location }}</p>
      </div>
      <button type="button" class="button button-ghost" @click="$emit('reset')">重新输入</button>
    </div>
    <div class="astro-main-grid">
      <ChartWheel :chart="chart" :aspects="aspects" />
      <section class="astro-summary" aria-label="星盘摘要">
        <div class="astro-big-three">
          <article v-for="item in bigThree" :key="item.id">
            <span v-if="item.id === 'ascendant'">{{ item.symbol }}</span>
            <span v-else><AstroGlyph :symbol="item.symbol" /></span>
            <small>{{ item.name }}</small>
            <strong>{{ item.sign.name }}</strong>
            <em>{{ item.degrees }}</em>
          </article>
        </div>
        <div class="astro-axis-card">
          <p class="eyebrow">四轴</p>
          <div v-for="axis in axes" :key="axis.id">
            <span>{{ axis.name }} {{ axis.symbol }}</span>
            <strong>{{ axis.formatted }}</strong>
          </div>
        </div>
        <div v-if="aspects.length" class="astro-aspects">
          <p class="eyebrow">主要相位 · 按偏差角度排序</p>
          <div v-for="aspect in aspects" :key="aspect.planetA + aspect.planetB">
            <span>{{ planetMeta[aspect.planetA].name }} {{ aspect.type }} {{ planetMeta[aspect.planetB].name }}</span>
            <small>{{ aspect.orb.toFixed(1) }}°</small>
          </div>
          <p v-if="chart.aspects.length > aspects.length" class="astro-field-hint">
            图中和此处展示最接近标准角度的 {{ aspects.length }} 组相位。
          </p>
        </div>
      </section>
    </div>
    <section class="astro-placements">
      <div class="astro-section-heading">
        <div>
          <p class="eyebrow">你的星体地图</p>
          <h3>十颗星体落在哪里</h3>
        </div>
        <span>位置 · 宫位 · 主题</span>
      </div>
      <div class="astro-placement-grid">
        <article v-for="planet in planets" :key="planet.id" class="astro-placement">
          <div class="astro-placement-icon"><AstroGlyph :symbol="planet.symbol" /></div>
          <div>
            <strong>{{ planet.name }}</strong>
            <small>{{ planet.formatted }} · 第{{ planet.house }}宫</small>
            <p>{{ interpretation(planet) }}</p>
          </div>
          <i v-if="planet.retrograde">逆行</i>
        </article>
      </div>
    </section>
    <section class="astro-reading">
      <article>
        <p class="eyebrow">莫里i的解读</p>
        <h3>你的星盘，像一封写给自己的信</h3>
        <p>可以先从太阳、月亮、上升三个位置开始，想想自己想成为什么样的人、如何感受，以及别人最先看见的你。</p>
        <div class="astro-reading-points">
          <span>· {{ planets[0].sign.name }}太阳落在第{{ planets[0].house }}宫，哪些事情让你愿意持续投入？</span>
          <span>· {{ planets[1].sign.name }}月亮落在第{{ planets[1].house }}宫，怎样的环境让你安心？</span>
          <span>· 上升在{{ ascendant.sign.name }}，你给人的第一印象与自己的感受有哪些差别？</span>
          <span>· 十颗星体中，{{ dominant.join('、') }}{{ dominant.length > 1 ? '各' : '' }}有 {{ maximum }} 颗，占比最高。</span>
          <span v-if="firstAspect">
            · {{ planetMeta[firstAspect.planetA].name }}与{{ planetMeta[firstAspect.planetB].name }}形成{{ firstAspect.type }}，
            与标准角度相差 {{ firstAspect.orb.toFixed(1) }}°。{{ tones[firstAspect.tone] }}
          </span>
        </div>
      </article>
      <article class="astro-reading-note">
        <p class="eyebrow">如何阅读</p>
        <h3>读懂图中的位置</h3>
        <ul>
          <li>从左侧上升点开始，沿逆时针方向依次读第一宫到第十二宫，每宫占 30°。</li>
          <li>外圈标出十二星座。星体符号旁的金线指向实际位置，内圈连线表示主要相位。</li>
          <li>逆行表示从地球观察时，星体的黄经暂时减小。</li>
        </ul>
      </article>
    </section>
    <p class="astro-disclaimer">星盘使用 Astronomy Engine 在本地计算。出生时间、城市坐标与历史时区数据可能影响结果，解读仅供自我观察与学习。</p>
  </div>
</template>
