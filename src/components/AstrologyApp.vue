<script setup lang="ts">
import { computed, nextTick, ref, shallowRef, watch } from 'vue'
import { CITIES, CITY_GROUPS, QUICK_CITIES } from '../data/cities.ts'
import { birthInstants, formatOffset } from '../domain/birth-time.ts'
import type { NatalChart } from '../domain/astrology.ts'
import '../styles/astrology.css'

const name = ref('')
const date = ref('2000-01-01')
const time = ref('00:00')
const selectedCityId = ref('beijing')
const city = computed(() => CITIES.find(item => item.id === selectedCityId.value)!)
const disambiguation = ref<'' | 'earlier' | 'later'>('')
const errorMessage = ref('')
const isCalculating = ref(false)
const formTitle = ref<HTMLElement>()
const result = shallowRef<{
  chart: NatalChart
  component: typeof import('./ChartReading.vue')['default']
}>()

const birth = computed(() => ({
  date: date.value, time: time.value, location: city.value.label,
  timezone: city.value.timezone, latitude: city.value.latitude, longitude: city.value.longitude
}))

const localTime = computed(() => {
  try {
    return { options: birthInstants(birth.value), error: '' }
  } catch (error) {
    return { options: [], error: error instanceof Error ? error.message : '请检查出生时间。' }
  }
})

watch(birth, () => {
  disambiguation.value = ''
  errorMessage.value = ''
})

async function calculate() {
  if (isCalculating.value || localTime.value.error) return
  isCalculating.value = true
  errorMessage.value = ''
  try {
    // Keep the ephemeris and SVG renderer out of the form's initial download.
    const [{ calculateNatalChart }, reading] = await Promise.all([
      import('../domain/astrology.ts'), import('./ChartReading.vue')
    ])
    const chart = calculateNatalChart({ ...birth.value, disambiguation: disambiguation.value || undefined })
    result.value = { chart, component: reading.default }
  } catch (error) {
    errorMessage.value = error instanceof Error && !(error instanceof TypeError)
      ? error.message : '星盘加载失败，请检查网络后刷新重试。'
  } finally {
    isCalculating.value = false
  }
}

async function reset() {
  result.value = undefined
  errorMessage.value = ''
  await nextTick()
  formTitle.value?.focus()
}
</script>

<template>
  <div class="astro-app">
    <form v-if="!result" class="astro-setup" autocomplete="off" :aria-busy="isCalculating" @submit.prevent="calculate">
      <div class="astro-setup-heading">
        <p class="eyebrow">输入出生资料</p>
        <h2 ref="formTitle" tabindex="-1">让天空回到你出生的那一刻</h2>
        <p>请输入出生地当时钟表上的时间。资料只在当前浏览器中计算，不会上传。</p>
      </div>
      <fieldset class="astro-form-grid" :disabled="isCalculating" aria-label="出生资料">
        <label class="astro-field">
          <span>称呼（可选）</span>
          <input v-model.trim="name" maxlength="30" placeholder="例如小满" />
        </label>
        <label class="astro-field">
          <span>出生日期</span>
          <input v-model="date" type="date" required />
        </label>
        <label class="astro-field">
          <span>出生时间</span>
          <input v-model="time" type="time" required />
        </label>
        <div class="astro-field astro-field-wide astro-city-field">
          <label for="birth-city">出生城市</label>
          <select id="birth-city" v-model="selectedCityId" required>
            <optgroup v-for="group in CITY_GROUPS" :key="group.label" :label="group.label">
              <option v-for="item in group.cities" :key="item.id" :value="item.id">{{ item.label }}</option>
            </optgroup>
          </select>
          <small class="astro-field-hint">
            {{ Math.abs(city.latitude).toFixed(2) }}°{{ city.latitude >= 0 ? 'N' : 'S' }} ·
            {{ Math.abs(city.longitude).toFixed(2) }}°{{ city.longitude >= 0 ? 'E' : 'W' }}
            <template v-if="city.id === 'xinjiang-urumqi'"> · 请使用北京时间</template>
          </small>
        </div>
        <div class="astro-field astro-city-field" aria-live="polite">
          <span>出生时区</span>
          <div class="astro-city-readout">
            <strong v-if="localTime.options.length === 1">{{ formatOffset(localTime.options[0].offsetHours) }}</strong>
            <strong v-else-if="localTime.options.length > 1">时钟回拨</strong>
            <strong v-else>请核对时间</strong>
            <small>{{ city.timezone }}</small>
          </div>
          <small class="astro-field-hint">根据出生日期和城市自动换算夏令时。</small>
        </div>
        <label v-if="localTime.options.length > 1" class="astro-field astro-full-row">
          <span>当地时钟回拨，这个时间出现了两次。请选择你出生时的那一次。</span>
          <select v-model="disambiguation" required>
            <option disabled value="">请选择</option>
            <option value="earlier">第一次 · {{ formatOffset(localTime.options[0].offsetHours) }}</option>
            <option value="later">第二次 · {{ formatOffset(localTime.options[1].offsetHours) }}</option>
          </select>
        </label>
        <div class="astro-field astro-full-row">
          <span>快速选择城市</span>
          <div class="astro-quick-cities" role="group" aria-label="快速选择常用城市">
            <button v-for="item in QUICK_CITIES" :key="item.id" type="button" class="astro-city-chip"
              :class="{ active: item.id === selectedCityId }" :aria-pressed="item.id === selectedCityId"
              @click="selectedCityId = item.id">
              {{ item.label.split('·')[1] }}
            </button>
          </div>
        </div>
      </fieldset>
      <p v-if="localTime.error || errorMessage" class="astro-error" role="alert">{{ localTime.error || errorMessage }}</p>
      <button type="submit" class="button button-primary astro-submit" :disabled="isCalculating || !!localTime.error">
        <span v-if="isCalculating" class="astro-spinner"></span><svg v-else aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1 Q12 12 23 12 Q12 12 12 23 Q12 12 1 12 Q12 12 12 1Z" />
        </svg>
        {{ isCalculating ? '正在排列星体…' : '生成我的星盘' }} <b aria-hidden="true">→</b>
      </button>
      <p class="astro-form-note">包含十颗星体、四轴、等宫制宫位与主要相位。</p>
    </form>
    <component v-else :is="result.component" :chart="result.chart" :name="name" @reset="reset" />
  </div>
</template>
