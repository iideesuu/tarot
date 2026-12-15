<script setup lang="ts">
import { computed, nextTick, onMounted, ref, shallowRef, watch } from 'vue'
import { tarotCards, type ReadingTopic } from '../data/cards.ts'
import { getSpread, isReadingTopic, spreadDefinitions, topicLabels } from '../data/spreads.ts'
import { example } from '../data/example.ts'
import { deckId, drawCards, interpretReading, type Reading, type ReadingInterpretation } from '../domain/tarot.ts'
import { historyLimit, useReadingHistory } from '../composables/useReadingHistory.ts'
import { presetQuestion, questions, rephrase } from '../domain/questions.ts'
import ReadingHistory from './ReadingHistory.vue'
import ReadingResult from './ReadingResult.vue'
import '../styles/draw.css'

const base = import.meta.env.BASE_URL
const isExample = ref(false)
const mode = ref<Reading['source']>('random')
const selectedSpreadId = ref('three')
const spread = computed(() => getSpread(selectedSpreadId.value))
const topic = ref<ReadingTopic>('general')
const question = ref('')
const questionInput = ref<HTMLTextAreaElement | null>(null)
const suggestion = computed(() => rephrase(topic.value, question.value))
const includeReversed = ref(true)
const saveQuestion = ref(false)
const errorMessage = ref('')
const setupTitle = ref<HTMLElement | null>(null)
const manualCards = ref<Reading['cards']>([])
const result = shallowRef<{ reading: Reading; interpretation: ReadingInterpretation } | null>(null)
const { history, save, remove, clear, storageNotice } = useReadingHistory()

watch(topic, (_, previous) => {
  if (questions[previous].some(item => item.text === question.value)) question.value = ''
})

watch(spread, value => {
  manualCards.value = value.positions.map(position => ({
    positionId: position.id, cardId: '', orientation: 'upright'
  }))
}, { immediate: true })
watch([mode, manualCards], () => { errorMessage.value = '' }, { deep: true })

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  if (params.get('example') === 'repair') {
    isExample.value = true
    topic.value = example.topic
    selectedSpreadId.value = example.spreadId
    showReading({ ...example, source: 'manual', createdAt: new Date().toISOString() })
    return
  }
  const requestedTopic = params.get('topic')
  if (isReadingTopic(requestedTopic)) topic.value = requestedTopic
  question.value = presetQuestion(topic.value, params)
  const requestedSpread = spreadDefinitions.find(item => item.id === params.get('spread'))
  if (requestedSpread) selectedSpreadId.value = requestedSpread.id
})

function fillQuestion(text: string) {
  question.value = text
  if (window.matchMedia('(pointer: fine)').matches) questionInput.value?.focus({ preventScroll: true })
}

function showReading(reading: Reading) {
  const interpretation = interpretReading(reading)
  result.value = { reading, interpretation }
  errorMessage.value = ''
}

function startReading() {
  if (result.value) return
  try {
    const { id, positions } = spread.value
    const cards = mode.value === 'manual'
      ? manualCards.value.map(item => ({ ...item }))
      : drawCards(tarotCards, positions.length, includeReversed.value).map(({ card, orientation }, index) => ({
          positionId: positions[index].id, cardId: card.id, orientation
        }))
    const reading: Reading = {
      version: 1,
      deckId,
      spreadId: id,
      question: question.value.trim() || undefined,
      topic: topic.value,
      source: mode.value,
      cards,
      createdAt: new Date().toISOString()
    }
    showReading(reading)
    save(reading, saveQuestion.value)
    question.value = ''
    saveQuestion.value = false
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : '这次抽牌没有完成，请再试一次。'
  }
}

async function resetReading() {
  if (isExample.value || window.location.hash.startsWith('#card-')) {
    const url = new URL(window.location.href)
    url.searchParams.delete('example')
    url.hash = ''
    window.history.replaceState(window.history.state, '', url)
  }
  if (isExample.value) {
    question.value = example.question
    isExample.value = false
  }
  result.value = null
  await nextTick()
  setupTitle.value?.focus()
}
</script>

