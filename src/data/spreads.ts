import type { ReadingTopic } from './cards.ts'

export const topicLabels: Record<ReadingTopic, string> = {
  general: '综合指引',
  love: '感情关系',
  career: '工作方向',
  growth: '个人成长'
}

export function isReadingTopic(value: unknown): value is ReadingTopic {
  return typeof value === 'string' && Object.hasOwn(topicLabels, value)
}

export interface SpreadPosition {
  id: string
  label: string
  meaning: string
}

export interface SpreadDefinition {
  id: string
  name: string
  description: string
  positions: SpreadPosition[]
}

export const spreadDefinitions: SpreadDefinition[] = [
  {
    id: 'single',
    name: '一张牌 · 今日指引',
    description: '找出今天值得留意的一件事。',
    positions: [
      { id: 'guidance', label: '当下指引', meaning: '看看这张牌让你想起今天的哪一刻。' }
    ]
  },
  {
    id: 'three',
    name: '三张牌 · 时间之河',
    description: '从过去的经历出发，看清当下与可能的走向。',
    positions: [
      { id: 'past', label: '过去 · 来处', meaning: '过去的哪段经历，仍在影响今天的选择？' },
      { id: 'present', label: '现在 · 当下', meaning: '留意眼前的事实，以及手中已有的资源。' },
      { id: 'future', label: '未来 · 趋势', meaning: '如果维持现在的做法，事情可能怎样发展？' }
    ]
  },
  {
    id: 'five',
    name: '五张牌 · 心灵罗盘',
    description: '辨认阻碍和助力，想清下一步怎么走。',
    positions: [
      { id: 'situation', label: '处境 · 核心', meaning: '试着用一句话说出你眼下最在意的事。' },
      { id: 'challenge', label: '阻碍 · 阴影', meaning: '什么让你停了下来？熟悉的做法也可能成为限制。' },
      { id: 'support', label: '助力 · 资源', meaning: '谁能帮你一把？还有什么能力可以重新拾起？' },
      { id: 'action', label: '行动 · 下一步', meaning: '选一个今天可以尝试、之后也能调整的做法。' },
      { id: 'direction', label: '趋势 · 远方', meaning: '行动之后，哪些迹象能帮你判断是否需要转向？' }
    ]
  }
]

export const spreadsById: Record<string, SpreadDefinition> = Object.fromEntries(
  spreadDefinitions.map(spread => [spread.id, spread])
)

export function getSpread(id: string): SpreadDefinition {
  if (typeof id !== 'string' || !Object.hasOwn(spreadsById, id)) throw new Error('请选择有效的牌阵。')
  return spreadsById[id]
}
