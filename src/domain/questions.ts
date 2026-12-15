import { cardsById, type ReadingTopic } from '../data/cards.ts'
import { getSpread, topicLabels } from '../data/spreads.ts'
import type { Reading, ReadingInterpretation } from './tarot.ts'

interface Question {
  id: string
  label: string
  text: string
  scene: string
  keywords: RegExp
  followUp: string
}

export const questions: Record<ReadingTopic, Question[]> = {
  general: [
    {
      id: 'today', label: '今日提醒', text: '今天，哪件小事值得我多留心？',
      scene: '今天容易被你忽略的小事', keywords: /今天|今日|这一天/,
      followUp: '回到今天的日程里，哪一刻你愿意多停留五分钟？'
    },
    {
      id: 'choose', label: '左右为难', text: '面对两个选择，我最想保留什么？',
      scene: '让你左右为难的选择', keywords: /两个选择|选哪|两难|取舍|二选一/,
      followUp: '分别想象做出两种选择后的一个普通早晨。哪一种生活更接近你想要的？'
    },
    {
      id: 'wait', label: '等待结果', text: '等待结果的这段时间，我能为自己做什么？',
      scene: '这段等待消息的日子', keywords: /等待|等消息|什么时候|何时|多久|几时/,
      followUp: '如果明天仍然没有消息，有哪件喜欢的事可以照常去做？'
    }
  ],
  love: [
    {
      id: 'speak', label: '坦诚沟通', text: '这段关系里，我最想说却没说出口的是什么？',
      scene: '你想说却一直没说出口的那句话', keywords: /沟通|表达感情|说出口|吵架|争吵|冷战|和他谈|和她谈|表白|告白/,
      followUp: '从「那天我感到……我希望下次我们可以……」开始，试着把话说完。'
    },
    {
      id: 'return', label: '关系修复', text: '如果重新靠近，我希望我们各自做出哪些改变？',
      scene: '你对重新靠近的期待', keywords: /复合|挽回|和好|断联|重新靠近|分手后|破镜重圆|复联|(?:他|她|对方|前任).{0,8}(?:回来|回头|找我|联系我|重新开始|复联)/,
      followUp: '回想当初拉开距离的原因。你需要看到怎样持续的改变，才愿意重新考虑彼此的关系？'
    },
    {
      id: 'response', label: '确认心意', text: '哪些真实的回应，让我感到彼此在靠近？',
      scene: '最近让你反复揣摩的一次互动', keywords: /喜欢我|爱我|在乎我|想我|心意|暧昧|怎么看我|(?:他|她|对方|前任).{0,9}(?:怎么想|想法|对我说|想说|想什么|心里|想的)/,
      followUp: '把对方实际说过的话和你希望听到的话分开。还有什么需要彼此亲口确认？'
    }
  ],
  career: [
    {
      id: 'change', label: '去留选择', text: '换工作之前，我还需要确认哪些条件？',
      scene: '换工作前最犹豫的那个条件', keywords: /离职|辞职|转行|跳槽|换工作|换岗|转岗|裸辞|转职/,
      followUp: '写下一个想离开的原因，再写下一样不愿失去的东西。新机会能同时照顾到这两点吗？'
    },
    {
      id: 'interview', label: '准备面试', text: '下一次面试，我可以怎样讲清自己的优势？',
      scene: '面试时最想展现的那项能力', keywords: /求职|面试|简历|offer|录用|应聘|找工作/i,
      followUp: '想起一件做成的小事。用三句话讲清当时的难处、你做的改变和最后的结果。'
    },
    {
      id: 'project', label: '项目卡住', text: '要让项目往前走，我可以先解决哪个难点？',
      scene: '工作中迟迟没有进展的那一环', keywords: /项目|工作瓶颈|工作.{0,6}(?:卡住|停滞|进度|推进|进展)/,
      followUp: '下一步究竟缺少时间、信息，还是某个人的确认？试着给这个缺口找一个具体的帮手。'
    }
  ],
  growth: [
    {
      id: 'rest', label: '恢复精力', text: '最近让我疲惫的事里，有什么可以先放下？',
      scene: '最近最耗费心力的那件事', keywords: /疲|倦|休息|很累|好累|心累|耗尽|消耗|内耗|焦虑|压力/,
      followUp: '哪一件事可以少做一点？试着把省下的时间还给自己一次，留意身体的感受。'
    },
    {
      id: 'boundary', label: '练习拒绝', text: '面对不想答应的请求，我可以怎样拒绝？',
      scene: '那次很想拒绝的请求', keywords: /拒绝别人|怎么拒绝|怎样拒绝|讨好|边界|不想答应|学会说不|界限/,
      followUp: '如果不用立刻答复，你愿意承担哪一部分？先把能做到的范围写成一句话。'
    },
    {
      id: 'habit', label: '改变习惯', text: '我能怎样让一个新习惯更容易坚持？',
      scene: '你想慢慢改变的那个习惯', keywords: /坚持下去|自律|习惯|拖延|三分钟热度/,
      followUp: '精力最少的那天，你还愿意做多久？把这个时长当作明天的起点。'
    }
  ]
}

