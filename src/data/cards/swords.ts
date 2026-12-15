import type { Card } from '../cards.ts'

export const swords: Card[] = [
  {
    id: "swords-1",
    name: "宝剑王牌",
    nameEn: "Ace of Swords",
    number: 1,
    numberLabel: "A",
    symbol: "†",
    rank: "ace",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["真相", "突破", "清晰", "决断"],
      reversed: ["混乱", "误判", "沟通受阻", "伤人言语"]
    },
    meaning: {
      upright: {
        summary: "关键事实或洞见让局面变得清楚。用诚实而准确的语言切开混乱。",
        love: "坦诚对话、明确关系与厘清误会。",
        career: "研究突破、明确策略、合同与决策。",
        advice: "列出已知事实与尚待核实的部分，再作决定。"
      },
      reversed: {
        summary: "信息不全或判断太快，清晰需要更多核对而非更大音量。",
        love: "言语伤害、误解或把对错放在感受之前。",
        career: "方案漏洞、事实错误或沟通失效。",
        advice: "请对方复述一次你们的共识，查清是否有遗漏的信息。"
      }
    },
    symbolism: "云中之手持剑戴冠，象征思想突破与清晰判断。",
    reflection: "你最需要说清楚的事实是什么？"
  },
  {
    id: "swords-2",
    name: "宝剑二",
    nameEn: "Two of Swords",
    number: 2,
    numberLabel: "2",
    symbol: "†",
    rank: "two",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["僵局", "权衡", "保护", "暂停"],
      reversed: ["信息过载", "逃避", "被迫选择", "立场松动"]
    },
    meaning: {
      upright: {
        summary: "两个选项都让你犹豫，先承认自己缺少什么信息。暂停可以帮助你听见真正的立场。",
        love: "双方都在保护自己，沟通停在表面。",
        career: "需要权衡利弊，暂缓不可逆决定。",
        advice: "摘下象征性的眼罩，问出你一直不愿问的问题。"
      },
      reversed: {
        summary: "继续回避让压力增加，或过多意见使你难以听见自己。",
        love: "沉默被打破，或积累的分歧要求作决定。",
        career: "被迫选边、过度分析或忽视重要事实。",
        advice: "暂停继续征求意见，独自写下你最不愿承担的那种后果。"
      }
    },
    symbolism: "蒙眼人物交叉双剑，象征防御、僵局与被隔开的感受。",
    reflection: "你不做选择，是因为缺少事实还是害怕结果？"
  },
  {
    id: "swords-3",
    name: "宝剑三",
    nameEn: "Three of Swords",
    number: 3,
    numberLabel: "3",
    symbol: "†",
    rank: "three",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["心痛", "真相", "分离", "哀伤"],
      reversed: ["疗愈", "释放", "旧伤", "压抑悲伤"]
    },
    meaning: {
      upright: {
        summary: "真相可能令人受伤，但把痛苦承认出来能让修复开始。请给自己适当的时间。",
        love: "失望、分手或伤人的沟通需要被认真处理。",
        career: "批评、挫折或合作破裂带来清醒。",
        advice: "将伤痛说给可信的人听，暂缓带着强烈情绪作决定。"
      },
      reversed: {
        summary: "你正在慢慢释放伤痛，也可能因压抑而让旧伤反复。",
        love: "走向和解、接受结束或旧痛尚未消化。",
        career: "逐渐修复信心，避免让一次失败定义全部。",
        advice: "留意一件会勾起旧伤的事，提前给自己安排可以离开的空间。"
      }
    },
    symbolism: "三剑穿心与雨云象征理性真相带来的情绪痛苦。",
    reflection: "你需要承认哪一份悲伤，才能开始修复？"
  },
  {
    id: "swords-4",
    name: "宝剑四",
    nameEn: "Four of Swords",
    number: 4,
    numberLabel: "4",
    symbol: "†",
    rank: "four",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["休息", "恢复", "静心", "暂退"],
      reversed: ["过劳", "焦躁", "恢复行动", "无法放松"]
    },
    meaning: {
      upright: {
        summary: "停止消耗，给思想和身体真正的休息。暂退是恢复判断力的过程。",
        love: "关系需要空间，平静后再沟通。",
        career: "暂停项目、休假与安静复盘有助恢复。",
        advice: "安排一段没有任务和解释义务的休息时间。"
      },
      reversed: {
        summary: "你可能在恢复行动，也可能长期无法休息、继续逼迫自己。",
        love: "冷处理持续过久，或双方都难以放松。",
        career: "过劳影响判断，重启前需要确认精力。",
        advice: "恢复工作时先试半天的节奏，观察自己是否还需要休息。"
      }
    },
    symbolism: "静卧人物与悬剑象征停战、冥想和恢复。",
    reflection: "你允许自己在没有完成全部任务时休息吗？"
  },
  {
    id: "swords-5",
    name: "宝剑五",
    nameEn: "Five of Swords",
    number: 5,
    numberLabel: "5",
    symbol: "†",
    rank: "five",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["冲突", "代价", "输赢", "孤立"],
      reversed: ["和解", "悔意", "余怨", "停止争斗"]
    },
    meaning: {
      upright: {
        summary: "赢得争论也可能失去信任。请看清这场竞争真正让谁获益、又付出了什么。",
        love: "争胜、伤人话语或不平等权力破坏亲密。",
        career: "办公室政治、利益冲突与代价很高的竞争。",
        advice: "放下不值得的胜负，修复你真正想保留的关系。"
      },
      reversed: {
        summary: "冲突可以结束，但残余伤害还需处理；道歉需要伴随改变。",
        love: "愿意和解，或仍在反复清算旧账。",
        career: "争端缓和、重建合作或被未处理余怨拖住。",
        advice: "为冲突中自己造成的具体影响道歉，并约定下次怎样处理。"
      }
    },
    symbolism: "持剑者看着离去的人，象征胜利背后的孤立与伦理代价。",
    reflection: "如果你赢了这场争论，会失去什么？"
  },
  {
    id: "swords-6",
    name: "宝剑六",
    nameEn: "Six of Swords",
    number: 6,
    numberLabel: "6",
    symbol: "†",
    rank: "six",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["过渡", "离开", "疗愈", "理性前行"],
      reversed: ["无法脱离", "行程受阻", "旧包袱", "抗拒改变"]
    },
    meaning: {
      upright: {
        summary: "带着经验离开混乱，过渡不一定轻松，但方向正在变得平稳。",
        love: "从冲突走向平静，也可能选择有意识地分开。",
        career: "转岗、迁移、调整策略与恢复秩序。",
        advice: "确认下一站和可用支援，允许自己带着不完整出发。"
      },
      reversed: {
        summary: "过去的问题跟着你，或现实条件让离开暂时受阻。",
        love: "旧问题未解、反复返回或距离安排受阻。",
        career: "流程延误、迁移成本或旧系统拖住改变。",
        advice: "列出暂时无法离开的原因，先为其中一个现实障碍寻找支援。"
      }
    },
    symbolism: "小船载人驶向平静水域，象征携带经历走入新的阶段。",
    reflection: "为了走向平静，你需要带走什么、留下什么？"
  },
  {
    id: "swords-7",
    name: "宝剑七",
    nameEn: "Seven of Swords",
    number: 7,
    numberLabel: "7",
    symbol: "†",
    rank: "seven",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["策略", "隐私", "独立", "避开冲突"],
      reversed: ["真相暴露", "自我欺骗", "招认", "不诚实"]
    },
    meaning: {
      upright: {
        summary: "迂回方法可能比正面冲突有效，但要诚实检查手段与后果。保留隐私不等于欺瞒。",
        love: "保持距离、难以坦诚或有人隐瞒意图。",
        career: "独立工作、策略调整与信息保护。",
        advice: "把不能公开的原因说给自己听，检查它是否站得住脚。"
      },
      reversed: {
        summary: "隐瞒开始失效，或你需要承认一直在回避的事实。",
        love: "秘密浮现，适合修复透明度或重新设定边界。",
        career: "漏洞、失信、偷工减料或需要说明责任。",
        advice: "找一个安全的场合，把一直没有讲清楚的事实说明白。"
      }
    },
    symbolism: "人物带走五剑并回头，象征策略、逃避与不完整的得失。",
    reflection: "你在保护边界，还是在逃避诚实？"
  },
  {
    id: "swords-8",
    name: "宝剑八",
    nameEn: "Eight of Swords",
    number: 8,
    numberLabel: "8",
    symbol: "†",
    rank: "eight",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["受困", "限制", "恐惧", "无力感"],
      reversed: ["解套", "自主", "看清限制", "自我困住"]
    },
    meaning: {
      upright: {
        summary: "局面似乎没有选择，但部分限制来自恐惧与惯性。先寻找一个你能够控制的行动。",
        love: "害怕失去、无法表达或关系中感到受限。",
        career: "规则、焦虑或能力怀疑使行动受阻。",
        advice: "把真实限制和假设分开，迈出一个安全的小步。"
      },
      reversed: {
        summary: "你开始看见出路，也要避免因自责而再次困住自己。",
        love: "逐渐建立边界，或发现限制并非全来自对方。",
        career: "恢复主动权、寻求支持并拆解问题。",
        advice: "把一句“我做不到”改写成“我还需要什么条件”，试着补上一项。"
      }
    },
    symbolism: "被蒙眼束缚的人站在剑阵中，象征主观恐惧与尚未看见的出口。",
    reflection: "哪一个“我不能”其实还没有被验证？"
  },
  {
    id: "swords-9",
    name: "宝剑九",
    nameEn: "Nine of Swords",
    number: 9,
    numberLabel: "9",
    symbol: "†",
    rank: "nine",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["焦虑", "内疚", "失眠", "反复担忧"],
      reversed: ["寻求帮助", "恢复", "绝望", "隐藏压力"]
    },
    meaning: {
      upright: {
        summary: "担忧在脑中放大，独自反复思考未必能带来答案。把恐惧转成可以核实与处理的部分。",
        love: "猜疑、内疚或害怕失去影响信任。",
        career: "工作压力、过度自责与对失败的预想。",
        advice: "告诉可信的人你正在担心什么，给睡眠与身体留出空间。"
      },
      reversed: {
        summary: "压力开始被看见并缓解，也可能仍因不愿求助而越积越深。",
        love: "愿意坦诚求助，或把焦虑藏起来独自承受。",
        career: "恢复需要支持，宜减轻负荷并核实事实。",
        advice: "把反复出现的担忧写在纸上，明天找可信的人一起梳理。"
      }
    },
    symbolism: "床上掩面的人与九剑象征夜间被放大的忧惧和心理负荷。",
    reflection: "担忧里有哪些是事实，哪些只是最坏的预演？"
  },
  {
    id: "swords-10",
    name: "宝剑十",
    nameEn: "Ten of Swords",
    number: 10,
    numberLabel: "10",
    symbol: "†",
    rank: "ten",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["结束", "触底", "接受", "旧局终止"],
      reversed: ["复原", "抗拒结束", "延长痛苦", "重启"]
    },
    meaning: {
      upright: {
        summary: "一个困难周期已走到尽头。接受结束可以让你停止重复伤害，并看见新的起点。",
        love: "关系走到临界点，旧模式无法继续维持。",
        career: "项目失败、合作终止或旧策略完全失效。",
        advice: "先结束造成伤害的循环，再处理下一步。"
      },
      reversed: {
        summary: "恢复开始出现，但不愿承认结束可能让痛苦延长。",
        love: "渐渐走出伤害，或继续拖着已结束的关系。",
        career: "重建、寻找新方案，避免不断复活旧问题。",
        advice: "选一个正在恢复的日常习惯，从最轻松的部分慢慢开始。"
      }
    },
    symbolism: "十剑与远方曙光象征彻底终止之后仍存在的新一天。",
    reflection: "什么已经结束，却仍在占用你的生活？"
  },
  {
    id: "swords-11",
    name: "宝剑侍者",
    nameEn: "Page of Swords",
    number: 11,
    numberLabel: "P",
    symbol: "†",
    rank: "page",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["好奇", "观察", "学习", "消息"],
      reversed: ["流言", "草率表达", "过度警觉", "缺少实践"]
    },
    meaning: {
      upright: {
        summary: "保持好奇并核实信息，新的知识会帮助你作出清楚判断。表达可以直接，也应考虑影响。",
        love: "试探沟通、了解彼此与保持思想交流。",
        career: "研究、写作、学习与调查带来新线索。",
        advice: "先提一个好问题，再核实一条重要信息。"
      },
      reversed: {
        summary: "消息未经证实、言语太快或观察变成过度猜疑。",
        love: "查探、争辩或用语言防御情感。",
        career: "流言、资料错误或只有理论没有验证。",
        advice: "在转述消息前找到原始出处，无法确认的部分暂时保留。"
      }
    },
    symbolism: "迎风持剑的侍者象征敏锐观察、求知与未经磨炼的言语。",
    reflection: "你需要进一步了解什么，才能停止猜测？"
  },
  {
    id: "swords-12",
    name: "宝剑骑士",
    nameEn: "Knight of Swords",
    number: 12,
    numberLabel: "N",
    symbol: "†",
    rank: "knight",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["果断", "速度", "理念", "直进"],
      reversed: ["鲁莽", "好斗", "偏执", "思考不足"]
    },
    meaning: {
      upright: {
        summary: "清楚的目标让行动迅速推进。勇于表达观点，同时确认事实与现实承受能力。",
        love: "直接表达、快速推进，但需倾听对方节奏。",
        career: "紧急执行、挑战旧规则与快速解决问题。",
        advice: "在冲刺前停一分钟，确认事实、方向和影响。"
      },
      reversed: {
        summary: "过度自信或争强好胜让判断失去弹性，速度可能制造新问题。",
        love: "争吵、压迫感或急于得到结论。",
        career: "决策仓促、沟通激烈或忽视风险。",
        advice: "把急着发出的回复留到稍后重读，删去一句没有依据的判断。"
      }
    },
    symbolism: "骑士迎风疾驰，象征被思想驱动的速度与单一目标。",
    reflection: "你的坚定是否仍容得下新的事实？"
  },
  {
    id: "swords-13",
    name: "宝剑王后",
    nameEn: "Queen of Swords",
    number: 13,
    numberLabel: "Q",
    symbol: "†",
    rank: "queen",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["清醒", "独立", "界限", "诚实"],
      reversed: ["苛刻", "孤立", "怨怼", "冷漠"]
    },
    meaning: {
      upright: {
        summary: "经验让你看得清楚。以诚实和明确边界保护自己，也让事实留有温度。",
        love: "成熟沟通、尊重空间与直接表达需要。",
        career: "分析、审校、顾问与清楚决策。",
        advice: "说清事实和边界，也说出你希望保留的关系。"
      },
      reversed: {
        summary: "过去的伤可能让判断过于苛刻，独立不必等于拒绝接近。",
        love: "冷言冷语、挑剔或旧伤阻碍信任。",
        career: "批评过度、低估情绪影响或团队疏远。",
        advice: "把批评换成具体的观察，给对方一次解释的机会。"
      }
    },
    symbolism: "直立宝剑与伸出的手象征清晰判断和仍然开放的交流。",
    reflection: "你能否用诚实表达界限，也允许自己被理解？"
  },
  {
    id: "swords-14",
    name: "宝剑国王",
    nameEn: "King of Swords",
    number: 14,
    numberLabel: "K",
    symbol: "†",
    rank: "king",
    suit: "swords",
    arcana: "minor",
    suitName: "宝剑",
    element: "风",
    keywords: {
      upright: ["理性", "规则", "专业", "判断"],
      reversed: ["专断", "操纵", "冷酷", "滥权"]
    },
    meaning: {
      upright: {
        summary: "用证据、规则与专业作出决定。成熟判断需要公平，也需要看见人的实际处境。",
        love: "清楚承诺与理性沟通，重视对等尊重。",
        career: "法律、管理、规划与专业评估适合登场。",
        advice: "在作决定前，听取与自己立场不同的事实。"
      },
      reversed: {
        summary: "理性被用来压制他人，或你过度依赖规则而忽略现实。",
        love: "情感疏离、控制或把观点当作唯一真相。",
        career: "滥用权力、僵化流程或片面的专业意见。",
        advice: "找一个受这条规则影响的人，询问执行时遇到的实际困难。"
      }
    },
    symbolism: "正面持剑的国王象征专业权威、思想秩序与公平责任。",
    reflection: "你的判断如何同时照顾事实、公平与人？"
  }
]
