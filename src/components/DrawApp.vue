<script setup lang="ts">
import { computed, nextTick, onMounted, ref, shallowRef, watch } from 'vue'
import { tarotCards, type ReadingTopic } from '../data/cards.ts'
import { getSpread, isReadingTopic, spreadDefinitions, topicLabels } from '../data/spreads.ts'
import { deckId, drawCards, interpretReading, type Reading, type ReadingInterpretation } from '../domain/tarot.ts'
import { historyLimit, useReadingHistory } from '../composables/useReadingHistory.ts'
import ReadingHistory from './ReadingHistory.vue'
import ReadingResult from './ReadingResult.vue'
import '../styles/draw.css'

const mode = ref<Reading['source']>('random')
const selectedSpreadId = ref('three')
const spread = computed(() => getSpread(selectedSpreadId.value))
const topic = ref<ReadingTopic>('general')
const question = ref('')
const includeReversed = ref(true)
const saveQuestion = ref(false)
const errorMessage = ref('')
const setupTitle = ref<HTMLElement | null>(null)
const manualCards = ref<Reading['cards']>([])
const result = shallowRef<{ reading: Reading; interpretation: ReadingInterpretation } | null>(null)
const { history, save, remove, clear, storageNotice } = useReadingHistory()

watch(spread, value => {
  manualCards.value = value.positions.map(position => ({
    positionId: position.id, cardId: '', orientation: 'upright'
  }))
}, { immediate: true })
watch([mode, manualCards], () => { errorMessage.value = '' }, { deep: true })

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const requestedTopic = params.get('topic')
  if (isReadingTopic(requestedTopic)) topic.value = requestedTopic
  const requestedSpread = spreadDefinitions.find(item => item.id === params.get('spread'))
  if (requestedSpread) selectedSpreadId.value = requestedSpread.id
})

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
      :interpretation="result.interpretation"
      @reset="resetReading"
    />
    <template v-else>
      <form class="reading-setup" autocomplete="off" @submit.prevent="startReading">
        <h2 ref="setupTitle" class="setup-topline" tabindex="-1">
          <span class="setup-step">01</span>想怎样选牌？
        </h2>
        <div class="mode-switch" role="group" aria-label="占卜方式">
          <button type="button" :class="{ selected: mode === 'random' }" :aria-pressed="mode === 'random'" @click="mode = 'random'">
            随机抽牌 <small>从 78 张牌中抽取</small>
          </button>
          <button type="button" :class="{ selected: mode === 'manual' }" :aria-pressed="mode === 'manual'" @click="mode = 'manual'">
            录入我抽到的牌 <small>手动选择牌面和方向</small>
          </button>
        </div>
        <div class="setup-fields">
          <label>
            <span>你想把注意力放在哪里？</span>
            <select v-model="topic">
              <option v-for="(label, id) in topicLabels" :key="id" :value="id">{{ label }}</option>
            </select>
          </label>
          <label>
            <span>此刻的问题（可选）</span>
            <input v-model="question" maxlength="120" placeholder="我现在最需要看清什么？" aria-describedby="history-note" />
          </label>
        </div>

        <div class="history-options">
          <label class="toggle-label">
            <input v-model="saveQuestion" type="checkbox" aria-describedby="history-note" />
            <span class="toggle-ui"></span>这次也保存问题
          </label>
          <small id="history-note">当前浏览器保留最近 {{ historyLimit }} 次的牌面和主题。勾选后也会保存本次的问题原文。</small>
        </div>

        <h2 class="setup-topline spread-topline"><span class="setup-step">02</span>选择一个牌阵</h2>
        <div class="spread-options" role="group" aria-label="牌阵">
          <button
            v-for="option in spreadDefinitions"
            :key="option.id"
            type="button"
            class="spread-option"
            :class="{ selected: selectedSpreadId === option.id }"
            :aria-pressed="selectedSpreadId === option.id"
            @click="selectedSpreadId = option.id"
          >
            <span class="spread-count">{{ option.positions.length }}</span>
            <span><strong>{{ option.name }}</strong><small>{{ option.description }}</small></span>
            <i aria-hidden="true">✦</i>
          </button>
        </div>

        <div v-if="mode === 'random'" class="reversed-toggle">
          <label class="toggle-label">
            <input v-model="includeReversed" type="checkbox" />
            <span class="toggle-ui"></span>允许出现逆位
          </label>
          <small>{{ includeReversed ? '每张牌有一半的机会出现逆位。' : '这次只抽正位牌。' }}</small>
        </div>
        <div v-else class="manual-entry">
          <div class="manual-intro">
            <span class="setup-step">03</span>
            <div><strong>把牌面放回对应的位置</strong><p>每张牌只能用一次。选好牌名，再标出正位或逆位。</p></div>
          </div>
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
          <span aria-hidden="true">✦</span>{{ mode === 'random' ? '开始抽牌' : '开始解读' }} <b aria-hidden="true">→</b>
        </button>
      </form>
      <ReadingHistory v-if="history.length" :items="history" @open="showReading" @remove="remove" @clear="clear" />
    </template>
    <p v-if="storageNotice" class="form-error" role="status">{{ storageNotice }}</p>
  </div>
</template>
