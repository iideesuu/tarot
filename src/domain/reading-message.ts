import type { ReadingTopic } from '../data/cards.ts'
import { messages, type Practice } from '../data/messages.ts'
import { exercises } from '../data/messages-practices.ts'
import type { CardInterpretation } from './tarot.ts'

// 每张牌的 aim 是动词短语。在受阻的位置寻找难处，在助力的位置寻找条件，
// 同一张牌落在趋势位时只提出可以观察的变化。
const prompts: Record<ReadingTopic, Record<string, (aim: string) => string>> = {
  general: {
    guidance: aim => `今天有哪个时刻适合你${aim}？`,
    past: aim => `回头看，有哪一次你很想${aim}，却没有机会？`,
    present: aim => `就在眼前的事里，你还有多少余地${aim}？`,
    future: aim => `过些日子可以回头看看，自己是否更容易${aim}。`,
    situation: aim => `如果能${aim}，眼前的处境会有什么不同？`,
    challenge: aim => `是什么让你很难${aim}？`,
    support: aim => `想想身边有什么人或条件，能帮你${aim}。`,
    action: aim => `把今天的尝试缩小到一件事，先练习${aim}。`,
    direction: aim => `走过这一步后，看看你能否${aim}。`
  },
  love: {
    guidance: aim => `想起那段牵挂时，怎样才能既尊重彼此，又${aim}？`,
    past: aim => `回想上一次相处，当时你有机会${aim}吗？`,
    present: aim => `回想最近一次让你在意的互动，你有机会${aim}吗？`,
    future: aim => `下次相处时，留意彼此有没有多一点空间，让你${aim}。`,
    situation: aim => `在这段关系里，你有空间${aim}吗？`,
    challenge: aim => `假如你想${aim}，会担心对方怎样理解？`,
    support: aim => `想想以往舒心的相处，哪些做法能帮你${aim}？`,
    action: aim => `下一次面对相似的场面，你可以先试着${aim}。`,
    direction: aim => `先看实际的相处。几次往来之后，你是否更能${aim}？`
  },
  career: {
    guidance: aim => `选一件今天要处理的事，看看在哪一步能${aim}。`,
    past: aim => `上一次面对类似的任务，有什么经验让你学着${aim}？`,
    present: aim => `按手头的进度，你现在有条件${aim}吗？`,
    future: aim => `到了下个阶段，看看工作中的哪些变化能让你${aim}。`,
    situation: aim => `在目前的工作安排里，你有机会${aim}吗？`,
    challenge: aim => `如果想${aim}，工作上哪件事最让你为难？`,
    support: aim => `哪次经历或哪位同事能帮你${aim}？`,
    action: aim => `下一次着手处理工作时，不妨${aim}。`,
    direction: aim => `下一次检查进度时，也看看你能否${aim}。`
  },
  growth: {
    guidance: aim => `把今天当作一次练习，你会从哪里开始${aim}？`,
    past: aim => `过去哪个习惯曾经让你很难${aim}？`,
    present: aim => `此刻的你，比从前多了哪些条件去${aim}？`,
    future: aim => `等相似的情境再次出现，留意自己能否${aim}。`,
    situation: aim => `最近反复想起的事里，哪一件让你想学着${aim}？`,
    challenge: aim => `当你打算${aim}时，心里最先冒出哪一句反对的话？`,
    support: aim => `想想过去做成的一件小事，当时的哪些本领能帮你${aim}？`,
    action: aim => `把今天当作一次练习，试着${aim}。`,
    direction: aim => `如果再遇到同样的难处，你会怎样${aim}？`
  }
}

export function positionLens(position: string, topic: ReadingTopic, aim: string): string {
  return prompts[topic][position]?.(aim) ?? `在这个位置上，可以试着${aim}。`
}

interface Perspective {
  obstacle: string
  support: string
  insight: Record<ReadingTopic, string>
  sign: string
}

