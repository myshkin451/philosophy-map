import type { Philosopher } from "@/lib/domain/schema";

export const modernAndContemporary = [
  {
    id: "philosopher:hegel",
    slug: "hegel",
    nameZh: "格奥尔格·威廉·弗里德里希·黑格尔",
    nameEn: "Georg Wilhelm Friedrich Hegel",
    life: {
      display: "1770–1831",
      born: 1770,
      died: 1831,
    },
    era: "nineteenth-century",
    coverageLevel: "deep",
    traditions: ["德国观念论", "辩证法", "社会与政治哲学"],
    questionIds: [
      "question:freedom",
      "question:justice",
      "question:self",
      "question:reality",
    ],
    coreQuestion:
      "自由如何不只停留在个人内心或任意选择，而成为能够由共同制度承载、由彼此承认维持的现实生活？",
    oneSentence:
      "黑格尔把自由理解为一种逐步获得社会现实性的自我决定：个人只有在权利、道德、家庭、市民社会与政治共同体中，才可能真正把自己的意志当作自己的来实行。",
    whyItMatters:
      "他迫使我们同时拒绝两种过度简化：制度并非天然压迫自由，个人意愿也并非天然就是自由；真正的问题是，哪些关系与制度让每个人能够在依赖他人时仍把共同规则认作有理由的规则。",
    historicalContext:
      "黑格尔成长于法国大革命、拿破仑战争和德意志诸邦重组的时代。他继承康德关于理性自律的突破，却认为把自由主要安置在纯粹意志中，仍不足以解释家庭、经济、法律和国家里的现实行动。《法哲学原理》因此试图说明现代人的主观自由怎样通过客观制度取得稳定形态，同时也暴露出十九世纪欧洲在性别、阶级与公民资格上的历史局限。",
    chapters: [
      {
        title: "自由不是随心所欲，而是能够认领自己的行动",
        body:
          "在黑格尔那里，任意挑选选项只是意志发展的一个环节。若我的欲望、目标和规则彼此割裂，我即使没有外部阻拦，也可能只是被偶然冲动牵引。自由要求意志既能从既定欲望中抽离，又能给自己确定的内容，并在行动结果中认出这是自己的决定。由此，自由不是空白的拒绝能力，而是具有内容、能够持续并愿意承担后果的自我关系。",
      },
      {
        title: "权利与道德为什么必要，却仍然不够",
        body:
          "抽象权利把人承认为能够占有、订约并免受侵犯的法律人格，这是现代自由不可撤销的底线；道德立场进一步要求行动者考察意图、善与良心。但两者各有单面性：权利可能只看外在行为，道德良心又可能把个人确信当作最终法庭。黑格尔以伦理生活连接二者，让自由进入角色、习惯与制度，同时保留个人反思和说明理由的要求。",
      },
      {
        title: "在相互依赖的现代社会中成为自由的人",
        body:
          "家庭提供具体关怀，市民社会通过劳动、交换与法律把陌生人的需要连成网络，政治共同体则必须把私人利益与公共判断组织起来。黑格尔并不把市场和国家描述成自动和谐的机器；他明确看到财富积累、贫困和失去社会归属的风险。因而问题不是个人与共同体谁消灭谁，而是制度能否让相互依赖成为可说明、可纠错的自由关系。",
      },
      {
        title: "历史性：制度既塑造我们，也必须接受理性检验",
        body:
          "人的行动能力从来不是脱离历史突然出现的。语言、法律和社会实践先于个体，并提供我们理解自己与他人的概念资源；但历史形成并不等于正当。黑格尔的规范性难题正在于辨认一种制度是否真正实现了它声称承载的自由。今天阅读他，必须把这种内在检验与他本人对君主制、家庭性别角色和欧洲历史的局限区分开来。",
      },
    ],
    claims: [
      {
        id: "claim:hegel-freedom-needs-actuality",
        title: "自由必须取得客观现实性",
        statement:
          "仅有不受干涉或主观自信并不足以构成充分自由；自由意志必须在权利关系和共同制度中获得可以持续实践的确定内容。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:hegel-right",
            locator: "Introduction §§4–7 and §29",
            support: "direct",
          },
          {
            sourceId: "source:sep-hegel",
            locator:
              "§3.2.2, ‘Philosophy of Subjective and Objective Spirit’, especially ‘Elements of the Philosophy of Right’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:hegel-right-morality-ethical-life",
        title: "抽象权利与道德是自由的必要但不充分阶段",
        statement:
          "法律人格和主观良心各自保存了现代自由的重要要求，但只有进入伦理生活，它们的片面性才可能在具体关系中得到调解。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:hegel-right",
            locator: "§§34–40, §§105–114, and §§141–157",
            support: "direct",
          },
          {
            sourceId: "source:sep-hegel",
            locator:
              "§3.2.2, ‘Elements of the Philosophy of Right’, discussion of Abstract Right, Morality, and Ethical Life",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:hegel-civil-society-contradiction",
        title: "市民社会既扩大自由，也系统地产生依赖与贫困",
        statement:
          "现代市场把私人活动连接成满足需要的普遍体系，却不能仅凭市场机制保证成员获得生计、承认和共同体资格。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:hegel-right",
            locator: "§§182–208 and §§230–245",
            support: "direct",
          },
          {
            sourceId: "source:sep-hegel",
            locator:
              "§3.2.2, ‘Elements of the Philosophy of Right’, paragraphs on civil society, market interdependence, and poverty",
            support: "interpretive",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:hegel-free-will",
        labelZh: "自由意志",
        originalTerm: "freier Wille",
        language: "de",
        alternateTranslations: ["自由的意志"],
        definition:
          "意志能够从给定冲动中抽离、给自身确定内容，并在所实行的目标和制度中与自己保持关系的能力；它不是无原因的瞬间选择。",
        boundary:
          "不可把它等同于偏好最大化、任性选择或完全不受因果与社会条件影响；黑格尔讨论的是自我决定的结构与现实条件。",
        evidence: [
          {
            sourceId: "source:hegel-right",
            locator: "Introduction §§4–7 and §§10–24",
            support: "direct",
          },
          {
            sourceId: "source:sep-hegel",
            locator:
              "§3.2.2, ‘Elements of the Philosophy of Right’, opening discussion of the willing subject and freedom",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:hegel-ethical-life",
        labelZh: "伦理生活",
        originalTerm: "Sittlichkeit",
        language: "de",
        alternateTranslations: ["伦理实体", "伦理性"],
        definition:
          "自由在共享习惯、角色、法律和制度中的具体存在方式；行动者既受这些实践塑造，也能把其中合理的义务理解为自己的义务。",
        boundary:
          "它不是无条件服从传统，也不是以集体利益压倒个人良心；缺少权利保障与反思空间的习俗并不会仅因延续已久就成为自由。",
        evidence: [
          {
            sourceId: "source:hegel-right",
            locator: "Part Three, §§142–157",
            support: "direct",
          },
          {
            sourceId: "source:sep-hegel",
            locator:
              "§3.2.2, ‘Elements of the Philosophy of Right’, transition from Morality to Ethical Life",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:hegel-civil-society",
        labelZh: "市民社会",
        originalTerm: "bürgerliche Gesellschaft",
        language: "de",
        alternateTranslations: ["公民社会"],
        definition:
          "介于家庭与国家之间的现代需要体系，包括市场交换、司法、公共管理和职业团体；个体在追求私人目的时被置入普遍的相互依赖。",
        boundary:
          "它不等于今日狭义的非政府组织领域，也不等于整个政治共同体；在黑格尔的结构中，它同时包含经济活力与结构性失序。",
        evidence: [
          {
            sourceId: "source:hegel-right",
            locator: "§§182–256, especially §§182–187 and §199",
            support: "direct",
          },
          {
            sourceId: "source:sep-hegel",
            locator:
              "§3.2.2, ‘Elements of the Philosophy of Right’, discussion of civil society and the capitalist economy",
            support: "interpretive",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:hegel-determinate-freedom",
        title: "为什么没有内容的选择仍不是充分自由",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "若意志只能否定一切给定内容，它就无法形成能够实行并持续的目标。",
          "若意志只接受偶然欲望，它的行动内容就来自未经反思的外在给定。",
          "自我决定因此必须把抽离与确定结合，使行动者能在确定目标中认出自己的理由。",
          "权利和伦理制度为这种具有内容的自我决定提供稳定的社会形式。",
        ],
        hiddenAssumption:
          "自由是一种能够由行动者以理由认领的实践关系，而非一次选择在因果意义上没有前因。",
        conclusion:
          "充分自由不是空洞任意性，而是自由意志在合理目标和制度中的确定实现。",
        strongestObjection:
          "把自由的实现交给既存制度，可能让哲学事后合理化权力，并把拒绝主流角色的人描述成尚未理解自己的真实利益。",
        reply:
          "黑格尔的结构允许用制度是否使相互自由成为现实来进行内在批判，但这一资源不能消除他本人制度方案与历史排除的局限。",
        evidence: [
          {
            sourceId: "source:hegel-right",
            locator: "Introduction §§5–7, §§15–24, and §29",
            support: "direct",
          },
          {
            sourceId: "source:sep-hegel",
            locator:
              "§2.3 and §3.2.2, especially the post-Kantian account of socially actualized self-determination",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:hegel-institutions-of-freedom",
        title: "为什么个人自由需要伦理制度",
        reconstructionStatus: "editorial-teaching-reconstruction",
        premises: [
          "法律人格只规定彼此不得侵犯的外在边界，无法独自提供共同生活的积极内容。",
          "个人良心能够评价目的，却可能把私人确信绝对化而失去公共判断标准。",
          "家庭、市民社会和政治制度把关怀、权利、劳动与公共责任组织为可重复的实践。",
          "只有当这些制度保障个人权利并能被成员理解和检验时，制度义务才可能成为自己的自由行动。",
        ],
        hiddenAssumption:
          "人的行动能力和理由形成依赖社会实践，因此自由不能由孤立个人在制度出现之前完整拥有。",
        conclusion:
          "权利与良心必须在可被合理认领的伦理制度中结合，个人自由才具有现实而非仅形式的存在。",
        strongestObjection:
          "社会形成理由并不推出任何特定制度具有正当性；制度也可能系统地塑造顺从者，使他们误把支配经验成自由。",
        reply:
          "因此应用这一论证必须加入权利、公开说明、反思与纠错条件，并用受排除者的经验检验所谓共同制度是否真的普遍。",
        evidence: [
          {
            sourceId: "source:hegel-right",
            locator: "§§34–40, §§105–141, §§142–157, and §260",
            support: "direct",
          },
          {
            sourceId: "source:sep-hegel",
            locator:
              "§3.2.2, ‘Elements of the Philosophy of Right’, sequence from Abstract Right through Ethical Life",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "黑格尔认为凡是现实存在的制度都符合理性，因此人只应服从国家。",
        correction:
          "他的现实性概念不是对一切既成事实盖章。《法哲学原理》的规范问题是制度能否实现自由；不过，他对国家的具体构想确有保守面向，不能借概念区分替他免除历史批评。",
      },
      {
        misreading: "黑格尔辩证法就是任何问题都有正题、反题，最后自动得到折中综合。",
        correction:
          "这种三词公式不能准确描述他的论证。关键是某一概念或实践按自身标准运作时暴露片面性，继而需要更充分的规定；结果也未必是两端各取一半。",
      },
      {
        misreading: "既然自由由社会制度构成，个人反抗共同体就必然是不成熟或不自由。",
        correction:
          "制度性自由恰好提供批判制度的标准：若某些成员无法获得权利、承认、物质条件和公共发言位置，反抗可能揭示制度没有实现其普遍自由承诺。",
      },
    ],
    works: [
      {
        id: "work:hegel-phenomenology-spirit",
        titleZh: "精神现象学",
        titleOriginal: "Phänomenologie des Geistes",
        year: "1807",
        readingGuide:
          "先追踪意识形态如何因自身经验而改变，再阅读自我意识、承认和精神章节；不要只截取主奴段落，也不要预设全书是一条简单进步时间线。",
      },
      {
        id: "work:hegel-philosophy-right",
        titleZh: "法哲学原理",
        titleOriginal: "Grundlinien der Philosophie des Rechts",
        year: "1821",
        readingGuide:
          "以导论的意志结构为钥匙，依次比较抽象权利、道德与伦理生活；阅读市民社会和国家时，同时记录自由条件、制度风险与历史性排除。",
      },
    ],
    contemporaryApplication: {
      title: "用制度性自由审视平台劳动与组织治理",
      body:
        "面对外卖平台、绩效算法或公司的弹性制度，不要只问劳动者是否点击了同意，也要问他是否拥有可理解的规则、拒绝与申诉能力、稳定生计、职业承认和参与制定规则的渠道。黑格尔式分析把表面自愿放回相互依赖结构中，同时要求替代制度不仅减少干预，还能让成员共同认领其运行理由。",
      boundary:
        "这不是把国家或组织家长化当作答案，也不能用整体利益取消退出权和异议。应用时必须补入性别、阶级、殖民历史和民主问责等黑格尔处理不足的维度。",
    },
    sourceIds: ["source:hegel-right", "source:sep-hegel"],
    editorial: {
      status: "reviewed",
      scope:
        "聚焦《法哲学原理》中的自由、权利、伦理生活和市民社会；对逻辑学、宗教、美学与世界史仅作必要连接。",
      revision: 1,
    },
  },
  {
    id: "philosopher:nietzsche",
    slug: "nietzsche",
    nameZh: "弗里德里希·尼采",
    nameEn: "Friedrich Nietzsche",
    life: {
      display: "1844–1900",
      born: 1844,
      died: 1900,
    },
    era: "nineteenth-century",
    coverageLevel: "deep",
    traditions: ["谱系学", "生命哲学", "道德心理学"],
    questionIds: [
      "question:freedom",
      "question:good-life",
      "question:self",
      "question:knowledge",
    ],
    coreQuestion:
      "当我们的良心、责任和价值判断都有形成史时，怎样分辨它们是在增强生命与行动能力，还是把创伤、怨恨和服从伪装成永恒真理？",
    oneSentence:
      "尼采用谱系学追问价值从何种权力关系和心理需要中产生，并把自由从无条件任意选择转向艰难的自我塑造、承担承诺与重估价值。",
    whyItMatters:
      "他让道德判断不再停在‘这是否正确’，还必须追问‘谁以什么方式需要这一价值，它塑造了怎样的人’；这种诊断可以揭开自欺，也极易被滥用为犬儒主义，所以尤其需要严谨边界。",
    historicalContext:
      "尼采由古典语文学进入哲学，身处德国统一、基督教权威动摇、历史主义兴起和现代科学扩张的十九世纪。他反对把当时欧洲道德当作超历史事实，也反对以线性进步安慰现代人。《道德谱系》通过语言、制度和心理机制追踪责任、罪责与禁欲理想，但其贵族化修辞、对平等主义的敌意及后世政治挪用始终要求批判性阅读。",
    chapters: [
      {
        title: "从判断价值转向追问价值的价值",
        body:
          "谱系学不满足于列举道德观念何时出现，而要解释一个评价体系如何在冲突、习惯、惩罚与解释中形成，并判断它对生命造成什么效果。一个观念的起源不自动证明它错误，当前功能也不必等于最初用途。尼采借此拆开看似天然的‘善’‘恶’‘责任’，让我们看到历史偶然性、心理需求与权力关系如何进入良心。",
      },
      {
        title: "怨恨如何把无力转化为道德优势",
        body:
          "当直接行动和表达敌意受阻，受挫力量可能在想象中反转评价：把对手的强大命名为邪恶，再把自己的无力解释成自愿克制与善。尼采称这种反应性机制为怨恨。它不是说所有受害者都应受责备，更不是说力量天然正确；分析对象是价值如何借持续否定敌人来获得身份，以及这种结构怎样阻塞新的行动可能。",
      },
      {
        title: "责任不是形而上自由意志，而是能够承诺",
        body:
          "《道德谱系》把可计算、守诺的行动者放在漫长训练史中：记忆、习俗和惩罚使人能够对未来的自己负责。尼采既揭露这一过程的残酷，也描绘能够承担承诺而不靠外部强制的个体。这里的自由更接近对冲动进行组织、形成持久风格的能力，而不是从所有原因中神秘地跳出。这个理想是否精英化，仍是重要争议。",
      },
      {
        title: "痛苦、禁欲理想与意义的危险交易",
        body:
          "尼采并不声称只要消除痛苦就能解决人的困境。他认为禁欲理想之所以强大，是因为它给痛苦提供解释，使受苦者仍有所意欲；代价则可能是把攻击转向自身，把生命条件本身判为有罪。问题因此不是意义与虚无的简单二选一，而是我们愿意用何种自我关系换取意义，又是否能创造不依赖自我否定的解释。",
      },
    ],
    claims: [
      {
        id: "claim:nietzsche-values-have-genealogies",
        title: "价值具有历史与心理的生成条件",
        statement:
          "道德概念不是脱离生活的永恒标签；其意义和评价力量在冲突、制度实践与心理适应中形成，并可能在历史中改变功能。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:nietzsche-genealogy",
            locator: "Preface §§3–7; Essay II §§12–13",
            support: "direct",
          },
          {
            sourceId: "source:sep-nietzsche",
            locator: "§2, ‘Critique of Religion and Morality’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:nietzsche-responsibility-trained",
        title: "承担承诺的能力有一段身体化的训练史",
        statement:
          "稳定责任并非由一个完全脱离因果的自我直接产生，而是在记忆、习俗和自我组织能力的长期塑造中成为可能。",
        status: "contested-interpretation",
        evidence: [
          {
            sourceId: "source:nietzsche-genealogy",
            locator: "Essay II §§1–3",
            support: "direct",
          },
          {
            sourceId: "source:sep-nietzsche",
            locator:
              "§3.2.5, ‘Individuality, Autonomy, “Freedom of Spirit”’, and §4, ‘The Self and Self-fashioning’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:nietzsche-ascetic-ideal",
        title: "禁欲理想通过解释痛苦来保存意愿",
        statement:
          "禁欲理想的历史力量不只来自压抑，它还为痛苦赋予方向并抵御虚无；但这种意义可能以贬低身体和把敌意转向自身为代价。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:nietzsche-genealogy",
            locator: "Essay III §§11–13 and §§27–28",
            support: "direct",
          },
          {
            sourceId: "source:sep-nietzsche",
            locator: "§2, ‘Critique of Religion and Morality’",
            support: "interpretive",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:nietzsche-genealogy",
        labelZh: "谱系学",
        originalTerm: "Genealogie",
        language: "de",
        alternateTranslations: ["系谱学"],
        definition:
          "结合历史假设、语文学与道德心理诊断，追踪价值概念的形成、功能转换和生命效果的方法，并借此重新评估价值本身。",
        boundary:
          "它不等于找到卑劣起源就宣布观念错误的发生学谬误，也不是一部价值中立的连续编年史；历史解释与规范评价必须分开论证。",
        evidence: [
          {
            sourceId: "source:nietzsche-genealogy",
            locator: "Preface §§3–7; Essay II §§12–13",
            support: "direct",
          },
          {
            sourceId: "source:sep-nietzsche",
            locator: "§2, ‘Critique of Religion and Morality’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:nietzsche-ressentiment",
        labelZh: "怨恨",
        originalTerm: "Ressentiment",
        language: "fr",
        alternateTranslations: ["愤懑", "积怨"],
        definition:
          "受阻的敌意无法直接行动时，通过记忆、想象和价值反转获得补偿的反应性结构；它先设定邪恶敌人，再从对立面制造自己的善。",
        boundary:
          "不可把它当作羞辱受压迫者的心理标签，也不能据此推断强者必然高贵；判断一种批评是否反应性，必须分析其行动能力而非社会地位。",
        evidence: [
          {
            sourceId: "source:nietzsche-genealogy",
            locator: "Essay I §§7–11, especially §§10–11",
            support: "direct",
          },
          {
            sourceId: "source:sep-nietzsche",
            locator: "§2, ‘Critique of Religion and Morality’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:nietzsche-sovereign-individual",
        labelZh: "主权个体",
        originalTerm: "souveräne Individuum",
        language: "de",
        alternateTranslations: ["自主个体"],
        definition:
          "在尼采的浓缩形象中，能够长期组织自身力量、对未来作出承诺并承担其承诺的个体，其责任不主要依靠外在惩罚维持。",
        boundary:
          "这一形象在全书中的地位存在解释争议；不可直接扩写成尼采完整的自由意志理论，更不能将社会特权误认作自我主宰。",
        evidence: [
          {
            sourceId: "source:nietzsche-genealogy",
            locator: "Essay II §§1–3, especially §2",
            support: "direct",
          },
          {
            sourceId: "source:sep-nietzsche",
            locator:
              "§3.2.5, ‘Individuality, Autonomy, “Freedom of Spirit”’, and §4, ‘The Self and Self-fashioning’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:nietzsche-perspectivism",
        labelZh: "视角主义",
        originalTerm: "Perspektivismus",
        language: "de",
        alternateTranslations: ["透视主义"],
        definition:
          "认识总从具有需要、能力和历史位置的解释视角展开；更强的客观性来自调动并比较更多视角，而非假装彻底取消观看条件。",
        boundary:
          "它不是所有说法同样正确的相对主义，也不允许用个人感受替代证据；不同视角仍可按解释力、诚实度和对反证的承受力比较。",
        evidence: [
          {
            sourceId: "source:nietzsche-genealogy",
            locator: "Essay III §12",
            support: "direct",
          },
          {
            sourceId: "source:sep-nietzsche",
            locator: "§6.2, ‘Perspectivism’",
            support: "interpretive",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:nietzsche-origin-not-purpose",
        title: "为什么当前用途不能解释制度的起源",
        reconstructionStatus: "text-explicit",
        premises: [
          "一种实践在历史中可能被不同力量反复占用并赋予新的目的。",
          "因此，实践今天承担的功能不必是它最初产生时的原因。",
          "惩罚具有威慑、隔离、报复和制造记忆等多种可变用途，不能由单一现成功能倒推出统一起源。",
          "把现行用途投射回起点，会遮蔽功能转换背后的权力关系。",
        ],
        hiddenAssumption:
          "历史对象能够保持某种可识别连续性，同时其意义和用途发生实质变化。",
        conclusion:
          "解释道德实践必须区分其出现条件与后来用途，并追踪支配它的解释力量怎样改变。",
        strongestObjection:
          "如果功能可以无限变化，谱系叙述似乎难以确认同一对象，也容易用推测性的权力故事替代可验证的历史因果。",
        reply:
          "谱系应被当作需要文本与历史证据约束的解释方案；它揭示概念错误不等于任一具体起源故事已经获得证明。",
        evidence: [
          {
            sourceId: "source:nietzsche-genealogy",
            locator: "Essay II §§12–13",
            support: "direct",
          },
          {
            sourceId: "source:sep-nietzsche",
            locator: "§2, ‘Critique of Religion and Morality’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:nietzsche-promise-responsibility",
        title: "责任能力为何依赖被训练出来的记忆",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "作出承诺要求行动者能够把未来行为与现在决定稳定连接。",
          "这种跨时间稳定性需要一种不会轻易被新冲动抹去的行动记忆。",
          "历史共同体通过习俗、责任计算和残酷惩罚塑造了这种可预测性。",
          "当行动者能从自身组织能力而非即时强制维持承诺时，责任获得一种较自主的形式。",
        ],
        hiddenAssumption:
          "责任首先是一种跨时间的实践能力，而不是预先存在、完全独立于形成史的形而上属性。",
        conclusion:
          "能够负责的个体不是无历史的自由意志，而是既承载训练痕迹又能主动组织未来的行动者。",
        strongestObjection:
          "从残酷训练中形成的可靠自我可能只是把社会强制内化，并不能证明主权个体真的自由或值得赞许。",
        reply:
          "尼采的文本保留了这种紧张；合理重构只能把自主视作从训练条件中重新组织力量，而不能假定形成史被完全超越。",
        evidence: [
          {
            sourceId: "source:nietzsche-genealogy",
            locator: "Essay II §§1–3",
            support: "direct",
          },
          {
            sourceId: "source:sep-nietzsche",
            locator:
              "§3.2.5, ‘Individuality, Autonomy, “Freedom of Spirit”’, and §4, ‘The Self and Self-fashioning’",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "尼采反对传统道德，所以他的结论是强者可以随心所欲，弱者不值得同情。",
        correction:
          "他主要诊断价值怎样塑造生命与行动，而非签发伤害许可证。社会优势也不等于他所重视的力量；支配、依赖赞美和不能自我约束都可能显示反应性。",
      },
      {
        misreading: "谱系只要揭露一个价值出身不纯，就已经证明这个价值为假。",
        correction:
          "起源分析不会自动给出规范结论。尼采还要评价价值造成的心理与生命效果；当代使用者更必须分别提供历史证据和价值标准，避免发生学谬误。",
      },
      {
        misreading: "视角主义意味着没有事实，任何解释都只代表个人立场。",
        correction:
          "尼采反对无位置的绝对观看，却不取消解释间的优劣。调动多种视角、承受反证并识别自身需要，反而构成更严格的认识训练。",
      },
    ],
    works: [
      {
        id: "work:nietzsche-beyond-good-evil",
        titleZh: "善恶的彼岸",
        titleOriginal: "Jenseits von Gut und Böse",
        year: "1886",
        readingGuide:
          "把格言放回章节主题和全书策略中阅读，区分心理诊断、修辞挑衅与正面价值承诺；尤其留意自由精神、哲学家类型和权力解释之间的张力。",
      },
      {
        id: "work:nietzsche-genealogy-morality",
        titleZh: "论道德的谱系",
        titleOriginal: "Zur Genealogie der Moral",
        year: "1887",
        readingGuide:
          "三篇论文分别追踪善恶、罪责与禁欲理想。每读一节都标记历史主张、心理机制和规范评价，避免把叙事的震撼力直接当作证据。",
      },
    ],
    contemporaryApplication: {
      title: "诊断网络道德化，而不滑向犬儒主义",
      body:
        "当公共讨论迅速把对手塑造成邪恶类型时，可以追问：这一判断是否指向可改变的伤害与制度，还是靠持续否定敌人维持群体身份？行动者是否能提出正面目标、承担自身标准并允许证据修正？谱系分析能拆解羞耻、责罚和流量激励的结合，也能帮助个人辨认所谓自律究竟在增强能力，还是在执行内化的惩罚。",
      boundary:
        "不可用怨恨标签取消受害者证词，也不可把一切道德诉求还原为权力欲。对价值的心理诊断需要证据，并且不能替代关于伤害、权利、平等和制度责任的独立论证。",
    },
    sourceIds: ["source:nietzsche-genealogy", "source:sep-nietzsche"],
    editorial: {
      status: "reviewed",
      scope:
        "以《道德谱系》重构价值批判、怨恨、承诺责任和禁欲理想，并用成熟期著作背景限定自由精神与视角主义。",
      revision: 1,
    },
  },
  {
    id: "philosopher:sartre",
    slug: "sartre",
    nameZh: "让-保罗·萨特",
    nameEn: "Jean-Paul Sartre",
    life: {
      display: "1905–1980",
      born: 1905,
      died: 1980,
    },
    era: "twentieth-century",
    coverageLevel: "deep",
    traditions: ["存在主义", "现象学", "存在主义马克思主义"],
    questionIds: [
      "question:freedom",
      "question:self",
      "question:good-life",
      "question:justice",
    ],
    coreQuestion:
      "当身体、过去、社会身份和压迫处境都不是由我选择时，我仍在哪种意义上必须决定它们对我的行动意味着什么，并为这种决定负责？",
    oneSentence:
      "萨特把意识理解为不断超出既成事实的活动，因此人无法成为一件固定之物；自由总在具体处境中实行，并伴随逃避自由的坏信念和来自他人目光的冲突。",
    whyItMatters:
      "他的哲学能拆穿‘我就是这种人’‘规则让我别无选择’等自我封闭，却也提醒我们自由不是乐观口号：人不能选择所有条件，仍要在条件中行动，并需面对自己如何延续或改变共同处境。",
    historicalContext:
      "萨特的思想形成于胡塞尔现象学、海德格尔存在论、黑格尔承认问题和两次世界大战的交汇处。《存在与虚无》写于德占法国时期，以意识、否定和处境分析自由；战后他参与反殖民与左翼政治，后来在《辩证理性批判》中更系统地处理匮乏、群体和历史结构。这一发展使早期自由论不能被孤立成不顾压迫的个人主义。",
    chapters: [
      {
        title: "意识不是一个装满性质的东西",
        body:
          "萨特区分自在存在与自为存在。桌子只是它所是，而意识总是关于某物的意识，并能与眼前事实拉开距离：我可以把缺席者经验为不在场，把当前角色理解为尚未穷尽自己。这个否定能力不是大脑中的神秘实体，而是意识活动的结构。正因为我不能完全凝固成一个既定对象，计划、拒绝和重新解释才成为可能。",
      },
      {
        title: "坏信念：怎样把自己变成借口",
        body:
          "坏信念不是普通说谎，因为行动者并非一边完整知道真相、一边向另一个自己隐瞒。它利用人的双重结构：我们既有不可否认的事实性，又总能超越事实、投向可能。当人只承认其中一面，例如把职业角色当作全部本质，或假装过去和身体毫无约束，就在逃避这种张力。坏信念是一种脆弱但可维持的自我组织方式。",
      },
      {
        title: "处境中的自由，不是对结果的全能控制",
        body:
          "出生、身体、过去、社会位置和他人反应构成事实性，我不能把它们凭意志取消；但一个障碍只有相对于计划才显示为何种障碍，行动又会赋予既定条件具体意义。萨特所谓自由不是选择遭遇压迫，也不保证行动成功，而是行动者无法免除对目标、理由和回应方式的参与。责任因而需要与实际能力、风险和集体条件一起分析。",
      },
      {
        title: "他人的目光与共同世界",
        body:
          "当我意识到自己正被他人看见，我不仅看见另一个对象，还经验到自己成为对方世界中的对象。羞耻揭示这种被评价的暴露，也让唯我论无法维持。人与人的关系因此可能滑向互相固定和控制，但他人同样是自由主体。萨特早期强调冲突，后期则更关注物质匮乏、制度和共同实践如何组织个人自由。",
      },
    ],
    claims: [
      {
        id: "claim:sartre-consciousness-negation",
        title: "意识能够否定既成事实并投向可能",
        statement:
          "意识不是具有固定性质的实体，而是在指向世界时与既定存在拉开距离；这种否定结构使项目、选择和意义生成成为可能。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:sartre-being-nothingness",
            locator: "Part One, ch. 1, §§IV–V; Part Two, ch. 1, §I",
            support: "direct",
          },
          {
            sourceId: "source:sep-sartre",
            locator: "§4.1, ‘Negation and Freedom’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:sartre-freedom-situated",
        title: "自由只能通过处境中的行动实现",
        statement:
          "事实条件限制可行路径却不会独自决定其行动意义；自由存在于行动者以项目组织条件并实际行动，而不是抽象愿望或结果全能。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:sartre-being-nothingness",
            locator:
              "Part Four, ch. 1, §I ‘Freedom: The First Condition of Action’ and §II ‘Freedom and Facticity: The Situation’",
            support: "direct",
          },
          {
            sourceId: "source:sep-sartre",
            locator: "§4.1, ‘Negation and Freedom’, discussion of situated freedom",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:sartre-other-reveals-objectivity",
        title: "他人的目光揭示我无法垄断自己的社会意义",
        statement:
          "被他人看见的经验使我发现自己也作为对象存在于另一个主体的世界中；自我理解因此包含一种无法由独白完全控制的外部维度。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:sartre-being-nothingness",
            locator: "Part Three, ch. 1, §IV ‘The Look’",
            support: "direct",
          },
          {
            sourceId: "source:sep-sartre",
            locator: "§4.3, ‘The Look, Shame and Intersubjectivity’",
            support: "interpretive",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:sartre-being-for-itself",
        labelZh: "自为存在",
        originalTerm: "être-pour-soi",
        language: "fr",
        alternateTranslations: ["为自身的存在"],
        definition:
          "意识的存在方式：它通过指向并否定既定存在而与自身保持距离，无法像物一样完全等同于一组固定性质，并持续投向尚未实现的可能。",
        boundary:
          "自为不是灵魂实体，也不是不受身体与世界影响的纯粹意志；它描述意识活动的非同一结构，而非宣称人拥有无限能力。",
        evidence: [
          {
            sourceId: "source:sartre-being-nothingness",
            locator: "Part Two, ch. 1, §I ‘Presence to Self’",
            support: "direct",
          },
          {
            sourceId: "source:sep-sartre",
            locator: "§4.1, ‘Negation and Freedom’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:sartre-facticity-transcendence",
        labelZh: "事实性与超越",
        originalTerm: "facticité et transcendance",
        language: "fr",
        alternateTranslations: ["既成性与超越性"],
        definition:
          "人的两种不可分割维度：身体、过去、位置等已经如此的条件构成事实性，面向可能并以计划赋予条件意义的运动构成超越。",
        boundary:
          "两者不是身体与心灵两种实体，也不能任选一边；抹去事实性会虚构全能，把人还原为事实则会取消其开放的行动可能。",
        evidence: [
          {
            sourceId: "source:sartre-being-nothingness",
            locator:
              "Part Two, ch. 1, §II ‘The Facticity of the For-itself’; Part Four, ch. 1, §II ‘Freedom and Facticity: The Situation’",
            support: "direct",
          },
          {
            sourceId: "source:sep-sartre",
            locator: "§4.1 and §4.2, discussion of facticity, transcendence, and situation",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:sartre-bad-faith",
        labelZh: "坏信念",
        originalTerm: "mauvaise foi",
        language: "fr",
        alternateTranslations: ["自欺", "不诚实信念"],
        definition:
          "意识为逃避自身既是事实又超出事实的结构，而把自己固定成一种东西或假装完全无条件的自我组织；它不是简单的认知错误。",
        boundary:
          "不可把一切错误选择都叫坏信念，也不能假定行动者心中藏着完整真相；分析重点是其行为怎样系统地维持矛盾自我描述。",
        evidence: [
          {
            sourceId: "source:sartre-being-nothingness",
            locator: "Part One, ch. 2, §§I–III",
            support: "direct",
          },
          {
            sourceId: "source:sep-sartre",
            locator: "§4.2, ‘Bad Faith and the Critique of Freudian Psychoanalysis’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:sartre-look",
        labelZh: "目光",
        originalTerm: "le regard",
        language: "fr",
        alternateTranslations: ["凝视"],
        definition:
          "我遭遇他人主体性的一种结构：他人的注视使我经验到自己在其世界中成为可评价的对象，并揭示自我存在具有不可完全控制的外部面。",
        boundary:
          "目光不限于眼睛实际观看，也不表示所有社会关系必然只有压迫；它首先分析主体间冲突的基本可能，而非穷尽合作与承认。",
        evidence: [
          {
            sourceId: "source:sartre-being-nothingness",
            locator: "Part Three, ch. 1, §IV ‘The Look’",
            support: "direct",
          },
          {
            sourceId: "source:sep-sartre",
            locator: "§4.3, ‘The Look, Shame and Intersubjectivity’",
            support: "interpretive",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:sartre-negation-freedom",
        title: "从否定结构到处境自由",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "行动要求把当前状态理解为尚未满足，并以一个可能状态作为目标。",
          "仅仅如此存在的事实不能自行产生这种缺失与目标的规范差距。",
          "意识能够否定当前给定，并依据项目组织动机、障碍和行动意义。",
          "这种自由只能在身体、过去、社会条件和实际行动构成的处境中存在。",
        ],
        hiddenAssumption:
          "理由与目标不是从外部原因直接读取的对象，而依赖行动者对处境的实践性组织。",
        conclusion:
          "自由是意识在处境中投向可能并付诸行动的结构，而不是脱离世界的任性或对结果的全能。",
        strongestObjection:
          "如果障碍意义依赖项目，这种理论可能低估贫困、种族主义、残障和暴力对可行选择的实质压缩，并把失败责任推回受压迫者。",
        reply:
          "处境自由应区分意义参与、行动能力与结果控制；萨特后期对匮乏和集体结构的分析也表明，承认自由不等于否认不平等约束。",
        evidence: [
          {
            sourceId: "source:sartre-being-nothingness",
            locator:
              "Part One, ch. 1, §§IV–V; Part Four, ch. 1, §§I–II",
            support: "direct",
          },
          {
            sourceId: "source:sep-sartre",
            locator: "§4.1, ‘Negation and Freedom’, especially situated freedom",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:sartre-bad-faith-possible",
        title: "自欺如何在同一个意识中成为可能",
        reconstructionStatus: "editorial-teaching-reconstruction",
        premises: [
          "普通说谎通常要求说谎者知道一个判断为假，并向另一人遮蔽这一点。",
          "若把坏信念设想成心灵内部两个完全隔离的主体，就只是把问题向内复制。",
          "人既是已经形成的事实，又通过可能和项目超出这些事实。",
          "意识可以选择性地强调一端并背景化另一端，从而以行为维持对自身结构的逃避。",
        ],
        hiddenAssumption:
          "意识对自身不是对象式的完整透明知识，因此无需一个全知内在说谎者才能维持逃避。",
        conclusion:
          "坏信念不是心灵分区之间的秘密欺骗，而是人错误处理事实性与超越性张力的整体生活方式。",
        strongestObjection:
          "这种描述可能把无意识心理机制过度道德化，并在没有可操作判准时，把任何不一致都解释为逃避责任。",
        reply:
          "判断坏信念应依靠持续的行为模式、可用信息和处境证据，并保留无意识、创伤及认知限制等竞争解释。",
        evidence: [
          {
            sourceId: "source:sartre-being-nothingness",
            locator: "Part One, ch. 2, §§I–III",
            support: "direct",
          },
          {
            sourceId: "source:sep-sartre",
            locator: "§4.2, ‘Bad Faith and the Critique of Freudian Psychoanalysis’",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "萨特说人绝对自由，因此任何人无论遭遇什么都能做任何事，失败只能怪自己。",
        correction:
          "他的本体论自由不是能力、资源或成功保证。事实性与处境真实限制行动；负责任的应用必须分析压迫如何缩减选择、提高代价并需要集体改变。",
      },
      {
        misreading: "既然人没有固定本质，我们可以随意宣布自己是谁，身份完全由主观感觉决定。",
        correction:
          "项目必须通过身体化行动进入共同世界，并受到过去、他人和结果检验。萨特反对把人凝固成属性，也反对用纯愿望逃避事实性。",
      },
      {
        misreading: "他人即地狱意味着所有关系本质上都是敌对的，真正自由只能远离别人。",
        correction:
          "目光分析揭示被对象化和互相控制的可能，却不构成对全部社会关系的完整结论。萨特后期对群体实践的研究正试图解释共同自由如何可能。",
      },
    ],
    works: [
      {
        id: "work:sartre-being-nothingness",
        titleZh: "存在与虚无",
        titleOriginal: "L'Être et le Néant",
        year: "1943",
        readingGuide:
          "先掌握自在、自为、否定和事实性的结构，再进入坏信念、目光与自由章节；用同一现实处境反复测试概念，避免把本体论自由误读成现实全能。",
      },
      {
        id: "work:sartre-critique-dialectical-reason",
        titleZh: "辩证理性批判",
        titleOriginal: "Critique de la raison dialectique",
        year: "1960",
        readingGuide:
          "将它作为早期自由论的历史社会扩展，重点跟踪物质匮乏、惰性实践、系列和融合群体，观察个人项目如何被集体结构放大或冻结。",
      },
    ],
    contemporaryApplication: {
      title: "拒绝被算法画像固定，同时承认真实约束",
      body:
        "当招聘、推荐和信用系统把过往行为压缩成稳定类型时，萨特提醒我们：描述可能影响机会，却不能穷尽行动者未来。个人可以检查自己是否借画像逃避行动，机构则应提供解释、申诉和修正渠道，避免预测变成自我实现的命运。分析还要记录谁承担改变成本，以及集体规则怎样扩大或封闭实际可能。",
      boundary:
        "不能用‘你仍可选择态度’淡化歧视、疾病和贫困，也不能把心理创伤简单指认为坏信念。自由分析必须与资源、能力、照护和制度责任的经验研究并行。",
    },
    sourceIds: ["source:sartre-being-nothingness", "source:sep-sartre"],
    editorial: {
      status: "reviewed",
      scope:
        "以《存在与虚无》的意识、坏信念、目光和处境自由为核心，并以晚期历史社会转向校正孤立个人主义式阅读。",
      revision: 1,
    },
  },
  {
    id: "philosopher:arendt",
    slug: "arendt",
    nameZh: "汉娜·阿伦特",
    nameEn: "Hannah Arendt",
    life: {
      display: "1906–1975",
      born: 1906,
      died: 1975,
    },
    era: "twentieth-century",
    coverageLevel: "deep",
    traditions: ["政治现象学", "共和主义", "公共领域理论"],
    questionIds: [
      "question:freedom",
      "question:justice",
      "question:self",
      "question:good-life",
    ],
    coreQuestion:
      "自由如何不只是内心意志或私人选择，而是在多元的人共同说话、发起行动并维持公共世界时成为可见的政治现实？",
    oneSentence:
      "阿伦特把自由定位在复数的人之间：行动者以言说和行动开启不可预定的新过程，又用承诺与宽恕回应共同世界中的不可预测和不可逆。",
    whyItMatters:
      "她让我们看到，拥有私人选择并不等于拥有政治自由；若没有让差异者共同出现、争论、组织和留下记忆的公共空间，人就难以作为独特的行动者显现，制度也会失去活的公共力量。",
    historicalContext:
      "阿伦特作为德国犹太人经历纳粹上台、流亡、无国籍与赴美生活。她从极权主义摧毁共同世界的经验出发，重新区分劳动、工作与行动，并反思现代社会如何把公共政治压缩为经济管理。《人的境况》既借鉴古希腊城邦经验，也必须因其理想化城邦、低估排除与再生产劳动而受到女性主义、社会史和后殖民批评。",
    chapters: [
      {
        title: "劳动、工作、行动：三种活动不能互相替代",
        body:
          "劳动回应生命循环中的需要，产物很快被消费；工作制造相对持久的人工世界；行动则直接发生在人与人之间，通过言说和举动开启关系过程。三分法不是给职业贴固定标签，而是辨认活动的条件与风险。若一切都按生产和效率衡量，公共行动会被误当作制造可控结果的技术，照护和维生劳动也可能继续被隐形化。",
      },
      {
        title: "自由发生在复数的人之间",
        body:
          "阿伦特不把政治自由首先理解为内心主权，而理解为开始某件新事的能力在公共空间中的实现。每个人与他人平等到足以互相理解，又独特到需要通过言说显明自己是谁。多元性因此不是等待克服的意见噪声，而是行动的基本条件。没有他人回应与见证，私人意愿无法独自构成这种公共自由。",
      },
      {
        title: "行动为何无法像产品一样由作者控制",
        body:
          "行动一旦进入关系网络，其他人会回应、改写并继续它，后果超出发起者意图；已经发生的行动也不能像失败产品那样回收。正因这种不可预测与不可逆，自由既不是主权也不是随意。阿伦特把承诺理解为在未来不确定中建立有限可靠性，把宽恕理解为解除过去行动对行动者的永久捆绑。",
      },
      {
        title: "公共空间与权力来自共同持续行动",
        body:
          "公共空间不只是一座议会建筑，而在人们彼此出现、言说和行动时生成。权力也不同于暴力：它依赖人们协调行动并持续支持共同实践，一旦群体解散就可能消失。制度的任务不是替代行动，而是为参与、记忆和再开始提供相对持久的场所；没有制度承载的自发行动同样容易转瞬即逝或排斥弱势者。",
      },
    ],
    claims: [
      {
        id: "claim:arendt-freedom-public-action",
        title: "政治自由在共同的行动与言说中实现",
        statement:
          "自由不是孤立意志的内在属性，而是在多元者能够彼此出现、发起过程并参与共同事务时获得现实性的公共经验。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:arendt-human-condition",
            locator: "ch. I §1; ch. V §§24–28",
            support: "direct",
          },
          {
            sourceId: "source:sep-arendt",
            locator: "§4.3, ‘Freedom, Natality and Plurality’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:arendt-action-discloses-who",
        title: "行动与言说显现行动者是谁",
        statement:
          "行动不只追求外部目标，也在他人面前显露一个不可由属性清单替代的行动者；其意义最终进入共同叙事而非由本人完全控制。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:arendt-human-condition",
            locator: "ch. V §§24–26",
            support: "direct",
          },
          {
            sourceId: "source:sep-arendt",
            locator: "§4.4, ‘Action, Narrative, and Remembrance’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:arendt-power-acting-together",
        title: "权力产生于共同行动而非暴力占有",
        statement:
          "政治权力依赖人们协调行动与持续支持，不能像物品一样储存在个人手中；暴力可以摧毁权力，却不能长期替代共同认可。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:arendt-human-condition",
            locator: "ch. V §28",
            support: "direct",
          },
          {
            sourceId: "source:sep-arendt",
            locator: "§4.5, ‘Action and the Space of Appearance’, and §4.6, ‘Action and Power’",
            support: "interpretive",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:arendt-vita-activa",
        labelZh: "积极生活",
        originalTerm: "vita activa",
        language: "la",
        alternateTranslations: ["行动生活", "实践生活"],
        definition:
          "由劳动、工作和行动三类基本活动组成的人类活动生活；三者分别关联生命维持、人工世界的持久性以及多元者之间的公共开端。",
        boundary:
          "这不是按职业给人分类的社会学表格，也不是说行动比维生劳动更有道德价值；它是分析不同活动条件及其混淆后果的框架。",
        evidence: [
          {
            sourceId: "source:arendt-human-condition",
            locator: "Prologue; ch. I §§1–2; chs. III–V",
            support: "direct",
          },
          {
            sourceId: "source:sep-arendt",
            locator: "§4.2, ‘The Vita Activa: Labor, Work and Action’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:arendt-plurality-natality",
        labelZh: "多元性与诞生性",
        originalTerm: "plurality and natality",
        language: "en",
        alternateTranslations: ["复数性与新生性", "复多性与诞生性"],
        definition:
          "多元性指人们既可彼此理解又各自独特；诞生性指每个来到世界的人都具有发起新过程的能力，二者共同构成行动与自由的条件。",
        boundary:
          "诞生性不是生物生育崇拜，多元性也不是简单统计差异；只有当差异者拥有实际出现、说话和组织的条件时，它们才具有政治意义。",
        evidence: [
          {
            sourceId: "source:arendt-human-condition",
            locator: "ch. I §§1 and 5; ch. V §§24–27",
            support: "direct",
          },
          {
            sourceId: "source:sep-arendt",
            locator: "§4.3, ‘Freedom, Natality and Plurality’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:arendt-space-appearance",
        labelZh: "显现空间",
        originalTerm: "space of appearance",
        language: "en",
        alternateTranslations: ["呈现空间", "出现的空间"],
        definition:
          "人们通过言说和共同行动彼此显现、形成公共现实的关系空间；它可在正式机构内外出现，并依赖参与者持续维系。",
        boundary:
          "它不是单纯的物理广场或媒体曝光，也不是任何聚集自动具有的公共性；恐惧、操纵与系统性噤声会破坏相互显现的条件。",
        evidence: [
          {
            sourceId: "source:arendt-human-condition",
            locator: "ch. V §28",
            support: "direct",
          },
          {
            sourceId: "source:sep-arendt",
            locator: "§4.5, ‘Action and the Space of Appearance’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:arendt-power",
        labelZh: "权力",
        originalTerm: "power",
        language: "en",
        alternateTranslations: ["共同力量"],
        definition:
          "人们协调行动时生成并由持续联合维持的政治能力；它不是个人拥有的固定资源，而是复数行动者之间脆弱、可更新的关系成就。",
        boundary:
          "不可把它与暴力、命令能力或行政容量直接等同；现实政治常把多者混合，阿伦特的区分是规范分析工具而非经验世界的纯类型。",
        evidence: [
          {
            sourceId: "source:arendt-human-condition",
            locator: "ch. V §28",
            support: "direct",
          },
          {
            sourceId: "source:sep-arendt",
            locator: "§4.6, ‘Action and Power’",
            support: "interpretive",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:arendt-freedom-needs-plurality",
        title: "为什么政治自由需要多元公共行动",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "政治自由意味着能够发起未被既有过程完全决定的新行动。",
          "行动者是谁以及行动意味着什么，只能通过他人的回应、见证和继续而显现。",
          "因此，孤立的内心意愿不能独自实现这种自由，它需要差异者共同出现的空间。",
          "多元性让行动既可被理解又不可被单一作者完全控制。",
        ],
        hiddenAssumption:
          "政治自由是一种世界中的公共成就，而不是仅凭内省就能完整拥有的意志属性。",
        conclusion:
          "自由只有在多元的人能够共同言说和行动时才获得政治现实性，并且必然包含不可预测性。",
        strongestObjection:
          "把自由优先放在公开行动中，可能贬低隐私、照护和生存劳动，也可能把无法安全公开出现的人排除在政治主体之外。",
        reply:
          "当代继承必须把物质保障、照护基础、可达性与免受报复纳入显现条件，而不能复制阿伦特对古典公共领域的理想化。",
        evidence: [
          {
            sourceId: "source:arendt-human-condition",
            locator: "ch. I §1; ch. V §§24–28",
            support: "direct",
          },
          {
            sourceId: "source:sep-arendt",
            locator:
              "§4.3, ‘Freedom, Natality and Plurality’, and §4.5, ‘Action and the Space of Appearance’",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:arendt-promise-forgiveness",
        title: "承诺与宽恕如何回应行动的脆弱性",
        reconstructionStatus: "text-explicit",
        premises: [
          "共同世界中的行动会引发他人继续参与的过程，因此后果不可完全预测。",
          "行动一旦发生便进入关系和记忆，行动者不能简单撤销其已经造成的影响。",
          "承诺在不确定未来中建立有限而局部的可靠岛屿。",
          "宽恕解除一次行动对行动者身份和未来可能的永久封闭。",
        ],
        hiddenAssumption:
          "人必须在持续关系中继续行动，而不能通过追求完全主权来消除行动本身的风险。",
        conclusion:
          "承诺与宽恕不是自由的限制，而是有限行动者维持共同自由所需的关系能力。",
        strongestObjection:
          "宽恕可能被强者要求受害者承担和解成本，承诺也可能固化不平等关系；某些伤害还需要审判、赔偿与制度改革。",
        reply:
          "阿伦特明确区分宽恕与免除一切后果；当代应用应坚持受害者自主，并让问责、修复和制度改变与重新开始互相配合。",
        evidence: [
          {
            sourceId: "source:arendt-human-condition",
            locator: "ch. V §§32–34, especially §§33–34",
            support: "direct",
          },
          {
            sourceId: "source:sep-arendt",
            locator: "§4.7, ‘The Unpredictability and Irreversibility of Action’",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "阿伦特认为政治就是公开表达意见，所以只要更多人发声就会产生自由和权力。",
        correction:
          "公开可见只是条件之一。行动还需要回应、协调、持久世界和实际参与能力；由流量驱动的孤立表达可能制造曝光，却未必形成共同行动的权力。",
      },
      {
        misreading: "她区分劳动、工作与行动，就是认为劳动和私人生活低等，只有政治精英的行动有价值。",
        correction:
          "三分法分析不同条件，不能直接变成价值等级；而且她对城邦边界与家务劳动的处理确有限制，当代应用必须说明公共自由依赖照护与物质再生产。",
      },
      {
        misreading: "恶的平庸性表示恶行普通、可以理解，因此加害者不需要承担责任。",
        correction:
          "这一概念关注不思考和判断失灵怎样与官僚服从结合，并不缩小罪行或取消法律责任。它也不能替代对意识形态、制度和主动恶意的分析。",
      },
    ],
    works: [
      {
        id: "work:arendt-origins-totalitarianism",
        titleZh: "极权主义的起源",
        titleOriginal: "The Origins of Totalitarianism",
        year: "1951",
        readingGuide:
          "分别处理反犹主义、帝国主义与极权统治，留意不同版本增补和论证层次；不要把复杂历史成因缩成一条必然道路，也不要将所有威权统称极权。",
      },
      {
        id: "work:arendt-human-condition",
        titleZh: "人的境况",
        titleOriginal: "The Human Condition",
        year: "1958",
        readingGuide:
          "以劳动、工作、行动三分法建立索引，再集中阅读第五章的多元性、显现空间、权力、宽恕与承诺，并同步记录古典城邦模型的排除边界。",
      },
    ],
    contemporaryApplication: {
      title: "设计真正能产生公共行动的数字空间",
      body:
        "评价一个线上社区或公民平台时，不只计算发帖量，还要问：不同者能否以相对平等身份出现，能否围绕共同对象形成持续行动，决定过程是否可见，发起者能否承担后果，群体又能否通过承诺建立连续性、通过修复机制允许重新开始。平台设计可以为共同记忆、协作提案和可追踪承诺提供结构，而非只奖励即时反应。",
      boundary:
        "公共出现必须建立在隐私、安全、照护时间、无障碍与物质条件上；匿名有时是进入公共性的保护而非逃避。不能浪漫化自发群众，也不能让宽恕替代正当程序和结构改革。",
    },
    sourceIds: ["source:arendt-human-condition", "source:sep-arendt"],
    editorial: {
      status: "reviewed",
      scope:
        "以《人的境况》的积极生活、行动、自由、显现空间与权力为主，连接极权经验和判断问题，并明确公共领域理论的排除边界。",
      revision: 1,
    },
  },
] satisfies Philosopher[];
