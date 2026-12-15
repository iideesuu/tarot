import assert from 'node:assert/strict'
import test from 'node:test'
import { cardsById, suits, tarotCards, type ReadingTopic } from '../src/data/cards.ts'
import { getSpread, spreadDefinitions, topicLabels } from '../src/data/spreads.ts'
import { drawCards, interpretReading, type Reading } from '../src/domain/tarot.ts'
import { historyLimit, parseHistory, prependReading } from '../src/composables/useReadingHistory.ts'

function sample(spreadId = 'three', topic: ReadingTopic = 'general'): Reading {
  return {
    spreadId,
    topic,
    source: 'manual',
    createdAt: '2026-10-01T01:20:00.000Z',
    cards: getSpread(spreadId).positions.map((position, index) => ({
      positionId: position.id,
      cardId: tarotCards[index].id,
      orientation: index % 2 ? 'reversed' : 'upright'
    }))
  }
}

test('牌库包含 22 张大牌和 4 组各 14 张小牌，牌面及双向解读完整', () => {
  assert.equal(tarotCards.length, 78)
  assert.equal(Object.keys(cardsById).length, 78)
  assert.equal(tarotCards.filter(card => card.arcana === 'major').length, 22)
  assert.equal(suits.length, 4)
  for (const { key } of suits) {
    const group = tarotCards.filter(card => card.suit === key)
    assert.equal(group.length, 14)
    assert.ok(group.every(card => card.arcana === 'minor'))
  }
  for (const card of tarotCards) {
    assert.match(card.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.notEqual(card.meaning.upright.advice, card.meaning.reversed.advice, `${card.id} 的正逆位行动建议重复`)
    for (const field of ['name', 'nameEn', 'numberLabel', 'symbol', 'symbolism', 'reflection'] as const) {
      assert.ok(card[field].trim(), `${card.id} 缺少 ${field}`)
    }
    for (const side of ['upright', 'reversed'] as const) {
      const words = card.keywords[side]
      assert.ok(words.length >= 3 && words.every(word => word.trim()))
      assert.equal(new Set(words).size, words.length)
      for (const field of ['summary', 'love', 'career', 'advice'] as const) {
        assert.ok(card.meaning[side][field].trim(), `${card.id} 缺少 ${side} ${field}`)
      }
    }
  }
})

test('随机抽牌不放回、不改变原牌库，关闭逆位时只产生正位', () => {
  const before = tarotCards.map(card => card.id)
  for (const count of [1, 3, 5, 78]) {
    for (const reversed of [true, false]) {
      const draw = drawCards(tarotCards, count, reversed)
      assert.equal(draw.length, count)
      assert.equal(new Set(draw.map(item => item.card.id)).size, count)
      assert.ok(draw.every(item => item.orientation === 'upright' || (reversed && item.orientation === 'reversed')))
    }
  }
  assert.deepEqual(tarotCards.map(card => card.id), before)
  for (const count of [-1, 0, 1.5, 79]) assert.throws(() => drawCards(tarotCards, count))
  assert.throws(() => drawCards([tarotCards[0], tarotCards[0]], 1), /重复/)
})

test('每个牌阵及主题都按牌位配对，同一条建议只显示一次', () => {
  for (const spread of spreadDefinitions) {
    for (const topic of Object.keys(topicLabels) as ReadingTopic[]) {
      const reading = sample(spread.id, topic)
      const result = interpretReading(reading)
      assert.equal(result.cards.length, spread.positions.length)
      assert.deepEqual(interpretReading({ ...reading, cards: [...reading.cards].reverse() }), result)
      assert.ok(result.overview.length > 30)
      for (const [i, item] of result.cards.entries()) {
        const meaning = item.card.meaning[item.orientation]
        assert.equal(item.position.id, reading.cards[i].positionId)
        assert.equal(item.card.id, reading.cards[i].cardId)
        assert.equal(item.orientation, reading.cards[i].orientation)
        assert.ok(item.text.includes(meaning.summary))
        assert.equal(item.advice, meaning.advice)
        assert.ok(!item.text.includes(item.advice))
        if (topic === 'career' || topic === 'love') assert.ok(item.text.includes(meaning[topic]))
        if (topic === 'growth') {
          assert.ok(item.text.includes(item.card.reflection))
          assert.ok(!result.reflection.includes(item.card.reflection))
        }
      }
    }
  }
})

test('趋势牌会改变五牌总览，并列花色一并呈现', () => {
  const reading = sample('five')
  const ids = ['wands-2', 'wands-3', 'cups-1', 'cups-2', 'the-fool']
  reading.cards.forEach((entry, i) => { entry.cardId = ids[i] })
  const first = interpretReading(reading)
  assert.match(first.patterns.join(''), /权杖、圣杯各出现 2 张/)
  reading.cards[4].cardId = 'the-star'
  reading.cards[4].orientation = 'reversed'
  const second = interpretReading(reading)
  assert.notEqual(first.overview, second.overview)
  assert.match(second.overview, /逆位的星星/)
  assert.notEqual(first.cards[4].lens, second.cards[4].lens)
  assert.equal(first.message, second.message)
})

test('特定组合在随机与手动录入中给出一致的提示', () => {
  const reading = sample()
  const result = interpretReading(reading)
  assert.ok(result.patterns.some(pattern => pattern.includes('愚人与魔术师')))
  assert.deepEqual(result, interpretReading({ ...reading, source: 'random' }))
})

test('拒绝无效牌阵、重复牌、不完整牌位、非牌库 ID 和无效方向', () => {
  const reading = sample()
  const [first, ...rest] = reading.cards
  assert.throws(() => interpretReading({ ...reading, spreadId: 'constructor' }), /有效的牌阵/)
  assert.throws(() => interpretReading({ ...reading, cards: [] }), /牌数/)
  for (const invalid of [
    { cardId: rest[0].cardId },
    { cardId: 'missing-card' },
    { cardId: '__proto__' },
    { cardId: '' },
    { positionId: rest[0].positionId },
    { orientation: 'sideways' }
  ]) {
    const cards = [{ ...first, ...invalid }, ...rest] as Reading['cards']
    assert.throws(() => interpretReading({ ...reading, cards }))
  }
})

test('兼容无版本号的旧记录，滤除损坏记录，恢复顺序和成长主题', () => {
  const reading = { ...sample('three', 'growth'), question: '旧问题' }
  const old = { ...reading, cards: [...reading.cards].reverse() }
  const inputs = [
    null, 4, {}, { ...old, version: 2 }, { ...old, deckId: 'other' }, { ...old, createdAt: 'bad' },
    { ...old, spreadId: 'toString' }, { ...old, topic: 'unknown' }, { ...old, question: 3 },
    { ...old, source: 'unknown' }, { ...old, cards: [null, null, null] }, old
  ]
  assert.deepEqual(parseHistory('broken'), [])
  assert.deepEqual(parseHistory('{}'), [])
  assert.deepEqual(parseHistory(null), [])
  const restored = parseHistory(JSON.stringify(inputs))
  assert.equal(restored.length, 1)
  assert.equal(restored[0].question, reading.question)
  assert.equal(restored[0].topic, 'growth')
  assert.deepEqual(restored[0].cards, reading.cards)
  assert.deepEqual(interpretReading(restored[0]), interpretReading(reading))
})

test('默认不保存问题，勾选只对本次生效，保留最新 8 次', () => {
  const reading = { ...sample(), question: '只给自己看的问题' }
  let saved = prependReading([], reading, true)
  saved = prependReading(saved, reading)
  assert.equal(Object.hasOwn(saved[0], 'question'), false)
  assert.equal(saved[1].question, reading.question)
  assert.equal(reading.question, '只给自己看的问题')
  for (let i = 1; i <= 10; i++) saved = prependReading(saved, { ...reading, id: String(i) })
  assert.equal(historyLimit, 8)
  assert.equal(saved.length, historyLimit)
  assert.equal(saved[0].id, '10')
  assert.equal(saved.at(-1)?.id, '3')
  assert.ok(!JSON.stringify(saved).includes(reading.question))
  assert.equal(parseHistory(JSON.stringify([...saved, ...saved])).length, historyLimit)
})
