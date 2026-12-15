import type { Reading } from '../domain/tarot.ts'
import { questions } from '../domain/questions.ts'

// 指南与完整演示共用一组固定牌面。演示只供阅读，不调用抽牌、保存流程。
export const example = {
  topic: 'love',
  spreadId: 'three',
  question: questions.love.find(item => item.id === 'return')!.text,
  cards: [
    { positionId: 'past', cardId: 'the-tower', orientation: 'upright' },
    { positionId: 'present', cardId: 'the-star', orientation: 'upright' },
    { positionId: 'future', cardId: 'the-moon', orientation: 'reversed' }
  ]
} satisfies Pick<Reading, 'topic' | 'spreadId' | 'question' | 'cards'>
