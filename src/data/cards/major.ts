import type { Card } from '../cards.ts'

export const major: Card[] = [
  {
    id: "the-fool",
    name: "愚人",
    nameEn: "The Fool",
    number: 0,
    numberLabel: "0",
    symbol: "✦",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["天真", "启程", "自由", "信任"],
      reversed: ["鲁莽", "逃避", "准备不足", "冒险失控"]
    },
    meaning: {
      upright: {
        summary: "新的旅程从一份好奇开始。保持开放，先迈出第一步。",
        love: "在关系中带来轻盈、心动和重新开始的机会。",
        career: "适合试验新方向，相信直觉并学习新技能。",
        advice: "给未知留一点空间，同时为自己留一条退路。"
      },
      reversed: {
        summary: "过度冲动可能让你忽略现实的代价。先确认边界与安全。",
        love: "关系缺少承诺或有人没有准备好承担责任。",
        career: "计划不足、反复跳槽或高估资源会带来损失。",
        advice: "先查清最坏的代价，再决定这一步是否值得冒险。"
      }
    },
    symbolism: "愚人站在悬崖边，象征纯真与对未知的信任。",
    reflection: "你愿意为哪一个新的开始迈出第一步？"
  },
  {
    id: "the-magician",
    name: "魔术师",
    nameEn: "The Magician",
    number: 1,
    numberLabel: "Ⅰ",
    symbol: "✧",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["意志", "资源", "表达", "显化"],
      reversed: ["操控", "分散", "空谈", "机会错失"]
    },
    meaning: {
      upright: {
        summary: "你手里已经有足够的工具，关键是把意念转成行动。",
        love: "主动沟通会点燃吸引力；关系适合表达心意。",
        career: "善用技能、工具和人脉，尽快做出可验证的成果。",
        advice: "把注意力收回到一件能完成的事。"
      },
      reversed: {
        summary: "能量分散或被漂亮承诺牵着走，成果因此延迟。",
        love: "话术多于行动，或一方试图控制另一方。",
        career: "项目缺少执行、重点频繁变化，需重建优先级。",
        advice: "把承诺和已经兑现的事分开写，暂缓答应超出能力的部分。"
      }
    },
    symbolism: "四元素器物齐备，象征意识可以调动现实资源。",
    reflection: "你已经拥有哪种尚未真正使用的资源？"
  },
  {
    id: "the-high-priestess",
    name: "女祭司",
    nameEn: "The High Priestess",
    number: 2,
    numberLabel: "Ⅱ",
    symbol: "☾",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["直觉", "内在", "静默", "神秘"],
      reversed: ["压抑直觉", "秘密泄露", "被动等待", "混乱"]
    },
    meaning: {
      upright: {
        summary: "答案已经在你的感受里，先安静观察，再决定是否行动。",
        love: "关系需要耐心、边界和深层倾听；不必急着定义。",
        career: "记录梦境与直觉，给信息自然浮现的时间。",
        advice: "留白也是一种选择，先听见自己的声音。"
      },
      reversed: {
        summary: "你可能忽略明显的内在警报，或被未说出口的事牵动。",
        love: "暧昧、隐瞒或情绪封闭使真相难以浮现。",
        career: "信息不透明，适合调查而不是仓促承诺。",
        advice: "记下那件一直让你不安的小事，找个安静的时段核实它。"
      }
    },
    symbolism: "黑白柱与帷幕象征二元之间的门槛和未揭示的知识。",
    reflection: "你内心很轻、却反复出现的声音是什么？"
  },
  {
    id: "the-empress",
    name: "皇后",
    nameEn: "The Empress",
    number: 3,
    numberLabel: "Ⅲ",
    symbol: "❋",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["滋养", "丰盛", "创造", "感官"],
      reversed: ["依赖", "过度保护", "停滞", "匮乏感"]
    },
    meaning: {
      upright: {
        summary: "照顾自己和正在成长的事物，丰盛会从持续投入中出现。",
        love: "关系温柔丰沛，适合表达爱、建立家与共同生活。",
        career: "让创意落地，改善环境并照顾身体节律。",
        advice: "先让自己被滋养，再去滋养他人。"
      },
      reversed: {
        summary: "付出过量、缺少自我照顾，或把价值感寄托于外界。",
        love: "情感过度依赖、占有或忽视彼此真实需求。",
        career: "资源分配失衡，项目需要重新获得养分。",
        advice: "留一段时间只照顾自己，今天有一件请求可以婉拒。"
      }
    },
    symbolism: "谷物、花园与母性形象象征生命力和自然的丰收。",
    reflection: "什么让你感到被滋养，什么正在消耗你？"
  },
  {
    id: "the-emperor",
    name: "皇帝",
    nameEn: "The Emperor",
    number: 4,
    numberLabel: "Ⅳ",
    symbol: "♜",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["结构", "权威", "边界", "责任"],
      reversed: ["控制", "僵化", "暴政", "害怕失序"]
    },
    meaning: {
      upright: {
        summary: "建立清晰规则与可靠结构，你就能把愿景变成长期成果。",
        love: "关系需要稳定承诺和清楚边界，也要保留温度。",
        career: "制定计划、预算与责任分工，承担该承担的决定。",
        advice: "坚定不等于封闭，规则应服务于生命。"
      },
      reversed: {
        summary: "权力变成控制，或者因为固执而拒绝调整。",
        love: "冷漠、支配或一方把关系当成管理。",
        career: "官僚、僵化和争权会拖慢进度。",
        advice: "找一条让人难以行动的规定，邀请受影响的人一起修改。"
      }
    },
    symbolism: "石座、山脉与盔甲表现秩序、力量和守护责任。",
    reflection: "怎样的边界能让你更安心，也更自由？"
  },
  {
    id: "the-hierophant",
    name: "教皇",
    nameEn: "The Hierophant",
    number: 5,
    numberLabel: "Ⅴ",
    symbol: "✥",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["传统", "学习", "信念", "导师"],
      reversed: ["教条", "盲从", "形式主义", "反叛压力"]
    },
    meaning: {
      upright: {
        summary: "向成熟的传统或导师学习，找到能支撑你的价值体系。",
        love: "共同信念和正式承诺能让关系稳定成长。",
        career: "寻找靠谱老师、课程与群体，按方法积累基本功。",
        advice: "吸收传统，也保留自己的判断。"
      },
      reversed: {
        summary: "规则变成束缚，你需要重新审视谁定义了“应该”。",
        love: "外界标准干预关系，或承诺只是为了满足他人期待。",
        career: "不合适的制度、证书或群体让你失去自主性。",
        advice: "挑出一条常听到的规矩，问问它还适合今天的你吗？"
      }
    },
    symbolism: "两位侍者与三重冠象征传承、仪式和群体智慧。",
    reflection: "你遵循的信念，是自己选择的还是他人交给你的？"
  },
  {
    id: "the-lovers",
    name: "恋人",
    nameEn: "The Lovers",
    number: 6,
    numberLabel: "Ⅵ",
    symbol: "♡",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["选择", "联结", "价值", "相遇"],
      reversed: ["失衡", "逃避选择", "不一致", "诱惑"]
    },
    meaning: {
      upright: {
        summary: "重要选择要求你让行动与内心价值保持一致。",
        love: "真诚吸引、深度联结与共同选择，是关系的核心。",
        career: "说出真实优先级，并承担选择的后果。",
        advice: "选择让你更完整的人与路。"
      },
      reversed: {
        summary: "欲望和价值冲突，或关系中缺少坦诚。",
        love: "沟通断裂、三角关系或无法承诺。",
        career: "合作目标不一致，需重新谈清原则。",
        advice: "写下你最看重的三件事，看看眼前的选择牺牲了哪一项。"
      }
    },
    symbolism: "相向而立的两人象征相遇，天使象征更高层次的诚实与联结。",
    reflection: "你的选择是否与真正重视的价值一致？"
  },
  {
    id: "the-chariot",
    name: "战车",
    nameEn: "The Chariot",
    number: 7,
    numberLabel: "Ⅶ",
    symbol: "♞",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["意志", "推进", "胜利", "自律"],
      reversed: ["失控", "内耗", "方向混乱", "强行推进"]
    },
    meaning: {
      upright: {
        summary: "集中意志、驾驭冲突，你可以把局面推向想要的方向。",
        love: "关系会被共同目标推动，但控制欲会制造摩擦。",
        career: "设定明确里程碑，保持节奏并亲自掌舵。",
        advice: "速度要由方向来决定。"
      },
      reversed: {
        summary: "目标太多或情绪互相拉扯，前进变成消耗。",
        love: "争执升级、冷热不定或谁也不愿让步。",
        career: "团队方向不一，需暂停校准而不是猛踩油门。",
        advice: "暂停一项相互冲突的计划，给最重要的方向留出时间。"
      }
    },
    symbolism: "两匹方向相反的狮身兽象征被意志统合的对立力量。",
    reflection: "你的力量是否都在朝向同一个目标？"
  },
  {
    id: "strength",
    name: "力量",
    nameEn: "Strength",
    number: 8,
    numberLabel: "Ⅷ",
    symbol: "∞",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["勇气", "耐心", "温柔", "内在力量"],
      reversed: ["自我怀疑", "压抑", "失控", "脆弱伪装"]
    },
    meaning: {
      upright: {
        summary: "真正的力量来自温柔、耐心和对本能的理解。",
        love: "以尊重和耐心相处，柔软会修复关系中的紧张。",
        career: "慢下来，照顾身体，用稳定练习建立信心。",
        advice: "不必证明自己强大，允许自己有感受。"
      },
      reversed: {
        summary: "你可能用压抑或硬撑代替真实的勇气。",
        love: "情绪爆发、嫉妒或不安全感正在夺走信任。",
        career: "疲惫与恐惧让你难以持续，需要先恢复。",
        advice: "说出一句“我现在有点吃力”，让信任的人接手一个小任务。"
      }
    },
    symbolism: "女子驯服狮子，象征意识与本能在信任中合作。",
    reflection: "你可以怎样温柔地对待自己的恐惧？"
  },
  {
    id: "the-hermit",
    name: "隐者",
    nameEn: "The Hermit",
    number: 9,
    numberLabel: "Ⅸ",
    symbol: "✶",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["独处", "寻找", "洞见", "内省"],
      reversed: ["孤立", "封闭", "逃避", "迷失"]
    },
    meaning: {
      upright: {
        summary: "暂时退一步，独自寻找真正的问题与答案。",
        love: "关系需要空间与诚实的自我探索。",
        career: "做研究、复盘和长期规划，不必急于公开结论。",
        advice: "安静不是离开，而是听见方向。"
      },
      reversed: {
        summary: "独处变成隔绝，或你用思考逃避现实接触。",
        love: "冷处理、失联或一方拒绝分享内心。",
        career: "缺少反馈导致停滞，适合寻求一位可靠顾问。",
        advice: "把想了很久的问题带给可信的人，听一个外部视角。"
      }
    },
    symbolism: "提灯照亮脚下道路，象征经验为自己与他人指路。",
    reflection: "如果暂时放下外界评价，你会听见什么？"
  },
  {
    id: "wheel-of-fortune",
    name: "命运之轮",
    nameEn: "Wheel of Fortune",
    number: 10,
    numberLabel: "Ⅹ",
    symbol: "☸",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["转机", "周期", "机缘", "变化"],
      reversed: ["失控", "延误", "重复模式", "抗拒变化"]
    },
    meaning: {
      upright: {
        summary: "周期正在转动，意外机会可能改变局面。",
        love: "关系进入新阶段，顺势调整会带来成长。",
        career: "抓住窗口期，同时为波动准备弹性方案。",
        advice: "变化来时，带着觉察一起转身。"
      },
      reversed: {
        summary: "你在重复旧模式，或把一切归咎于运气。",
        love: "忽冷忽热、外界变化打乱计划，稳定感下降。",
        career: "时机未到或外部条件反复，先保留选择。",
        advice: "回看上一次类似的困境，试着在同一个转折点换一种回应。"
      }
    },
    symbolism: "轮上的四象征与升降位置表现生命循环与无常。",
    reflection: "你正在重复哪一种熟悉的模式？"
  },
  {
    id: "justice",
    name: "正义",
    nameEn: "Justice",
    number: 11,
    numberLabel: "Ⅺ",
    symbol: "⚖",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["公平", "真相", "责任", "因果"],
      reversed: ["偏见", "逃避", "失衡", "法律纠纷"]
    },
    meaning: {
      upright: {
        summary: "诚实面对事实并承担责任，清楚的判断会带来平衡。",
        love: "坦诚、公平和对等付出是关系的基础。",
        career: "核对合同、数据与承诺，按事实做决定。",
        advice: "让事实先说话，再让情绪找到位置。"
      },
      reversed: {
        summary: "信息不完整、偏见或不愿承认后果。",
        love: "冷酷评判、旧账未清或信任破裂。",
        career: "流程争议、责任推诿或文书问题需要处理。",
        advice: "找到一条可能改变自己判断的证据，确认后再下结论。"
      }
    },
    symbolism: "剑与天秤象征清晰判断和行动后果。",
    reflection: "如果诚实面对事实，你需要承担什么？"
  },
  {
    id: "the-hanged-man",
    name: "倒吊人",
    nameEn: "The Hanged Man",
    number: 12,
    numberLabel: "Ⅻ",
    symbol: "◇",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["暂停", "换位", "放下", "觉察"],
      reversed: ["拖延", "牺牲过度", "执着", "受困"]
    },
    meaning: {
      upright: {
        summary: "暂缓推进，换一个角度会看见新的答案。",
        love: "关系需要放下旧期待，给彼此空间重新理解。",
        career: "暂停无效行动，重新评估真正值得投入的事。",
        advice: "放下抓紧的东西，视野才会打开。"
      },
      reversed: {
        summary: "你被动等待或不断牺牲，却没有真正改变视角。",
        love: "一方长期付出、停滞或把受苦当作爱。",
        career: "项目卡住是因为方法需要改变，不是努力不够。",
        advice: "为等待设一个期限，写清到时仍无变化会采取的行动。"
      }
    },
    symbolism: "倒悬的姿态象征主动暂停和从不同角度看世界。",
    reflection: "换一个角度看，什么东西可以被放下？"
  },
  {
    id: "death",
    name: "死神",
    nameEn: "Death",
    number: 13,
    numberLabel: "ⅩⅢ",
    symbol: "❈",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["结束", "转化", "告别", "重生"],
      reversed: ["抗拒结束", "停滞", "执念", "迟迟不放"]
    },
    meaning: {
      upright: {
        summary: "一个阶段正在结束，为更真实的生活腾出空间。",
        love: "关系可能经历深刻转变，旧相处方式需要结束。",
        career: "清理、断舍离并为新身份留出位置。",
        advice: "结束不是惩罚，是更新的入口。"
      },
      reversed: {
        summary: "拒绝告别使旧模式延长，转化因而变得更痛苦。",
        love: "拖着已结束的关系、恐惧改变或反复复合。",
        career: "旧项目或岗位已失去生命力，应重新配置资源。",
        advice: "选一件还牵挂着的旧事，写下告别的话，先留给自己。"
      }
    },
    symbolism: "白玫瑰旗与骑士象征不可避免的转化和新生。",
    reflection: "为了迎接新阶段，你需要告别什么？"
  },
  {
    id: "temperance",
    name: "节制",
    nameEn: "Temperance",
    number: 14,
    numberLabel: "ⅩⅣ",
    symbol: "◈",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["平衡", "调和", "疗愈", "节奏"],
      reversed: ["失衡", "过度", "急躁", "极端"]
    },
    meaning: {
      upright: {
        summary: "把不同部分调和起来，稳定而持续的节奏会带来疗愈。",
        love: "耐心沟通、互相调节，关系会逐渐恢复流动。",
        career: "组合资源、微调习惯，以小步持续替代猛冲。",
        advice: "让改变成为可持续的日常。"
      },
      reversed: {
        summary: "过度投入或情绪极端，生活的容器已经溢出。",
        love: "步调失配、冲动和反复拉扯。",
        career: "协作断裂、时间安排不现实，需重新校准。",
        advice: "留意最近最消耗精力的时段，给它安排一次短暂停顿。"
      }
    },
    symbolism: "天使调和两杯水，象征中道、循环和炼金式整合。",
    reflection: "你可以怎样让改变成为可持续的日常？"
  },
  {
    id: "the-devil",
    name: "恶魔",
    nameEn: "The Devil",
    number: 15,
    numberLabel: "ⅩⅤ",
    symbol: "♑",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["欲望", "束缚", "依附", "物质"],
      reversed: ["解脱", "觉察", "戒断", "重新选择"]
    },
    meaning: {
      upright: {
        summary: "看清让你上瘾或受困的东西，你就拥有重新选择的自由。",
        love: "强烈吸引和欲望存在，但要警惕占有与不平等。",
        career: "诚实盘点金钱、习惯和权力关系，拆掉最小的一环。",
        advice: "欲望可以被理解，也可以被重新安排。"
      },
      reversed: {
        summary: "束缚正在松动，你开始看清依赖与恐惧的来源。自由需要诚实觉察与可持续的改变。",
        love: "开始松开控制与不健康依赖，或反复在离开与回到旧模式之间摇摆。",
        career: "重新设置工作边界、退出消耗性合作，或开始处理不健康的利益关系。",
        advice: "记下想回到旧习惯的时刻，提前准备一种更温和的替代选择。"
      }
    },
    symbolism: "锁链看似可解，提醒人们束缚常由无觉察维持。",
    reflection: "哪些看似无法摆脱的束缚，实际上仍有选择？"
  },
  {
    id: "the-tower",
    name: "高塔",
    nameEn: "The Tower",
    number: 16,
    numberLabel: "ⅩⅥ",
    symbol: "ϟ",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["突变", "真相", "瓦解", "释放"],
      reversed: ["灾后重建", "抗拒", "延迟崩塌", "恐慌"]
    },
    meaning: {
      upright: {
        summary: "不稳固的结构被打破，真相终于获得空间。",
        love: "突发冲突会揭露关系真相，诚实是重建起点。",
        career: "先确保安全，再清理废墟，建立更真实的基础。",
        advice: "让不真实的墙倒下，重新选择要建什么。"
      },
      reversed: {
        summary: "你在回避必要的改变，危机因此反复累积。",
        love: "争吵、分离或突然发现长期隐瞒。",
        career: "计划、系统或职位突然变动，保留应急方案。",
        advice: "先处理已经反复出现的隐患，约一位能帮忙的人一起评估。"
      }
    },
    symbolism: "闪电击中高塔象征瞬间洞见与虚假结构的崩塌。",
    reflection: "哪一座不再真实的结构需要重新建立？"
  },
  {
    id: "the-star",
    name: "星星",
    nameEn: "The Star",
    number: 17,
    numberLabel: "ⅩⅦ",
    symbol: "✶",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["希望", "疗愈", "灵感", "信任"],
      reversed: ["失望", "怀疑", "耗竭", "失去方向"]
    },
    meaning: {
      upright: {
        summary: "经历动荡后，温柔而真实的希望正在回来。",
        love: "真诚、包容和共同愿景为关系带来疗愈。",
        career: "公开愿景、持续创作，让微小的恢复累积成力量。",
        advice: "把希望当成每天可执行的动作。"
      },
      reversed: {
        summary: "过度理想化或暂时看不见自己的光，需要休息。",
        love: "失望感、疏离或对未来缺乏信心。",
        career: "反馈慢但方向正确，避免因焦虑频繁改弦更张。",
        advice: "把远期目标暂时放下，做一件今天就能让自己恢复力气的事。"
      }
    },
    symbolism: "裸身向水中倾注的形象象征真诚、净化与星光指引。",
    reflection: "什么小行动能让希望在今天变得具体？"
  },
  {
    id: "the-moon",
    name: "月亮",
    nameEn: "The Moon",
    number: 18,
    numberLabel: "ⅩⅧ",
    symbol: "☾",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["梦境", "潜意识", "迷雾", "直觉"],
      reversed: ["真相浮现", "恐惧消散", "误会澄清", "逃避现实"]
    },
    meaning: {
      upright: {
        summary: "信息尚不完整，先辨认恐惧与直觉，不要急着下定论。",
        love: "暧昧、敏感和潜台词很强，适合温柔地询问。",
        career: "记录感受、核对信息，给自己安全的睡眠与节律。",
        advice: "穿过迷雾需要耐心与事实。"
      },
      reversed: {
        summary: "误会开始澄清，但仍需核实事实并面对被压抑的情绪。",
        love: "猜疑、欺瞒或情绪投射制造不安。",
        career: "谣言、误判或隐性问题影响决策，暂缓承诺。",
        advice: "为最近澄清的误会补上一句确认，剩下的疑问逐一核实。"
      }
    },
    symbolism: "月光、狼犬与小径象征潜意识、恐惧和未知旅程。",
    reflection: "你可以怎样区分事实、恐惧和直觉？"
  },
  {
    id: "the-sun",
    name: "太阳",
    nameEn: "The Sun",
    number: 19,
    numberLabel: "ⅩⅨ",
    symbol: "☼",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["喜悦", "清晰", "成功", "生命力"],
      reversed: ["延迟", "过度自信", "倦怠", "快乐被遮挡"]
    },
    meaning: {
      upright: {
        summary: "坦率地发光，清晰和活力会让成果被看见。",
        love: "温暖、坦诚、玩心与共同庆祝让关系更亲密。",
        career: "展示成果、庆祝进步，让身体参与到快乐中。",
        advice: "允许自己享受已经获得的光。"
      },
      reversed: {
        summary: "你暂时看不见好消息，或把乐观变成了逞强。",
        love: "冷淡、骄傲或一方需要被看见却没有被回应。",
        career: "曝光不足、节奏过快或过度承诺需要调整。",
        advice: "允许快乐与失落同时存在，和一个朋友说说自己真实的近况。"
      }
    },
    symbolism: "向日葵、白马与孩童象征纯真、成长和公开的喜悦。",
    reflection: "你允许自己享受已经获得的快乐吗？"
  },
  {
    id: "judgement",
    name: "审判",
    nameEn: "Judgement",
    number: 20,
    numberLabel: "ⅩⅩ",
    symbol: "✺",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["觉醒", "召唤", "复盘", "宽恕"],
      reversed: ["自我否定", "逃避召唤", "苛责", "迟疑"]
    },
    meaning: {
      upright: {
        summary: "回望过去并作出清醒回应，你正在进入新的阶段。",
        love: "关系适合坦诚复盘与重新承诺，旧伤可以被看见。",
        career: "总结经验，回应内心召唤，正式做出决定。",
        advice: "用今天的觉察回应昨天的自己。"
      },
      reversed: {
        summary: "你不肯原谅自己，或一再逃避真正想做的事。",
        love: "沉溺旧账、拒绝改变或害怕被评判。",
        career: "复盘不完整、错失反馈，需要重新提交或沟通。",
        advice: "把一条对自己的责备改写成一项能够补救的具体行动。"
      }
    },
    symbolism: "号角唤醒亡者象征召唤、复苏和对过去的整合。",
    reflection: "过去的经验正在邀请你作出什么回应？"
  },
  {
    id: "the-world",
    name: "世界",
    nameEn: "The World",
    number: 21,
    numberLabel: "ⅩⅪ",
    symbol: "◎",
    arcana: "major",
    suitName: "大阿尔卡纳",
    keywords: {
      upright: ["完成", "整合", "圆满", "远行"],
      reversed: ["未完", "循环", "收尾拖延", "害怕结束"]
    },
    meaning: {
      upright: {
        summary: "一个重要周期接近圆满，庆祝并准备进入新的世界。",
        love: "共同经历带来成熟与完整，关系适合升级或庆祝。",
        career: "完成交付、整理成果、让经验流动到更大的舞台。",
        advice: "圆满来自整合，而不是永远增加。"
      },
      reversed: {
        summary: "还有关键收尾没完成，或因为害怕结束而停留在门口。",
        love: "关系悬而未决、异地阻隔或无法真正告别。",
        career: "最后一环、手续或边界问题拖住完成。",
        advice: "列出收尾还差的最后一步，做完后给这段经历一个结束日期。"
      }
    },
    symbolism: "花环与四方守护象征周期完成、四元素整合和世界舞台。",
    reflection: "你还需要完成哪一个收尾，才能开始下一程？"
  }
]
