import assert from 'node:assert/strict'
import test from 'node:test'
import { type ReadingTopic, tarotCards } from '../src/data/cards.ts'
import { spreadDefinitions, topicLabels } from '../src/data/spreads.ts'
import { buildPrompt, matchQuestion, presetQuestion, questions, rephrase } from '../src/domain/questions.ts'
import { interpretReading, type Reading } from '../src/domain/tarot.ts'

test('链接只能选择当前主题预设或内置牌的反思题', () => {
  for (const topic of Object.keys(topicLabels) as ReadingTopic[]) {
    const ideas = questions[topic]
    assert.equal(new Set(ideas.map(item => item.id)).size, 3)
    for (const { id, text } of ideas) {
      assert.equal(presetQuestion(topic, new URLSearchParams({ prompt: id })), text)
      assert.equal(matchQuestion(topic, ' ' + text)?.id, id)
      assert.equal(rephrase(topic, text), undefined)
    }
  }
  for (const invalid of ['prompt=change', 'prompt=private', 'reflect=constructor', 'reflect=__proto__', 'question=private']) {
    assert.equal(presetQuestion('love', new URLSearchParams(invalid)), '')
  }
  assert.equal(presetQuestion('growth', new URLSearchParams('reflect=the-fool')), '我愿意为哪一个新的开始迈出第一步？')
})

test('只对常见封闭式提问给出可选改写，综合主题优先匹配具体情境', () => {
  assert.equal(rephrase('career', '我该辞职吗？'), questions.career[0].text)
  assert.equal(rephrase('general', '他还会回来吗？'), questions.love[1].text)
  assert.equal(rephrase('love', '他想对我说什么？'), questions.love[2].text)
  assert.equal(rephrase('love', '我最需要的是什么？'), undefined)
  assert.equal(rephrase('career', '明天的面试我应该如何准备？'), undefined)
  assert.equal(matchQuestion('general', '我什么时候会收到 OFFER？')?.id, 'interview')
  assert.equal(matchQuestion('general', '今天怎样走出拖延？')?.id, 'habit')
  assert.equal(matchQuestion('career', '今天要不要换工作？')?.id, 'change')
  assert.equal(matchQuestion('general', '我想重新开始学琴'), undefined)
  assert.equal(matchQuestion('love', '这两本书和我有什么关系？'), undefined)
  assert.equal(matchQuestion('growth'), undefined)
})

test('深度提示词使用已排序的真实牌位，默认省略私人问题和匹配场景', () => {
  for (const spread of spreadDefinitions) {
    const question = '我该辞职吗？'
    const reading: Reading = {
      spreadId: spread.id, source: 'manual', createdAt: new Date().toISOString(), topic: 'career', question,
      cards: spread.positions.map<Reading['cards'][number]>((position, i) => ({
        positionId: position.id, cardId: tarotCards[i].id, orientation: i % 2 ? 'upright' : 'reversed'
      })).reverse()
    }
    const result = interpretReading(reading)
    const prompt = buildPrompt(reading, result)
    assert.ok(prompt.includes(spread.name))
    assert.ok(!prompt.includes(question))
    assert.ok(!prompt.includes(questions.career[0].scene))
    assert.ok(buildPrompt(reading, result, true).includes(question))
    assert.equal(buildPrompt({ ...reading, question: undefined }, result, true), prompt)
    assert.ok(prompt.includes('不要杜撰'))
    result.cards.forEach((item, i) => {
      assert.ok(prompt.includes((i + 1) + '. ' + spread.positions[i].label + '｜' + item.title))
      assert.ok(prompt.includes(item.keywords.join('、')))
    })
  }
})
