import { major } from './cards/major.ts'
import { wands } from './cards/wands.ts'
import { cups } from './cards/cups.ts'
import { swords } from './cards/swords.ts'
import { pentacles } from './cards/pentacles.ts'

export const suits = [
  { key: 'wands', name: '权杖', en: 'Wands', symbol: '✦', description: '火的意志、行动与创造', theme: '行动、创造与意志' },
  { key: 'cups', name: '圣杯', en: 'Cups', symbol: '♡', description: '水的情绪、关系与直觉', theme: '情感、关系与直觉' },
  { key: 'swords', name: '宝剑', en: 'Swords', symbol: '⌁', description: '风的思想、选择与真相', theme: '沟通、判断与思想' },
  { key: 'pentacles', name: '星币', en: 'Pentacles', symbol: '◇', description: '土的身体、资源与日常', theme: '现实资源、身体与长期成果' }
] as const

export type Suit = typeof suits[number]['key']
export type Arcana = 'major' | 'minor'
export type CardOrientation = 'upright' | 'reversed'
export type Orientation = CardOrientation
export type ReadingTopic = 'general' | 'love' | 'career' | 'growth'

export interface CardMeaning {
  summary: string
  love: string
  career: string
  advice: string
}

export interface Card {
  id: string
  name: string
  nameEn: string
  number: number
  numberLabel: string
  symbol: string
  arcana: Arcana
  suit?: Suit
  suitName: string
  rank?: string
  element?: string
  keywords: Record<CardOrientation, string[]>
  meaning: Record<CardOrientation, CardMeaning>
  symbolism: string
  reflection: string
}

// Stable identifiers are shared by permalinks and locally saved readings.
export const tarotCards: Card[] = [...major, ...wands, ...cups, ...swords, ...pentacles]
export const cardsById: Record<string, Card> = Object.create(null)
for (const card of tarotCards) cardsById[card.id] = card

export function getCard(id: string): Card {
  const card = cardsById[id]
  if (!card) throw new Error(`未知塔罗牌：${id}`)
  return card
}
