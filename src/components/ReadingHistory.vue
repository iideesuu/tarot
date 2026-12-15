<script setup lang="ts">
import { topicLabels } from '../data/spreads.ts'
import type { Reading } from '../domain/tarot.ts'

defineProps<{ items: Reading[] }>()
defineEmits<{ open: [reading: Reading]; remove: [reading: Reading]; clear: [] }>()

const formatter = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit'
})

function formatDate(value: string) {
  return formatter.format(new Date(value))
}
</script>

<template>
  <section class="history-strip" aria-labelledby="history-heading">
    <div class="split-heading">
      <div>
        <p class="eyebrow">仅在此浏览器保存</p>
        <h2 id="history-heading">最近的传讯</h2>
      </div>
      <button class="text-link" @click="$emit('clear')">清空记录</button>
    </div>
    <div v-for="(item, index) in items" :key="`${item.createdAt}-${index}`" class="history-row">
      <button class="history-item" @click="$emit('open', item)">
        <span>{{ formatDate(item.createdAt) }}</span>
        <strong>{{ item.question || topicLabels[item.topic] }}</strong>
        <small>{{ item.source === 'manual' ? '手动录入' : '随机抽牌' }} · {{ item.cards.length }} 张牌</small>
        <b aria-hidden="true">→</b>
      </button>
      <button
        class="history-remove"
        :aria-label="`删除 ${formatDate(item.createdAt)} 的${topicLabels[item.topic]}记录`"
        @click="$emit('remove', item)"
      >删除</button>
    </div>
  </section>
</template>
