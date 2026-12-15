<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getSpread, topicLabels } from '../data/spreads.ts'
import type { Reading, ReadingInterpretation } from '../domain/tarot.ts'

defineProps<{ reading: Reading; interpretation: ReadingInterpretation }>()
defineEmits<{ reset: [] }>()

const base = import.meta.env.BASE_URL
const title = ref<HTMLElement | null>(null)
onMounted(() => title.value?.focus())
</script>

<template>
  <section class="reading-result" aria-labelledby="reading-title">
    <div class="result-header">
      <div>
        <p class="eyebrow">{{ reading.source === 'manual' ? '现实牌面记录' : '随机抽牌' }} · {{ topicLabels[reading.topic] }}</p>
        <h2 id="reading-title" ref="title" tabindex="-1">{{ getSpread(reading.spreadId).name }}</h2>
        <p v-if="reading.question" class="result-question">“{{ reading.question }}”</p>
      </div>
      <button class="button button-ghost" @click="$emit('reset')">重新占卜</button>
    </div>
    <div class="result-cards">
      <article v-for="(entry, index) in interpretation.cards" :key="entry.position.id" class="result-card">
        <div class="result-position">
          <span>{{ String(index + 1).padStart(2, '0') }}</span>
          <strong>{{ entry.position.label }}</strong>
          <small>{{ entry.position.meaning }}</small>
        </div>
        <div
          class="revealed-card"
          :class="[{ reversed: entry.orientation === 'reversed' }, entry.card.arcana, entry.card.suit]"
          aria-hidden="true"
        >
          <span>{{ entry.card.symbol }}</span>
          <small>{{ entry.card.numberLabel }}</small>
          <strong>{{ entry.card.name }}</strong>
        </div>
        <div class="result-meaning">
          <h3 class="meaning-chip">{{ entry.title }}</h3>
          <p>{{ entry.text }}</p>
          <p class="practical-advice"><strong>可以尝试</strong> {{ entry.advice }}</p>
          <div class="result-keywords">
            <span v-for="word in entry.keywords" :key="word">{{ word }}</span>
          </div>
          <a class="text-link card-link" :href="`${base}cards/${entry.card.id}/`">查看{{ entry.card.name }}牌义 ↗</a>
        </div>
      </article>
    </div>
    <div class="interpretation-grid">
      <article class="interpretation-panel">
        <p class="eyebrow">莫里i的解读</p>
        <h3>把牌面连起来看</h3>
        <p>{{ interpretation.overview }}</p>
        <div v-if="interpretation.patterns.length" class="pattern-list">
          <span v-for="pattern in interpretation.patterns" :key="pattern">✦ {{ pattern }}</span>
        </div>
      </article>
      <article class="interpretation-panel reflection-panel">
        <p class="eyebrow">抽牌之后</p>
        <h3>留给自己的思考</h3>
        <ul><li v-for="prompt in interpretation.reflection" :key="prompt">{{ prompt }}</li></ul>
      </article>
    </div>
    <div class="result-footer">
      <span>这些解读供学习和自我反思，选择始终在你手里。</span>
      <button class="text-link" @click="$emit('reset')">再抽一次 ↗</button>
    </div>
  </section>
</template>