// 综合主题也识别较明确的跨主题提问，避免「今天」「什么时候」遮住具体的事。
const all = [...questions.career, ...questions.love, ...questions.growth, ...questions.general]

// 链接只接受站内预设和有效牌名，不把自由输入写入 URL。
export function presetQuestion(topic: ReadingTopic, params: URLSearchParams): string {
  const preset = questions[topic].find(item => item.id === params.get('prompt'))
  return preset?.text ?? cardsById[params.get('reflect') ?? '']?.reflection.replaceAll('你', '我') ?? ''
}

export function matchQuestion(topic: ReadingTopic, input = ''): Question | undefined {
  const text = input.trim()
  if (!text) return
  const candidates = topic === 'general' ? all : [...questions[topic], ...questions.general]
  return candidates.find(item => item.text === text)
    ?? candidates.find(item => item.id !== 'today' && item.keywords.test(text))
    ?? candidates.find(item => item.keywords.test(text))
}

export function rephrase(topic: ReadingTopic, input: string): string | undefined {
  const text = input.trim()
  if (!text || all.some(item => item.text === text)) return
  if (/怎么做|怎样|如何|哪些|哪件|哪一/.test(text)) return
  if (!/会不会|能不能|要不要|是不是|是否|该不该|什么时候|何时|多久|几时|想对我说|(?:他|她|对方).{0,6}怎么想|[吗嘛][?？。！!]*$/.test(text)) return
  return matchQuestion(topic, text)?.text ?? '在做决定之前，我还需要弄清哪件事？'
}

const topicInstructions: Record<ReadingTopic, string> = {
  general: '如果我没有提供背景，请用一个容易代入的日常例子解释，避免给我贴标签。',
  love: '区分我的感受、对方可观察的言行和仍需当面确认的部分。给一句尊重双方边界的沟通示例。',
  career: '将可能的收益、代价和待核实的条件分开，给出一个低成本的验证办法，保留我的决定权。',
  growth: '找出一个可能重复的情境和习惯反应，给一种下次可以试的替代做法，避免心理诊断。'
}

const approaches: Record<string, string> = {
  single: '围绕这张牌选一个具体的日常场景，解释它如何回应我的问题。',
  three: '串联过去留下的影响、眼下的选择和延续现有做法时可能出现的变化。指出什么行动可能改变趋势。',
  five: '先概括处境，再把阻碍和可用的助力配对，说明行动位如何借力，最后给出判断趋势的可观察信号。'
}

// 文本只供用户在页面中审阅和复制。默认不带原问题。
export function buildPrompt(reading: Reading, result: ReadingInterpretation, includeQuestion = false): string {
  const spread = getSpread(reading.spreadId)
  return [
    '请用温和、坦诚的第二人称中文，陪我读一组已经抽好的塔罗牌。保留牌序和正逆位，不另抽牌。',
    '主题｜' + topicLabels[reading.topic] + '　牌阵｜' + spread.name,
    includeQuestion && reading.question ? '我想问｜' + reading.question : '我想问｜[在这里补充问题或背景，也可留空]',
    ...result.cards.map(({ position, title, keywords }, i) =>
      (i + 1) + '. ' + position.label + '｜' + title + '｜' + keywords.join('、')),
    '',
    '先用一句有画面感的话点明最值得留意的事，交代它和「' + result.cards[result.focusIndex].title + '」的关系。',
    approaches[spread.id],
    topicInstructions[reading.topic],
    '把牌义放到对应的牌位里，说明判断依据。逆位可以考虑受阻、过度或向内的体验。遇到矛盾，请保留两种可能，并说明如何核实。',
    '区分已知事实和推测。不要杜撰我的经历、断言他人心意或预言日期和结果。信息不足时，可以先问我一个具体问题。',
    '最后给出今天就能试的一步，以及尝试后值得回看的一个问题。'
  ].join('\n')
}