// 总览把相关牌位读在一起。每组短语分别用于阻碍、助力、当下与行动、趋势。
// 逆位和正位都可能成为资源，阻碍位也不直接把正位理解为坏事。
const perspectives: Record<Practice, Perspective> = {
  explore: {
    obstacle: '怕第一次就出错', support: '一次可以随时停下的小尝试',
    insight: {
      general: '先做一小部分，亲手试过的感觉可以帮你决定还要不要继续。',
      love: '如果彼此都愿意，可以从一个容易回应的小邀请开始，看看相处时的感觉。',
      career: '做一次小范围的尝试，看看自己的预期和实际工作有多少出入。',
      growth: '第一次尝试只管观察自己喜欢哪一部分，等试过再决定要投入多久。'
    },
    sign: '哪一个新办法值得再试一遍？'
  },
  pause: {
    obstacle: '一停下来就怕错过什么', support: '一段不受打扰的空白时间',
    insight: {
      general: '把必须马上决定的事挑出来，剩下的可以等你缓过来再看。',
      love: '如果还没准备好开口，可以给自己一点时间，等那阵急着要答案的心情过去。',
      career: '分清真正的截止日期和自己给的期限，你或许还有时间多问一句。',
      growth: '在熟悉的反应出现之前停一会儿，给自己一次换个做法的机会。'
    },
    sign: '留出空白以后，你的判断还跟起初一样吗？'
  },
  clarify: {
    obstacle: '迟迟等不到足够的信息', support: '一条能核实的具体线索',
    insight: {
      general: '最能改变判断的那条信息，值得先花力气去找。',
      love: '用最近几次真实的来往检验你的猜想，给还没说清的部分留个问号。',
      career: '找出能左右决定的一条信息，向真正了解这项工作的人求证。',
      growth: '想想自己习以为常的一个判断，找找有没有被忽略的例外。'
    },
    sign: '哪件原本靠猜的事能找到确切依据？'
  },
  express: {
    obstacle: '话到嘴边总是咽回去', support: '一句能说清自己需要的话',
    insight: {
      general: '想想你最希望别人听懂的是什么，试着从那一句说起。',
      love: '先说那一刻自己的感受，给对方留一些解释和回应的空间。',
      career: '把你最看重的工作条件放到谈话的前面，方便对方给出具体回应。',
      growth: '允许自己说出真正想要的东西，哪怕一时还讲不清原因。'
    },
    sign: '你能否把重要的话说完整，事后也少一点反复揣测？'
  },
  choose: {
    obstacle: '对每个选项都有些舍不得', support: '一条自己真正在意的标准',
    insight: {
      general: '想想做完决定后的一天会怎样度过，哪些得失你愿意接受？',
      love: '想想一个寻常的周末你希望怎样相处，这份期待可以帮你衡量眼下的选择。',
      career: '把薪酬、学习机会和个人时间排个先后，再看哪种安排值得接受。',
      growth: '如果暂时放下别人对你的期待，哪一条路还会让你想多走几步？'
    },
    sign: '实际过起来，哪种安排让你更愿意继续？'
  },
  protect: {
    obstacle: '总觉得拒绝会让人失望', support: '一个清楚的时间或责任范围',
    insight: {
      general: '知道自己可以做到哪里，答应的那一部分才更容易兑现。',
      love: '彼此能否安心地说「今天不方便」，也是衡量一段关系的线索。',
      career: '先确认自己的职责到哪里为止，再谈需要哪些支持和多少时间。',
      growth: '每答应一件新事，就少一段能留给自己的时间。你想怎样分配它？'
    },
    sign: '说好的界线能在实际安排里得到尊重吗？'
  },
  care: {
    obstacle: '习惯把自己的需要放到最后', support: '一段能好好休息的时间',
    insight: {
      general: '先把今天过得舒服一点，等力气回来再估量能走多远。',
      love: '想念一个人的时候，你也可以先安排好自己的晚饭和睡眠。',
      career: '把休息和通勤也算进一周的安排，看看这种强度能维持多久。',
      growth: '先顾好身体发出的一个小信号，再决定今天要对自己提多少要求。'
    },
    sign: '你能在一天结束时给自己留多少心力？'
  },
  repair: {
    obstacle: '总在懊悔里打转', support: '一次从小处改正的机会',
    insight: {
      general: '先从你能负责的那一小段开始，看看能否让事情比上次好一点。',
      love: '如果彼此都愿意，可以先谈一件上次没处理好的小事，看看这次谁愿意做出什么改变。',
      career: '回到最早出现分歧的那个环节，把下一次需要确认的条件讲清楚。',
      growth: '找出那次经历中自己能负责的一小部分，给它一次重来的机会。'
    },
    sign: '再遇到原本卡住的地方，你准备怎么做？'
  },
  connect: {
    obstacle: '想求助又担心打扰别人', support: '一位愿意听你说完的朋友',
    insight: {
      general: '给彼此一点回应的时间，看看哪件事可以一起做。',
      love: '留意你发出邀请后对方怎样回应，双方的意愿都值得被听见。',
      career: '找一位做过类似工作的人，问问当初最容易低估的难处。',
      growth: '把想得到的帮助说得更具体，你也能更清楚地知道可以向谁开口。'
    },
    sign: '你在什么时刻感到有人和自己站在一起？'
  },
  steady: {
    obstacle: '一开始就把日程排得太满', support: '一个可以重复的小习惯',
    insight: {
      general: '把分量减到忙起来也能做到的程度，过几天再看看是否合适。',
      love: '一次热烈的回应很动人。日子忙起来时，彼此还愿意怎样为对方留出时间？',
      career: '看一看最忙的那一周，你还愿意用怎样的节奏继续这份工作？',
      growth: '试着给忙碌的日子也留一个做得到的版本，过几天再调分量。'
    },
    sign: '忙碌的日子里也能保持这个节奏吗？'
  },
  release: {
    obstacle: '舍不得已经花下去的心力', support: '一次有准备的收尾',
    insight: {
      general: '能做到的部分已经尽过力，就允许它暂时停在这里。',
      love: '有些未说完的话可以先留在纸上。是否再联系，取决于双方的意愿。',
      career: '再评估一次继续投入的代价。已经花掉的时间，不必决定下一步的去留。',
      growth: '有些习惯曾经保护过你，如今也可以试着慢慢放手。'
    },
    sign: '原来被占住的时间可以用来做什么？'
  },
  enjoy: {
    obstacle: '刚完成一件事就忙着奔向下一件', support: '一段曾给你力量的好记忆',
    insight: {
      general: '让自己在已经做成的事情上多停留片刻，看看究竟是哪一点让你满足。',
      love: '想起一次让你安心的互动，看看其中哪一点最值得珍惜。',
      career: '回看最近一次有成就感的时刻，找出你想在下一份任务里保留的部分。',
      growth: '停下来认一认最近做得更顺手的一件事，给这点进步留个位置。'
    },
    sign: '有哪个小瞬间让你想再过一次这样的日子？'
  }
}

