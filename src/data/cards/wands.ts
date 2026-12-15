import type { Card } from '../cards.ts'

export const wands: Card[] = [
  {
    id: "wands-1",
    name: "权杖王牌",
    nameEn: "Ace of Wands",
    number: 1,
    numberLabel: "A",
    symbol: "♧",
    rank: "ace",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["灵感", "生命力", "开创", "热情"],
      reversed: ["熄火", "拖延", "缺乏动力", "时机未到"]
    },
    meaning: {
      upright: {
        summary: "新的创意与生命力已经出现。热情值得被认真对待，用一个具体行动让火花落地。",
        love: "新鲜吸引、主动表达与重新点燃激情。",
        career: "启动项目、尝试创业与发表新创意。",
        advice: "在热情仍鲜活时，完成一个最小可行的尝试。"
      },
      reversed: {
        summary: "热情暂时受阻；可能是资源不足，也可能是你在追逐并不属于自己的目标。",
        love: "心动难以持续、步调不一或只有热度没有投入。",
        career: "项目开头不顺、目标不清或行动缺少资源。",
        advice: "给这个念头一天冷静期，之后再问自己愿意为它投入多少时间。"
      }
    },
    symbolism: "云中伸出的手握着发芽的权杖，象征尚未成形却充满生命力的机会。",
    reflection: "哪件事让你一想到就想立刻行动？"
  },
  {
    id: "wands-2",
    name: "权杖二",
    nameEn: "Two of Wands",
    number: 2,
    numberLabel: "2",
    symbol: "♧",
    rank: "two",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["规划", "视野", "选择", "未来"],
      reversed: ["害怕未知", "计划不足", "狭隘", "犹豫"]
    },
    meaning: {
      upright: {
        summary: "你已经拥有一定基础，正在选择下一步要去哪里。把远景和现实条件同时放在桌上。",
        love: "讨论共同未来、异地安排或关系下一阶段。",
        career: "规划扩张、研究市场或考虑出行与合作。",
        advice: "把远景写成两个可比较的方案，再做一次小规模验证。"
      },
      reversed: {
        summary: "迟迟不愿走出熟悉范围，或计划过多而没有验证。",
        love: "未来目标不同，承诺停留在想象。",
        career: "错失窗口期，计划需要重新核实。",
        advice: "为迟迟未定的计划安排一次实地了解，回来再选方向。"
      }
    },
    symbolism: "人物手持地球站在城墙上，象征已有基础与向外探索的视野。",
    reflection: "你是在准备出发，还是用准备延迟出发？"
  },
  {
    id: "wands-3",
    name: "权杖三",
    nameEn: "Three of Wands",
    number: 3,
    numberLabel: "3",
    symbol: "♧",
    rank: "three",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["远景", "扩展", "等待回报", "合作"],
      reversed: ["延误", "失望", "视野受限", "准备不周"]
    },
    meaning: {
      upright: {
        summary: "第一步已经走出去，接下来是等待回应与扩大视野。用长期眼光观察正在到来的结果。",
        love: "关系开始面向更长远的共同生活，也可能涉及距离。",
        career: "业务拓展、跨区域合作与早期投资开始得到回应。",
        advice: "保持联络并检查进度，让等待变成有准备的观察。"
      },
      reversed: {
        summary: "回报比预想慢，或外部合作与物流出现阻碍。",
        love: "异地沟通受阻，对未来缺少一致安排。",
        career: "计划延期、合作失衡或高估扩张速度。",
        advice: "主动确认对方的最新进度，为延误准备一条备用路径。"
      }
    },
    symbolism: "人物望向海面船只，象征已投入的努力走向更大的世界。",
    reflection: "哪些结果需要耐心，哪些进度需要你主动跟进？"
  },
  {
    id: "wands-4",
    name: "权杖四",
    nameEn: "Four of Wands",
    number: 4,
    numberLabel: "4",
    symbol: "♧",
    rank: "four",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["归属", "庆祝", "安定", "里程碑"],
      reversed: ["不安", "家庭摩擦", "庆祝延迟", "基础不稳"]
    },
    meaning: {
      upright: {
        summary: "一个值得庆祝的阶段来到。安全感来自共同建立的家、群体与稳定基础。",
        love: "关系适合庆祝、同居、见家人或建立共同空间。",
        career: "团队达到里程碑，适合庆功与巩固制度。",
        advice: "认真庆祝已完成的事，再为下一阶段整理基础。"
      },
      reversed: {
        summary: "表面的安稳下仍有未处理的摩擦，或你暂时难以找到归属。",
        love: "家庭意见、生活安排或关系定位产生分歧。",
        career: "交付或庆祝延期，团队基础需要修补。",
        advice: "找到让相聚变得勉强的原因，私下谈一件小分歧。"
      }
    },
    symbolism: "四根权杖支撑花环，城堡与庆祝人群象征欢迎、安全与共同成果。",
    reflection: "什么样的环境让你感到可以安心做自己？"
  },
  {
    id: "wands-5",
    name: "权杖五",
    nameEn: "Five of Wands",
    number: 5,
    numberLabel: "5",
    symbol: "♧",
    rank: "five",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["竞争", "磨合", "不同意见", "挑战"],
      reversed: ["内耗", "回避冲突", "恶性竞争", "争执升级"]
    },
    meaning: {
      upright: {
        summary: "不同立场正发生碰撞。分歧不必成为敌意，它也能让想法经受检验。",
        love: "意见不合、争取关注，需要学会公平争论。",
        career: "团队磨合、市场竞争与头脑风暴都在加速学习。",
        advice: "先说清你们在争什么，再约定讨论的边界。"
      },
      reversed: {
        summary: "竞争失去规则，或你为了维持表面和平而压下真正的问题。",
        love: "争执重复升级，或有话不说形成暗战。",
        career: "责任不清、抢功或无效会议消耗资源。",
        advice: "暂停争论，轮流说出各自最希望解决的一个问题。"
      }
    },
    symbolism: "五个人各举权杖而方向不一，象征竞争与尚未协调的力量。",
    reflection: "争论背后，你真正想被理解的需求是什么？"
  },
  {
    id: "wands-6",
    name: "权杖六",
    nameEn: "Six of Wands",
    number: 6,
    numberLabel: "6",
    symbol: "♧",
    rank: "six",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["认可", "胜利", "信心", "领导"],
      reversed: ["骄傲", "失去支持", "成果延迟", "外部认可依赖"]
    },
    meaning: {
      upright: {
        summary: "努力获得看见，适合接住认可并继续承担责任。你的成功也离不开同行者。",
        love: "公开表达承诺、欣赏伴侣与共同庆祝。",
        career: "项目成功、晋升、获奖或带领团队达成目标。",
        advice: "接住赞赏，并明确下一步如何分享成果。"
      },
      reversed: {
        summary: "认可没有按预期到来，或你把价值过度寄托于掌声。",
        love: "面子、优越感或被忽视的感受影响亲密。",
        career: "声誉压力、成果被低估或领导失去支持。",
        advice: "记录一项没有得到掌声的进步，为自己定一个可衡量的标准。"
      }
    },
    symbolism: "骑士戴着桂冠在人群中前行，象征公开认可与领导责任。",
    reflection: "除去他人的评价，你会如何衡量自己的进步？"
  },
  {
    id: "wands-7",
    name: "权杖七",
    nameEn: "Seven of Wands",
    number: 7,
    numberLabel: "7",
    symbol: "♧",
    rank: "seven",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["坚持", "立场", "防守", "勇敢"],
      reversed: ["压倒", "疲惫", "退让", "过度防御"]
    },
    meaning: {
      upright: {
        summary: "你需要守住一个重要立场。优势在于清楚自己为何坚持，而不是回应所有质疑。",
        love: "维护关系边界，面对外界意见仍能共同站稳。",
        career: "竞争中守住优势，明确产品、观点与工作边界。",
        advice: "挑选最重要的边界，用清楚而简短的语言表达。"
      },
      reversed: {
        summary: "外界压力使你疲惫，也可能是你把普通反馈都视作威胁。",
        love: "不断防御、争胜或因为压力而退缩。",
        career: "长期对抗让人耗竭，需重新选择真正值得守护的战线。",
        advice: "从最近的反馈中挑出一条有用的信息，其余的先放下。"
      }
    },
    symbolism: "高地上的人物抵挡六根权杖，象征优势位置和维护立场的考验。",
    reflection: "哪条边界值得坚持，哪场争论可以放下？"
  },
  {
    id: "wands-8",
    name: "权杖八",
    nameEn: "Eight of Wands",
    number: 8,
    numberLabel: "8",
    symbol: "♧",
    rank: "eight",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["快速进展", "消息", "流动", "时机"],
      reversed: ["延迟", "仓促", "沟通混乱", "失去节奏"]
    },
    meaning: {
      upright: {
        summary: "消息与行动突然加速。保持清晰回应，你可能很快看到事情向前推进。",
        love: "快速升温、主动联系、旅行或重要消息到来。",
        career: "项目进入冲刺、快速协作与高频反馈阶段。",
        advice: "优先处理时效性强的事，给每次回复一个明确结论。"
      },
      reversed: {
        summary: "沟通延迟或速度超过了承受能力，快并不代表有效。",
        love: "讯息误会、忽冷忽热或进展过快。",
        career: "进度堵塞、回复拖延或过多任务挤在一起。",
        advice: "暂缓连续发送消息，把需要确认的时间和事项合并成一条。"
      }
    },
    symbolism: "八根权杖飞越天空，象征无需再犹豫的流动与快速抵达。",
    reflection: "速度加快时，你最需要守住哪一个重点？"
  },
  {
    id: "wands-9",
    name: "权杖九",
    nameEn: "Nine of Wands",
    number: 9,
    numberLabel: "9",
    symbol: "♧",
    rank: "nine",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["韧性", "戒备", "最后考验", "界限"],
      reversed: ["耗竭", "多疑", "放弃", "旧伤反复"]
    },
    meaning: {
      upright: {
        summary: "你已经走了很远，疲惫之中仍有继续的韧性。保护自己，但不必把所有人拒于门外。",
        love: "关系需要修复信任，尊重彼此敏感的边界。",
        career: "接近终点，经验与预备方案能帮你完成最后一程。",
        advice: "确认剩余任务与可用支援，给自己一个实际的休息计划。"
      },
      reversed: {
        summary: "过去的受伤正在放大警戒，也可能是长期硬撑让你失去判断。",
        love: "反复测试、猜疑或封闭让亲密更难建立。",
        career: "过劳、防御性管理或不愿寻求支援。",
        advice: "重新检查眼前的风险，看看哪一项警惕来自过去的经历。"
      }
    },
    symbolism: "负伤人物守着权杖围栏，象征历经考验的韧性与警觉。",
    reflection: "你现在需要继续坚持，还是先让伤口被照顾？"
  },
  {
    id: "wands-10",
    name: "权杖十",
    nameEn: "Ten of Wands",
    number: 10,
    numberLabel: "10",
    symbol: "♧",
    rank: "ten",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["重担", "责任", "过劳", "收尾"],
      reversed: ["卸下负担", "失衡", "逃责", "极限"]
    },
    meaning: {
      upright: {
        summary: "责任已经过重，即使接近完成也不必独自扛下全部。成果需要合理的分担。",
        love: "照顾、家务与承诺变成压力，需要重新分工。",
        career: "项目临近交付但资源不足，适合委派与精简范围。",
        advice: "列出可以拒绝、委派和延后的三件事。"
      },
      reversed: {
        summary: "你正在卸下重担，或已经因为长期过载而无法再维持旧方式。",
        love: "压力导致疏离，或一方逃避共同责任。",
        career: "崩溃、延期或不合理工作量需要被正式处理。",
        advice: "交还一件超出职责的任务，明确告诉对方你能承担到哪一步。"
      }
    },
    symbolism: "人物抱着十根权杖艰难前行，象征成功伴随的重担与视线受阻。",
    reflection: "你承担的责任中，哪些其实不属于你？"
  },
  {
    id: "wands-11",
    name: "权杖侍者",
    nameEn: "Page of Wands",
    number: 11,
    numberLabel: "P",
    symbol: "♧",
    rank: "page",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["探索", "创意消息", "勇气", "学习"],
      reversed: ["缺乏经验", "三分钟热度", "坏消息", "空想"]
    },
    meaning: {
      upright: {
        summary: "一份新鲜兴趣或消息唤起探索欲。允许自己从学生的位置开始，热情会在实践中成长。",
        love: "轻松试探、主动讯息与充满好奇的吸引。",
        career: "新项目消息、学习机会与创作实验出现。",
        advice: "用一个短期练习检验兴趣，而不是立即押上全部。"
      },
      reversed: {
        summary: "创意很多但难以持续，或因经验不足而轻易承诺。",
        love: "言而无信、心意不定或只停留在聊天。",
        career: "计划草率、技能不足或消息尚未证实。",
        advice: "先兑现一个已答应的小承诺，再决定是否接下新点子。"
      }
    },
    symbolism: "侍者在荒地观看发芽权杖，象征尚待培养的火元素潜能。",
    reflection: "什么新兴趣值得你给它两周认真的练习？"
  },
  {
    id: "wands-12",
    name: "权杖骑士",
    nameEn: "Knight of Wands",
    number: 12,
    numberLabel: "N",
    symbol: "♧",
    rank: "knight",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["冒险", "热情", "快速行动", "魅力"],
      reversed: ["鲁莽", "反复", "急躁", "方向缺失"]
    },
    meaning: {
      upright: {
        summary: "强烈热情推动你出发。大胆行动会打开局面，但持续力与方向同样重要。",
        love: "热烈追求、浪漫冒险与强烈吸引。",
        career: "快速推进、出差与开拓新领域。",
        advice: "出发前确认目标、预算与停止条件。"
      },
      reversed: {
        summary: "行动太急、耐心不足，或不断追逐新刺激而难以收尾。",
        love: "承诺过快、忽冷忽热或逃避稳定。",
        career: "仓促决策、频繁跳转或与人冲突。",
        advice: "收好新的计划，今天先为手头的一件事画上句号。"
      }
    },
    symbolism: "跃动的马与沙漠骑士象征迅速燃烧、勇敢探索的火。",
    reflection: "你正在奔向真正想要的东西，还是只是想离开原地？"
  },
  {
    id: "wands-13",
    name: "权杖王后",
    nameEn: "Queen of Wands",
    number: 13,
    numberLabel: "Q",
    symbol: "♧",
    rank: "queen",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["自信", "温暖", "魅力", "独立"],
      reversed: ["嫉妒", "焦虑", "控制", "信心受挫"]
    },
    meaning: {
      upright: {
        summary: "温暖与自信可以同时存在。你有能力吸引支持，也能以自己的热情鼓励他人。",
        love: "独立、有吸引力且乐于表达爱。",
        career: "创作、组织、人际协作与公开表达顺势成长。",
        advice: "用自然的方式表达需要，保留自己的生活与兴趣。"
      },
      reversed: {
        summary: "你可能因比较而失去信心，或试图通过控制确保自己被重视。",
        love: "嫉妒、竞争或担心失去关注。",
        career: "情绪影响领导，或过度迎合损耗能量。",
        advice: "暂停让你反复比较的活动，重拾一项只为自己喜欢而做的事。"
      }
    },
    symbolism: "向日葵、黑猫和狮纹王座象征温暖、直觉与自信。",
    reflection: "当你不必讨好任何人时，你会怎样表达自己？"
  },
  {
    id: "wands-14",
    name: "权杖国王",
    nameEn: "King of Wands",
    number: 14,
    numberLabel: "K",
    symbol: "♧",
    rank: "king",
    suit: "wands",
    arcana: "minor",
    suitName: "权杖",
    element: "火",
    keywords: {
      upright: ["愿景", "领导", "创业", "担当"],
      reversed: ["专断", "急功近利", "霸道", "失去耐心"]
    },
    meaning: {
      upright: {
        summary: "用清晰愿景凝聚行动，同时给他人发挥的空间。成熟的热情会带来长期影响。",
        love: "主动承担、热情守护并规划共同未来。",
        career: "适合战略决策、创业与带领团队开拓。",
        advice: "说清方向，听取反馈，再用责任支撑承诺。"
      },
      reversed: {
        summary: "野心压过现实或同理心，领导可能变成命令与急躁。",
        love: "支配、忽略感受或只有目标没有陪伴。",
        career: "决策过快、权力集中或对团队要求过高。",
        advice: "邀请团队里最少发言的人讲讲顾虑，听完再调整安排。"
      }
    },
    symbolism: "蜥蜴与狮子的王座象征掌握火元素、能够创造并领导的力量。",
    reflection: "你的愿景如何让身边的人也获得成长？"
  }
]
