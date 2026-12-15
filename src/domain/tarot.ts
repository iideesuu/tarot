import { cardsById, suits, tarotCards, type Card, type CardOrientation, type ReadingTopic } from '../data/cards.ts'
import { getSpread, isReadingTopic, topicLabels, type SpreadPosition } from '../data/spreads.ts'

export type { Card, CardOrientation, ReadingTopic }
export const deckId = 'rider-waite-inspired'

export interface DrawnCard {
  card: Card
  orientation: CardOrientation
}

export interface Reading {
  id?: string
  version?: number
  deckId?: string
  spreadId: string
  question?: string
  topic: ReadingTopic
  source: 'random' | 'manual'
  cards: Array<{ positionId: string; cardId: string; orientation: CardOrientation }>
  createdAt: string
}

export interface CardInterpretation extends DrawnCard {
  position: SpreadPosition
  title: string
  text: string
  advice: string
  keywords: string[]
}

export interface ReadingInterpretation {
  overview: string
  cards: CardInterpretation[]
  reflection: string[]
  patterns: string[]
}

// 拒绝会引入取模偏差的值，确保每个可选下标的概率相等。
function randomInteger(max: number): number {
  const range = 0x100000000
  const limit = range - (range % max)
  const value = new Uint32Array(1)
  do {
    globalThis.crypto.getRandomValues(value)
  } while (value[0] >= limit)
  return value[0] % max
}