const situations: Record<ReadingTopic, string> = {
  general: '最近最牵挂的那件事',
  love: '最近一次让你挂心的相处',
  career: '手头最费心的那项工作',
  growth: '最近一次你希望自己做得不同的时刻'
}

function voiceOf(entry: CardInterpretation) {
  return messages[entry.card.id][entry.orientation]
}

function cardName(entry: CardInterpretation): string {
  return entry.orientation === 'reversed' ? `逆位的${entry.card.name}` : entry.card.name
}

export function readMessage(cards: CardInterpretation[], topic: ReadingTopic, scene = situations[topic]) {
  // 单牌读当下指引，时间牌阵读现在，五牌阵读最能动手改变的行动位。
  const focusIndex = Math.max(0, cards.findIndex(item => ['guidance', 'present', 'action'].includes(item.position.id)))
  const focus = voiceOf(cards[focusIndex])
  const { action, review } = exercises[focus.practice][topic]
  const first = voiceOf(cards[0])
  const insight = perspectives[focus.practice].insight[topic]
  let overview: string

  if (cards.length === 1) {
    overview = `回到${scene}。${cardName(cards[0])}像是在问你，「${first.thought}」这句话和你的感受有几分相似？${insight}`
  } else {
    const last = cards[cards.length - 1]
    const outcome = perspectives[voiceOf(last).practice]
    const direction = `${cardName(last)}提醒你留意接下来的变化。${outcome.sign}`
    if (cards[focusIndex].position.id === 'action') {
      const challenge = perspectives[voiceOf(cards[1]).practice]
      const help = perspectives[voiceOf(cards[2]).practice]
      const link = challenge === help
        ? `阻碍和助力也许是一件事的两面。如果你${challenge.obstacle}，不妨从${help.support}开始。`
        : `把${cardName(cards[1])}和${cardName(cards[2])}放在一起看，如果你${challenge.obstacle}，${help.support}或许能帮上忙。`
      overview = `说到${scene}，处境位的${cardName(cards[0])}让你想到「${first.thought}」吗？${link}${cardName(cards[focusIndex])}把注意力带回你能做的事。${insight}${direction}`
    } else {
      const link = first.practice === focus.practice
        ? `${cardName(cards[0])}和${cardName(cards[focusIndex])}有相似的提醒。从「${first.thought}」到「${focus.thought}」，你注意到哪些变化？`
        : `过去的${cardName(cards[0])}像在说「${first.thought}」。到了当下，${cardName(cards[focusIndex])}轻声回应「${focus.thought}」。`
      overview = `想一想${scene}。${link}${insight}${direction}`
    }
  }

  return { focusIndex, message: focus.message, action, reflection: [review], overview }
}
