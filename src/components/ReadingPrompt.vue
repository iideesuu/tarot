<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { buildPrompt } from '../domain/questions.ts'
import type { Reading, ReadingInterpretation } from '../domain/tarot.ts'

const props = defineProps<{ reading: Reading; interpretation: ReadingInterpretation }>()
const includeQuestion = ref(false)
const text = computed(() => buildPrompt(props.reading, props.interpretation, includeQuestion.value))
const field = ref<HTMLTextAreaElement | null>(null)
const notice = ref('')

watch(text, () => { notice.value = '' })

async function copyPrompt() {
  const snapshot = text.value
  try {
    await navigator.clipboard.writeText(snapshot)
    if (snapshot === text.value) notice.value = '已复制提示词'
  } catch {
    field.value?.select()
    notice.value = '请手动复制选中的文字'
  }
}
</script>

<template>
  <details class="reading-prompt">
    <summary>想再读深一点？<span>查看解读提示词</span></summary>
    <p>这份提示词包含本次牌阵和牌义关键词。你可以自行复制到其他工具继续提问，本站不会发送你的内容。</p>
    <label v-if="reading.question" class="toggle-label">
      <input v-model="includeQuestion" type="checkbox" />
      <span class="toggle-ui"></span>在提示词里加入我的问题原文
    </label>
    <textarea ref="field" :value="text" aria-label="深度解读提示词" rows="9" readonly />
    <div>
      <button class="button button-ghost" @click="copyPrompt">复制提示词</button>
      <span role="status">{{ notice }}</span>
    </div>
  </details>
</template>