export function drawCards(deck: readonly Card[] = tarotCards, count = 3, includeReversed = true): DrawnCard[] {
  if (!Number.isInteger(count) || count < 1 || count > deck.length) throw new Error('抽牌数量超出牌组范围。')
  if (new Set(deck.map(card => card.id)).size !== deck.length) throw new Error('牌组包含重复的牌。')
  const shuffled = [...deck]
  // 只洗出需要的前 count 张牌。
  for (let i = 0; i < count; i++) {
    const j = i + randomInteger(shuffled.length - i)
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled.slice(0, count).map(card => ({
    card,
    orientation: includeReversed && randomInteger(2) ? 'reversed' : 'upright'
  }))
}

// 历史数据和新抽出的牌都以牌位 ID 配对，不依赖数组顺序。
export function orderedCards(reading: Pick<Reading, 'spreadId' | 'cards'>): Reading['cards'] {
  const { positions } = getSpread(reading.spreadId)
  const { cards } = reading
  if (!Array.isArray(cards) || cards.length !== positions.length) throw new Error('所选牌数与牌阵位置不一致。')

  const seen = new Set<string>()
  return positions.map(({ id }) => {
    const entry = cards.find(item => item?.positionId === id)
    if (!entry) throw new Error('牌阵位置不完整或不匹配。')
    const { cardId, orientation } = entry
    if (!cardId) throw new Error('请为每个牌位选入一张牌。')
    if (typeof cardId !== 'string' || !Object.hasOwn(cardsById, cardId)) throw new Error('所选牌不在牌库中。')
    if (seen.has(cardId)) throw new Error('同一牌阵中不能重复选牌，请重新选择。')
    if (orientation !== 'upright' && orientation !== 'reversed') throw new Error('请选择正位或逆位。')
    seen.add(cardId)
    return { positionId: id, cardId, orientation }
  })
}

export function interpretReading(reading: Reading, topic: ReadingTopic = reading.topic): ReadingInterpretation {
  if (!isReadingTopic(topic)) throw new Error('请选择有效的主题。')
  const spread = getSpread(reading.spreadId)
  const cards = orderedCards(reading).map(({ cardId, orientation }, index) => {
    const card = cardsById[cardId]
    const meaning = card.meaning[orientation]
    const detail = topic === 'growth' ? card.reflection : topic === 'general' ? '' : meaning[topic]
    return {
      position: spread.positions[index],
      card,
      orientation,
      title: `${card.name} · ${orientation === 'upright' ? '正位' : '逆位'}`,
      text: [meaning.summary, detail].filter(Boolean).join(' '),
      advice: meaning.advice,
      keywords: card.keywords[orientation]
    }
  })
  const reflection = topic === 'growth'
    ? ['哪张牌让你停留得最久？写下一件与它有关的小事。', '这一周，你想试着改变哪一个习惯？怎样知道它对你有帮助？']
    : [...new Set(cards.map(item => item.card.reflection))]

  return {
    cards,
    reflection,
    overview: createOverview(spread.id, cards, topic),
    patterns: findPatterns(cards)
  }
}

function createOverview(spreadId: string, cards: CardInterpretation[], topic: ReadingTopic): string {
  const focus = topic === 'general' ? '此刻最在意的事' : topicLabels[topic]
  const words = cards.map(item => `「${item.keywords[0]}」`)
  switch (spreadId) {
    case 'single':
      return `想想${focus}，再看看${cards[0].card.name}的两个关键词${words[0]}和「${cards[0].keywords[1]}」。哪个更贴近今天的经历？从那个具体的片段开始回想。`
    case 'three':
      return `回顾${focus}，过去的线索是${words[0]}，此刻浮现的是${words[1]}。两者之间，什么发生了变化？未来位置的${words[2]}提示了一种可能，接下来的选择仍能改变方向。`
    case 'five':
      return `谈到${focus}，先看${words[0]}如何影响眼下的处境，再想想${words[1]}是否让你受阻。助力位的${words[2]}提醒你看看身边有哪些支持。把行动位的${words[3]}和趋势位的${words[4]}放在一起看。今天做什么，能让你更接近期待的结果？`
    default:
      return cards.map((item, i) => `${item.position.label}的线索是${words[i]}。`).join('')
  }
}

function findPatterns(cards: CardInterpretation[]): string[] {
  const patterns: string[] = []
  const major = cards.filter(({ card }) => card.arcana === 'major').length
  const reversed = cards.filter(item => item.orientation === 'reversed').length

  if (cards.length > 1) {
    if (major * 2 >= cards.length) {
      patterns.push(`${cards.length} 张牌中有 ${major} 张大阿尔卡纳。把时间拉长一点，看看眼前的选择与你珍视的东西是否一致。`)
    } else if (!major) {
      patterns.push('这一组全是小阿尔卡纳。试着从一次谈话、一个习惯或一项具体安排入手。')
    }

    const counts = suits.map(suit => ({
      ...suit,
      count: cards.filter(({ card }) => card.suit === suit.key).length
    }))
    const maxCount = Math.max(...counts.map(suit => suit.count))
    if (maxCount >= 2) {
      const leaders = counts.filter(suit => suit.count === maxCount)
      const names = leaders.map(suit => suit.name).join('、')
      const themes = leaders.map(suit => suit.theme).join('」和「')
      patterns.push(`${names}${leaders.length > 1 ? '各' : ''}出现 ${maxCount} 张。可以多留意「${themes}」。`)
    }
  }

  if (reversed) {
    patterns.push(`有 ${reversed} 张逆位。留意哪些事进展缓慢，哪些地方用力过度，或有哪些感受还没说出口。`)
  }
  const ids = new Set(cards.map(({ card }) => card.id))
  for (const pair of combinations) {
    if (pair.ids.every(id => ids.has(id))) patterns.push(pair.text)
  }
  return patterns
}

const combinations = [
  { ids: ['the-moon', 'the-sun'], text: '月亮与太阳同时出现。试着把「我感到」和「我知道」各写成一句话，看看还有哪些猜测需要核实。' },
  { ids: ['the-fool', 'the-magician'], text: '愚人与魔术师把好奇心和动手能力放在一起。用你已有的工具，今天能先做一个怎样的小尝试？' },
  { ids: ['the-devil', 'death'], text: '恶魔与死神都与放手有关。想想是什么让你维持现状，哪些需要仍值得照顾，哪些习惯已经可以告别。' },
  { ids: ['the-tower', 'the-star'], text: '高塔与星星让你同时看到变化和修复。先照顾好变化后的生活，再给自己一点时间重建信心。' },
  { ids: ['the-hermit', 'the-high-priestess'], text: '隐者与女祭司都邀请你安静地听一听自己。独处之后，可以找一个信任的人聊聊，看看直觉与现实有哪些出入。' },
  { ids: ['the-lovers', 'cups-2'], text: '恋人与圣杯二都指向彼此的选择。回想最近一次约定，双方各自做了什么来回应对方？' },
  { ids: ['the-emperor', 'the-empress'], text: '皇帝与皇后把责任和照顾放在一起。哪些事需要先说清分工？哪些感受值得多听一会儿？' },
  { ids: ['swords-2', 'cups-7'], text: '宝剑二与圣杯七都与选择有关。先排除不符合实际条件的选项，再找出一个能帮你决定的关键信息。' },
  { ids: ['wands-10', 'swords-4'], text: '权杖十与宝剑四提醒你给休息留出时间。有哪些责任可以暂缓，或请人分担？' },
  { ids: ['pentacles-7', 'pentacles-8'], text: '星币七与星币八把耐心和练习放在一起。回看一段时间以来的成果，想想下一次练习可以调整哪一个细节。' },
  { ids: ['justice', 'swords-1'], text: '正义与宝剑王牌都强调判断的依据。说出结论前，先核对手里的信息和各方的约定。' },
  { ids: ['temperance', 'strength'], text: '节制与力量都关心怎样走得长久。试试把目标调到即使忙碌也能坚持的程度。' }
]