<template>
  <div class="draw-app">
    <ReadingResult
      v-if="result"
      :reading="result.reading"
      :is-example="isExample"
      :interpretation="result.interpretation"
      @reset="resetReading"
    />
    <template v-else>
      <form autocomplete="off" @submit.prevent="startReading">
        <header class="draw-heading">
          <h1 ref="setupTitle" tabindex="-1">塔罗传讯</h1>
          <div class="mode-switch" role="group" aria-label="选牌方式">
            <button type="button" :aria-pressed="mode === 'random'" @click="mode = 'random'">随机抽牌</button>
            <button type="button" :aria-pressed="mode === 'manual'" @click="mode = 'manual'">录入手牌</button>
          </div>
        </header>
        <div class="reading-setup">
          <div class="setup-fields">
            <div class="setup-heading">
              <h2><span>01</span>你想问什么？</h2>
              <select v-model="topic" aria-label="选择主题">
                <option v-for="(label, id) in topicLabels" :key="id" :value="id">{{ label }}</option>
              </select>
            </div>
            <div class="question-field">
              <textarea id="question" ref="questionInput" v-model="question" maxlength="120" rows="3"
                aria-label="此刻的问题（可选）" aria-describedby="history-note"
                placeholder="写下心里的问题，选一句灵感，或者留空。" />
              <button v-if="question" type="button" aria-label="清除问题" @click="fillQuestion('')">×</button>
              <small>{{ question.length }} / 120</small>
            </div>
            <div class="question-ideas">
              <template v-if="suggestion">
                <p>想把重点放在自己能把握的事上？试试这样问</p>
                <button type="button" class="suggestion" @click="fillQuestion(suggestion)">{{ suggestion }}</button>
              </template>
              <div v-else class="preset-list" role="group" aria-label="选择提问灵感">
                <p>选择提问灵感，按你的经历改写</p>
                <button v-for="item in questions[topic]" :key="item.id" type="button"
                  :aria-label="item.text" :class="{ chosen: question === item.text }" @click="fillQuestion(item.text)">
                  <span>{{ item.text }}</span><span>{{ item.label }}</span>
                </button>
              </div>
            </div>
            <div class="history-options">
              <label class="toggle-label">
                <input v-model="saveQuestion" type="checkbox" aria-describedby="history-note" />
                <span class="toggle-ui"></span>这次也保存问题
              </label>
              <small id="history-note">本机留存最近 {{ historyLimit }} 次牌面<span>，默认不保存问题原文</span>。</small>
            </div>
          </div>

          <div class="spread-setup">
            <div class="setup-heading">
              <h2><span>02</span>选择牌阵</h2>
              <a class="text-link" :href="base + 'guide/'">抽牌指南 ↗</a>
            </div>
            <div class="spread-options" role="group" aria-label="牌阵">
              <button v-for="option in spreadDefinitions" :key="option.id"
                type="button" class="spread-option" :aria-pressed="selectedSpreadId === option.id"
                @click="selectedSpreadId = option.id">
                <span>{{ option.name.split(' · ')[0] }}</span>{{ option.name.split(' · ')[1] }}
              </button>
            </div>

            <template v-if="mode === 'random'">
              <div :key="spread.id" class="deck-preview" :class="spread.id">
                <div v-for="(position, index) in spread.positions" :key="position.id" :style="{ '--order': index }">
                  <img :src="base + 'deck/back.svg'" alt="" width="300" height="500" />
                  <span>{{ position.label.split(' · ')[0] }}</span>
                </div>
              </div>
              <p class="spread-description">{{ spread.description }}</p>
              <div class="reversed-toggle">
                <label class="toggle-label">
                  <input v-model="includeReversed" type="checkbox" />
                  <span class="toggle-ui"></span>允许出现逆位
                </label>
                <small>{{ includeReversed ? '每张牌有一半概率为逆位' : '本次只抽正位牌' }}</small>
              </div>
            </template>
            <div v-else class="manual-entry">
              <p>依照牌位填入不同的牌，再选择正位或逆位。</p>
              <div class="manual-rows">
                <div v-for="(entry, index) in manualCards" :key="entry.positionId" class="manual-row">
                  <span class="manual-position"><b>{{ index + 1 }}</b>{{ spread.positions[index].label }}</span>
                  <select v-model="entry.cardId" :aria-label="`${spread.positions[index].label}的牌`">
                    <option value="" disabled>选择一张牌</option>
                    <option v-for="card in tarotCards" :key="card.id" :value="card.id">{{ card.numberLabel }} · {{ card.name }}</option>
                  </select>
                  <div class="orientation-switch" role="group" :aria-label="`${spread.positions[index].label}的方向`">
                    <button
                      v-for="direction in (['upright', 'reversed'] as const)"
                      :key="direction"
                      type="button"
                      :aria-pressed="entry.orientation === direction"
                      :class="{ active: entry.orientation === direction }"
                      @click="entry.orientation = direction"
                    >{{ direction === 'upright' ? '正位' : '逆位' }}</button>
                  </div>
                </div>
              </div>
            </div>
            <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>
            <button class="button button-primary draw-button" type="submit">
              <span aria-hidden="true">✦</span>{{ mode === 'random' ? '抽取' + spread.name.split(' · ')[0] : '开始解读' }}
            </button>
          </div>
        </div>
      </form>
      <ReadingHistory v-if="history.length" :items="history" @open="showReading" @remove="remove" @clear="clear" />
    </template>
    <p v-if="storageNotice" class="form-error" role="status">{{ storageNotice }}</p>
  </div>
</template>
