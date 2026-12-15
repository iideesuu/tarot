import assert from 'node:assert/strict'
import test from 'node:test'
import { tarotCards, type CardOrientation, type ReadingTopic } from '../src/data/cards.ts'
import { messages } from '../src/data/messages.ts'
import { exercises } from '../src/data/messages-practices.ts'
import { getSpread, topicLabels } from '../src/data/spreads.ts'
import { questions } from '../src/domain/questions.ts'
import { interpretReading, type Reading } from '../src/domain/tarot.ts'

const topics = Object.keys(topicLabels) as ReadingTopic[]
const sides: CardOrientation[] = ['upright', 'reversed']

function deal(spreadId: string, topic: ReadingTopic, ids: string[], orientation: CardOrientation = 'upright'): Reading {
  return {
    spreadId,
    source: 'manual',
    topic,
    createdAt: '2026-10-01T12:00:00.000Z',
    cards: getSpread(spreadId).positions.map((position, i) => ({
      positionId: position.id, cardId: ids[i], orientation
    }))
  }
}

test('78 张牌正逆位各有一条独立的第二人称传讯，四个主题都能落实和回望', () => {
  const lines = new Set<string>()
  const thoughts = new Set<string>()
  const aims = new Set<string>()
  const actions = new Set<string>()
  const reviews = new Set<string>()
  assert.deepEqual(Object.keys(messages).sort(), tarotCards.map(card => card.id).sort())
  for (const card of tarotCards) {
    for (const orientation of sides) {
      const { message, aim, thought } = messages[card.id][orientation]
      assert.match(message, /你/)
      assert.match(message, /^[^。！？]+[。？]$/)
      assert.doesNotMatch(message, /注定|一定会|必然|永远|保证|命中注定/)
      assert.ok(!lines.has(message), card.id)
      lines.add(message)
      thoughts.add(thought)
      aims.add(aim)
      const lenses = new Set<string>()
      for (const topic of topics) {
        const result = interpretReading(deal('single', topic, [card.id], orientation))
        const [entry] = result.cards
        assert.equal(result.focusIndex, 0)
        assert.equal(result.message, message)
        assert.ok(!entry.text.includes(message))
        assert.ok(entry.lens.includes(aim))
        assert.ok(!entry.text.includes(entry.lens))
        assert.notEqual(result.action, entry.advice)
        assert.equal(result.reflection.length, 1)
        assert.match(result.reflection[0], /？$/)
        assert.ok(result.overview.includes(thought))
        assert.ok(!result.overview.includes('undefined'))
        lenses.add(entry.lens)
        actions.add(result.action)
        reviews.add(result.reflection[0])
      }
      assert.equal(lenses.size, topics.length)
    }
  }
  assert.equal(lines.size, 156)
  assert.equal(thoughts.size, lines.size)
  assert.equal(aims.size, lines.size)
  assert.equal(actions.size, topics.length * Object.keys(exercises).length)
  assert.equal(reviews.size, actions.size)
})

test('三张读当下，五张读行动位，恢复乱序牌面仍按关键牌的方向传讯', () => {
  for (const [spread, index, ids] of [
    ['three', 1, ['the-fool', 'the-moon', 'the-sun']],
    ['five', 3, ['the-star', 'cups-8', 'the-sun', 'the-moon', 'wands-6']]
  ] as const) {
    const reading = deal(spread, 'love', [...ids])
    const original = interpretReading(reading)
    assert.equal(original.focusIndex, index)
    assert.equal(original.message, messages['the-moon'].upright.message)
    reading.cards[index].orientation = 'reversed'
    const reversed = interpretReading(reading)
    assert.equal(reversed.message, messages['the-moon'].reversed.message)
    assert.notEqual(reversed.cards[index].lens, original.cards[index].lens)
    assert.notEqual(reversed.action, original.action)
    assert.ok(reversed.patterns.some(pattern => pattern.includes('月亮与太阳')))
    assert.deepEqual(interpretReading({ ...reading, cards: [...reading.cards].reverse() }), reversed)
  }
})

test('阻碍、助力、行动与趋势分别影响总览，同一张牌换位置有不同的观察角度', () => {
  const reading = deal('five', 'growth', ['the-fool', 'cups-2', 'the-moon', 'swords-3', 'wands-6'])
  const first = interpretReading(reading)
  const lenses = new Set<string>()
  for (let i = 0; i < reading.cards.length; i++) {
    const cards = reading.cards.map(item => ({ ...item }))
    cards[i].cardId = 'the-world'
    const next = interpretReading({ ...reading, cards })
    assert.notEqual(next.overview, first.overview)
    lenses.add(next.cards[i].lens)
  }
  assert.equal(lenses.size, 5)
})

test('匹配到的问题为总览提供情境，不会改动抽牌结果或引用私人原文', () => {
  for (const topic of topics) {
    for (const preset of questions[topic]) {
      const reading = deal('three', topic, ['the-empress', 'cups-2', 'the-star'])
      const first = interpretReading(reading)
      const result = interpretReading({ ...reading, question: preset.text })
      assert.ok(result.overview.includes(preset.scene))
      assert.ok(!result.overview.includes(preset.text))
      assert.deepEqual(result.cards, first.cards)
      assert.equal(result.message, first.message)
    }
  }
})
