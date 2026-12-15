import { onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { isReadingTopic } from '../data/spreads.ts'
import { deckId, orderedCards, type Reading } from '../domain/tarot.ts'

const key = 'moli-tarot-history'
export const historyLimit = 8

function restore(value: unknown): Reading | null {
  if (!value || typeof value !== 'object') return null
  const { id, version, deckId: deck, spreadId, topic, source, cards, createdAt, question } = value as Partial<Reading>
  if (version !== undefined && version !== 1) return null
  if (deck !== undefined && deck !== deckId) return null
  if (typeof createdAt !== 'string' || !Number.isFinite(Date.parse(createdAt))) return null
  if (question !== undefined && (typeof question !== 'string' || question.length > 120)) return null
  if (source !== 'random' && source !== 'manual') return null
  if (!isReadingTopic(topic) || typeof spreadId !== 'string' || !Array.isArray(cards)) return null
  return {
    id: typeof id === 'string' ? id : undefined,
    version: 1, deckId, spreadId, topic, source, createdAt, question,
    cards: orderedCards({ spreadId, cards })
  }
}

export function parseHistory(raw: string | null): Reading[] {
  if (!raw) return []
  let values: unknown
  try {
    values = JSON.parse(raw)
  } catch {
    return []
  }
  if (!Array.isArray(values)) return []
  const valid: Reading[] = []
  for (const value of values) {
    try {
      const reading = restore(value)
      if (reading) valid.push(reading)
      if (valid.length === historyLimit) break
    } catch {
      // 某条记录的牌位或牌名失效时，其他记录仍可查看。
    }
  }
  return valid
}

export function prependReading(history: Reading[], reading: Reading, saveQuestion = false): Reading[] {
  const entry = { ...reading }
  if (!saveQuestion) delete entry.question
  return [entry, ...history].slice(0, historyLimit)
}

export function useReadingHistory() {
  const history = shallowRef<Reading[]>([])
  const storageNotice = ref('')

  function load() {
    try {
      history.value = parseHistory(window.localStorage.getItem(key))
      storageNotice.value = ''
    } catch {
      storageNotice.value = '浏览器未开放本地存储，本次记录只保留到离开页面为止。'
    }
  }

  function sync(event: StorageEvent) {
    if (event.key === key || event.key === null) load()
  }

  onMounted(() => {
    load()
    window.addEventListener('storage', sync)
  })
  onUnmounted(() => window.removeEventListener('storage', sync))

  function update(items: Reading[]) {
    history.value = items
    try {
      if (items.length) window.localStorage.setItem(key, JSON.stringify(items))
      else window.localStorage.removeItem(key)
      storageNotice.value = ''
    } catch {
      storageNotice.value = '这次更改只在当前页面生效。浏览器无法更新本地记录，刷新后可能仍显示原来的记录。'
    }
  }

  return {
    history,
    storageNotice,
    save: (reading: Reading, saveQuestion: boolean) => update(prependReading(history.value, reading, saveQuestion)),
    remove: (reading: Reading) => update(history.value.filter(item => item !== reading)),
    clear: () => update([])
  }
}
