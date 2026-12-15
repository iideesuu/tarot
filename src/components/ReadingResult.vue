<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getSpread, topicLabels } from '../data/spreads.ts'
import { matchQuestion } from '../domain/questions.ts'
import type { Reading, ReadingInterpretation } from '../domain/tarot.ts'
import '../styles/reading.css'
import ReadingPrompt from './ReadingPrompt.vue'

const props = defineProps<{ reading: Reading; interpretation: ReadingInterpretation; isExample: boolean }>()
defineEmits<{ reset: [] }>()

const base = import.meta.env.BASE_URL
const focus = computed(() => props.interpretation.cards[props.interpretation.focusIndex])
const context = computed(() => matchQuestion(props.reading.topic, props.reading.question))
const title = ref<HTMLElement | null>(null)
onMounted(() => {
  title.value?.focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: 'instant' })
})
</script>

<template>
  <section class="reading-result" aria-labelledby="reading-title">
    <div class="result-header">
      <div>
        <p class="eyebrow">{{ isExample ? '示例' : topicLabels[reading.topic] }} · {{ getSpread(reading.spreadId).name }}</p>
        <h1 id="reading-title" ref="title" tabindex="-1">
          {{ reading.question || '这一刻，牌想对你说' }}
        </h1>
      </div>
      <button class="button button-ghost" @click="$emit('reset')">{{ isExample ? '我也来抽' : '重新选牌' }}</button>
    </div>

    <div class="reading-letter">
      <div class="letter-copy">
        <p class="eyebrow">来自{{ focus.card.name }}的传讯 · {{ focus.orientation === 'upright' ? '正位' : '逆位' }}</p>
        <h2>{{ interpretation.message }}</h2>
        <p>{{ interpretation.overview }}</p>
        <p v-if="context" class="follow-up"><strong>{{ context.label }}</strong>{{ context.followUp }}</p>
      </div>
      <nav class="spread-map" :class="reading.spreadId" aria-label="跳至对应牌位解读">
        <a v-for="(entry, index) in interpretation.cards" :key="entry.position.id"
          :href="'#card-' + entry.position.id" :style="{ '--order': index }"
          :aria-label="'查看' + entry.position.label + '的' + entry.title + '解读'">
          <span>{{ entry.position.label.split(' · ')[0] }}</span>
          <img :class="{ reversed: entry.orientation === 'reversed' }" width="300" height="500"
            :src="base + 'deck/' + entry.card.id + '.svg'" alt="" />
          <strong>{{ entry.card.name }}</strong>
          <small>{{ entry.orientation === 'upright' ? '正位' : '逆位' }}</small>
        </a>
      </nav>
    </div>

    <section class="next-step">
      <h2>今天可以试试</h2>
      <div>
        <p>{{ interpretation.action }}</p>
        <p v-for="item in interpretation.reflection" :key="item">{{ item }}</p>
      </div>
    </section>

    <div class="result-cards">
      <h2>逐张读牌</h2>
      <article v-for="(entry, index) in interpretation.cards" :id="'card-' + entry.position.id"
        :key="entry.position.id" class="result-card" tabindex="-1">
        <img class="revealed-card" :class="{ reversed: entry.orientation === 'reversed' }"
          :src="base + 'deck/' + entry.card.id + '.svg'" width="300" height="500" alt="" />
        <div class="result-position">
          <p>0{{ index + 1 }}　{{ entry.position.label }}</p>
          <h3>{{ entry.title }}</h3>
          <small><span v-for="word in entry.keywords" :key="word">{{ word }}</span></small>
          <a class="text-link card-link" :href="base + 'cards/' + entry.card.id + '/'">查看{{ entry.card.name }}牌义 ↗</a>
        </div>
        <div class="result-meaning">
          <p class="position-lens">{{ entry.lens }}</p>
          <p>{{ entry.text }}</p>
          <p class="practical-advice"><strong>牌面提醒</strong>{{ entry.advice }}</p>
        </div>
      </article>
    </div>

    <section v-if="interpretation.patterns.length" class="pattern-list">
      <h2>牌与牌之间</h2>
      <p v-for="pattern in interpretation.patterns" :key="pattern">{{ pattern }}</p>
    </section>
    <ReadingPrompt :reading="reading" :interpretation="interpretation" />
    <div class="result-footer">
      <span>{{ isExample ? '示例未写入历史' : reading.source === 'manual' ? '手动录入' : '随机抽牌' }} · 本地牌义与关键词匹配，仅供自我探索和学习。</span>
      <button class="text-link" @click="$emit('reset')">再抽一次 ↗</button>
    </div>
  </section>
</template>
