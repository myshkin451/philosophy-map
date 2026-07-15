import type { Philosopher } from "@/lib/domain/schema";

export const earlyModernAndEnlightenment = [
  {
    id: "philosopher:descartes",
    slug: "descartes",
    nameZh: "勒内·笛卡尔",
    nameEn: "René Descartes",
    life: { display: "1596–1650", born: 1596, died: 1650 },
    era: "early-modern",
    coverageLevel: "deep",
    traditions: ["理性主义", "近代奠基主义", "心身二元论"],
    questionIds: [
      "question:freedom",
      "question:knowledge",
      "question:self",
      "question:reality",
    ],
    coreQuestion:
      "当我们可能在信念上犯错、在身体上受制约时，什么仍能使判断与行动真正归属于自己？",
    oneSentence:
      "笛卡尔从不可怀疑的思维活动出发，把人的责任定位在有限知性与广阔意志的配合方式上：错误并非仅是被动遭遇，也是越过证据作判断的结果。",
    whyItMatters:
      "他把自由问题连接到知识规范：负责不是拥有无缘无故的选择，而是在证据不足时能够暂停同意，在理解清楚时依理由判断。这为现代的认知自主、信息判断与心身问题提供了一套仍可争论的结构。",
    historicalContext:
      "十七世纪的新科学正在用数学与机械因果改写自然图景，宗教战争与经院传统的权威同时受到挑战。笛卡尔试图为科学寻找不依赖旧权威的确定基础，又要说明一个受机械身体影响的心灵何以能够认识、判断并承担错误责任。《第一哲学沉思》因此不是孤立的怀疑游戏，而是其物理学、心灵理论和伦理计划的形而上学根基。",
    chapters: [
      {
        title: "怀疑不是终点，而是认知责任的训练",
        body:
          "方法怀疑暂时撤回对感官、梦境乃至数学推理的同意，目的不是宣布一切皆不可知，而是区分信念的心理吸引力与它是否获得充分根据。对自由问题而言，这个动作很关键：人并非只能被眼前印象推着走，还能够检查理由、延迟判断并重新安排注意。怀疑所训练的是对同意行为的管理，而不是把生活永久冻结在犹疑中。",
      },
      {
        title: "我思首先是一项活动",
        body:
          "在彻底欺骗的设想中，只要怀疑、受骗或思考正在发生，作为思维承担者的我便不能在这一刻被彻底取消。这个起点并未一次证明完整人格、记忆连续性或身体不存在；它首先确定的是思维活动及其主体在当下的不可否认性。自由由此获得最低限度的主体条件：判断必须能够归属于一个实行肯定、否定、怀疑和意愿的行动中心。",
      },
      {
        title: "错误发生在知性与意志的错位处",
        body:
          "知性只呈现有限的观念，意志却能对远超当前理解范围的命题作肯定或否定。笛卡尔把错误解释为两种能力配合失当：当所理解的内容尚不清楚，人仍贸然同意，便把可避免的判断失败带入世界。暂停判断因此不是怯懦，而是一种自由的规范性用法。责任不要求创造事实，只要求主体对自己如何回应所见理由具有某种管理能力。",
      },
      {
        title: "清楚地选择不等于脱离身体",
        body:
          "心灵与广延身体具有不同本质，并不意味着现实中的人只是寄居机器的幽灵。《第六沉思》同时强调心身结合，身体感觉以混杂方式告知需要与危险；后期激情理论更分析了身体状态如何牵动注意、欲望和行动。笛卡尔式自主因而不是消灭情感，而是让判断尽量由理解引导。其难题也由此出现：非广延心灵如何作用于受自然规律支配的身体，仍是该自由观最脆弱的形而上学环节。",
      },
    ],
    claims: [
      {
        id: "claim:descartes-doubt-regulates-assent",
        title: "方法怀疑重新分配同意",
        statement:
          "方法怀疑的积极功能是暂时扣留未经充分证明的信念，使主体能够把习惯性确信与有根据的判断区分开来。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation I, AT VII 17–23",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§3.1 How do our minds know?",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:descartes-cogito-performative-certainty",
        title: "我思的确定性依赖正在发生的思维",
        statement:
          "我思首先保证思维活动及其当下主体的存在，而不是直接证明关于人格、身体和外部世界的一整套厚重理论。",
        status: "editorial-synthesis",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation II, AT VII 24–28",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§3.1 How do our minds know?",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:descartes-error-misused-will",
        title: "错误来自意志越出理解边界",
        statement:
          "人的知性有限而意志适用范围广；在观念尚不清楚分明时仍作肯定或否定，是可归责的判断错误来源。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation IV, AT VII 56–62",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§3.2 The mark of truth and the circle",
            support: "contextual",
          },
        ],
      },
      {
        id: "claim:descartes-freedom-not-indifference",
        title: "自由不以无差别犹疑为最高形态",
        statement:
          "当清楚理解把意志有力地引向一方时，选择仍可以是自由的；缺乏理由的无差别状态反而表现出认识上的不足。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation IV, AT VII 57–58",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§6 Passions and Emotions",
            support: "contextual",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:methodical-doubt",
        labelZh: "方法怀疑",
        originalTerm: "dubitatio methodica",
        language: "Latin",
        alternateTranslations: ["方法论怀疑"],
        definition:
          "一种为寻找稳固知识基础而暂时撤回可疑信念的程序，逐层测试感官信念、梦境判断与推理原则能否抵抗最强怀疑。",
        boundary:
          "它是有限的研究方法，不等同于永久悬置一切判断，也不表示笛卡尔最终接受怀疑主义。",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation I, AT VII 17–23",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§3 A New Metaphysics and Epistemology",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:thinking-thing",
        labelZh: "思维之物",
        originalTerm: "res cogitans",
        language: "Latin",
        alternateTranslations: ["思维实体", "能思之物"],
        definition:
          "在第二沉思的最低限度发现中，以怀疑、理解、肯定、否定、意愿、想象和感觉等思维样态被认识的主体。",
        boundary:
          "这一概念不能未经后续论证就扩张为完整的人格理论，也不能单凭我思便推出身体绝不存在。",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation II, AT VII 27–29",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§3.3 The nature of reality",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:clear-distinct-perception",
        labelZh: "清楚分明的知觉",
        originalTerm: "clara et distincta perceptio",
        language: "Latin",
        alternateTranslations: ["清晰且判然的领会"],
        definition:
          "清楚指内容呈现于专注心灵，分明指其与其他内容得到精确区分；它构成笛卡尔判断真理时的核心认识规范。",
        boundary:
          "心理上的强烈确信不自动等于清楚分明，且该标准与上帝非欺骗性的论证关系构成著名的循环争议。",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation III, AT VII 35; Meditation IV, AT VII 59–60",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§3.2 The mark of truth and the circle",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:cartesian-free-choice",
        labelZh: "自由选择",
        originalTerm: "liberum arbitrium",
        language: "Latin",
        alternateTranslations: ["自由决断", "自由意志"],
        definition:
          "心灵实行肯定、否定、追求、回避或暂停判断的能力；其良好使用要求意志服从当前能够清楚把握的理由。",
        boundary:
          "它不以任意性为最高标准，也没有单凭《沉思》解决心灵选择如何引发身体运动的因果难题。",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation IV, AT VII 56–60",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§6 Passions and Emotions",
            support: "contextual",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:descartes-cogito",
        title: "从彻底怀疑到思维主体",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "即使一个欺骗者使我的全部对象性信念为假，怀疑或受骗这一思维活动仍正在发生。",
          "只要一次思维活动正在发生，就不能在同一时刻否认存在某个实行该活动的思维主体。",
        ],
        hiddenAssumption:
          "思维活动的发生至少要求一个当下主体，但并不预先规定这个主体具有身体或完整人格同一性。",
        conclusion:
          "每当我实行思维时，我至少作为思维者存在；这是后续知识重建的第一确定点。",
        strongestObjection:
          "从有思维发生是否只能推出存在思维，而不能推出一个具有实体地位的我，仍是从事件到主体的关键争议。",
        reply:
          "教学上应把即时主体的最低承诺与后来关于思维实体的形而上学论证分开，避免让结论超出当下证据。",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation II, AT VII 24–28",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§3.1 How do our minds know?",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:descartes-error-and-responsibility",
        title: "从能力错位到判断责任",
        reconstructionStatus: "text-explicit",
        premises: [
          "有限知性只能清楚呈现一部分可判断内容，而意志可以对更广范围的内容作同意或拒绝。",
          "当知性没有清楚分明地呈现结论时，主体仍有能力暂缓同意，而不必贸然肯定或否定。",
          "错误主要发生在意志越出知性所清楚把握的范围时，而非来自两种能力本身必然有缺陷。",
        ],
        conclusion:
          "至少一部分判断错误可归责于主体如何使用自由选择；遵循证据或暂停判断是更完善的用法。",
        strongestObjection:
          "如果主体的性格、注意与身体状态都由先行原因塑造，所谓能够暂停判断是否足以建立真正的最终责任并不清楚。",
        reply:
          "笛卡尔的论证首先建立的是认识论层面的可归责性；它并未完整解决自由行动与自然因果如何相容。",
        evidence: [
          {
            sourceId: "source:descartes-meditations",
            locator: "Meditation IV, AT VII 54–62",
            support: "direct",
          },
          {
            sourceId: "source:sep-descartes",
            locator: "§3.2 The mark of truth and the circle; §6 Passions and Emotions",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "我思是一个省略了大前提的普通三段论，所以只要质疑推理规则就能推翻它。",
        correction:
          "在《第二沉思》中，确定性首先来自思维正在实行时的自我证成，而不是从凡思维者皆存在这一外加大前提演绎出来；其后能否推出实体理论则另需论证。",
      },
      {
        misreading: "笛卡尔认为最自由的选择就是在两个选项间毫无理由地任意挑选。",
        correction:
          "《第四沉思》把无差别状态视为认识不足的低等级状态；清楚理解使意志倾向一方并不取消自由，反而能使选择更完善。",
      },
      {
        misreading: "心身二元论意味着身体、情绪和处境对人的选择完全无关。",
        correction:
          "笛卡尔区分心灵与身体的本质，却也坚持现实的人是心身结合体，并在激情理论中细致说明身体机制如何塑造感受和行动准备。",
      },
    ],
    works: [
      {
        id: "work:descartes-meditations",
        titleZh: "第一哲学沉思集",
        titleOriginal: "Meditationes de prima philosophia",
        year: "1641",
        readingGuide:
          "先追踪每一沉思撤回和恢复了哪些信念，再细读第二沉思的主体最低承诺与第四沉思的判断责任，避免把全书缩成一句我思故我在。",
      },
      {
        id: "work:descartes-passions",
        titleZh: "灵魂的激情",
        titleOriginal: "Les Passions de l'âme",
        year: "1649",
        readingGuide:
          "结合心身互动、激情的身体成因与慷慨德性阅读，可校正笛卡尔把人理解成纯粹无身体理性的刻板印象。",
      },
    ],
    contemporaryApplication: {
      title: "在信息过载中练习同意管理",
      body:
        "面对生成式内容、情绪化传播或投资判断，可以把相信拆成理解、核验、同意三个动作：列出目前真正清楚的证据，识别意志为何急于站队，并把暂停判断视为主动选择。这种训练不保证永不犯错，却能把可避免的轻率与不可避免的信息限制分开。",
      boundary:
        "清楚感可能是认知偏差，个体也未必有时间独立验证全部信息；笛卡尔方法必须与公共证据、可靠制度和对身体情境的认识结合，不能转化为孤立主体的无限自信。",
    },
    sourceIds: ["source:descartes-meditations", "source:sep-descartes"],
    editorial: {
      status: "reviewed",
      scope:
        "聚焦方法怀疑、思维主体、判断错误与自由选择的关系，并以心身结合标出该责任模型的适用边界。",
      revision: 1,
    },
  },
  {
    id: "philosopher:spinoza",
    slug: "spinoza",
    nameZh: "巴鲁赫·斯宾诺莎",
    nameEn: "Baruch Spinoza",
    life: { display: "1632–1677", born: 1632, died: 1677 },
    era: "early-modern",
    coverageLevel: "deep",
    traditions: ["理性主义", "自然主义", "一元论"],
    questionIds: [
      "question:freedom",
      "question:reality",
      "question:self",
      "question:good-life",
    ],
    coreQuestion:
      "如果人的欲望、信念和行动都处在自然的必然因果秩序中，自由还能表示什么，责任又应如何重构？",
    oneSentence:
      "斯宾诺莎否认脱离因果的自由意志，却把自由重建为一种能力：凭较充分的理解从自身本性行动，而不是被未理解的外因与激情来回牵引。",
    whyItMatters:
      "他迫使我们放弃自由等于无原因选择的直觉，转而追问行动来自怎样的原因、主体理解了多少、能否改变自身能力。这个框架尤其适合分析成瘾、情绪操控、社会条件与责任之间并非全有或全无的关系。",
    historicalContext:
      "斯宾诺莎在荷兰共和国的宗教冲突、商业扩张与新科学背景中写作，既继承笛卡尔对清晰论证和自然法则的重视，又拒绝心灵与身体、造物主与受造界的实体分裂。《伦理学》以几何次序从实体论推进到心灵、情感和自由生活，意在说明伦理转变必须建立在对自然必然性的理解上，而非诉诸超自然例外。",
    chapters: [
      {
        title: "只有一个自然秩序",
        body:
          "斯宾诺莎把神与自然理解为唯一无限实体，具体事物则是这一实体以确定方式表现的样态。没有一个站在自然之外、可以中断因果链的灵魂王国；人的心灵与身体是同一事物在思想与广延属性下的两种表达。自由问题因此不能靠给人开设因果豁免区来解决，而必须在同一必然秩序内部区分更主动与更被动的生活。",
      },
      {
        title: "自由意志的感觉为何会欺骗我们",
        body:
          "人意识到自己的欲望和决定，却通常不知道产生这些欲望和决定的原因，于是把原因无知误认成无原因。斯宾诺莎不是说选择体验虚构，而是说我们对选择的解释往往截断得太早。要理解一次冲动，必须追踪身体状态、记忆、关系和观念怎样共同构成它；认识越充分，越少需要用一个神秘的意志按钮填补因果空白。",
      },
      {
        title: "从激情到行动",
        body:
          "当某件事主要由外因决定，而我们只有片面观念时，心灵处在被动情感之中；当行为能通过自身本性的充分原因得到理解时，我们更接近行动。适当观念并非冷静旁观的知识标签，它会重新组织情感之间的力量关系，使人看见诱因、预期与依赖如何运作。自由不是摆脱一切影响，而是提高自己成为所做之事的充分原因的程度。",
      },
      {
        title: "责任从报应转向能力建设",
        body:
          "如果每个行为都有原因，基于终极自我创造的应得责罚便失去形而上学基础，但伦理和公共回应并未因此消失。理解原因可以支持预防、约束、教育和制度调整，也可以区分某人受强迫、无知或稳定品格驱动的不同程度。斯宾诺莎的自由人仍努力守信、与他人合作并建设共同能力；只是回应伤害的理由应来自未来的安全与改善，而不是因果例外的神话。",
      },
    ],
    claims: [
      {
        id: "claim:spinoza-universal-necessity",
        title: "自然中没有偶然的因果豁免",
        statement:
          "一切具体事物都由其他原因决定以特定方式存在和行动；偶然性更多反映我们知识的欠缺，而不是事物没有原因。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part I, prop. 28–29 and prop. 33 schol. 1",
            support: "direct",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.1 God or Nature",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:spinoza-denies-undetermined-will",
        title: "心灵没有绝对而不受决定的意志",
        statement:
          "个别意愿与其他观念一样有其原因；人之所以自认为绝对自由，常因意识到欲望却不知道决定欲望的原因。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part II, prop. 48–49; Part III, prop. 2 schol.",
            support: "direct",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.2 The Human Being; §2.4 Passion and Action",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:spinoza-freedom-through-adequacy",
        title: "自由是主动性的程度增长",
        statement:
          "人的自由不在于脱离必然性，而在于凭适当观念理解原因，使行动更多由自身本性而非未理解的外因来说明。",
        status: "editorial-synthesis",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part III, defs. 1–2; Part V, prop. 3 and prop. 10 schol.",
            support: "direct",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.4 Passion and Action; §2.5 Virtue and Happiness",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:spinoza-responsibility-reconstruction",
        title: "因果理解改变而不取消责任实践",
        statement:
          "在斯宾诺莎框架下，责任更适合被理解为识别原因、保护共同生活并增强行动能力的实践，而非证明行动者是自身的无因起点。",
        status: "editorial-synthesis",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part IV, prop. 35–37 and prop. 66–73",
            support: "interpretive",
            note: "由理性合作与自由人的生活规范推演责任实践，并非斯宾诺莎直接给出的现代刑责理论。",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.5 Virtue and Happiness; §3.2 The State",
            support: "contextual",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:god-or-nature",
        labelZh: "神即自然",
        originalTerm: "Deus sive Natura",
        language: "Latin",
        alternateTranslations: ["神或自然"],
        definition:
          "唯一无限实体及其必然展开；一切有限事物都作为样态处于这一自然秩序中，而非由一个具人格意志的超越造物者任意安排。",
        boundary:
          "它不能简单等同于自然万物总和或传统有神论，也不表示每个有限事物本身都是完整的神。",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part I, defs. 3–6; prop. 11, 14–15",
            support: "direct",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.1 God or Nature",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:spinozist-necessity",
        labelZh: "必然性",
        originalTerm: "necessitas",
        language: "Latin",
        alternateTranslations: ["因果必然性"],
        definition:
          "事物由神或自然的本性及确定原因而以特定方式存在和行动的秩序，排除同一条件下无理由的绝对偶然。",
        boundary:
          "必然性不等于外在宿命命令，也不意味着理解、教育和制度干预不会成为改变后续结果的新原因。",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part I, prop. 16, 28–29 and 33",
            support: "direct",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.1 God or Nature",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:conatus",
        labelZh: "自我持存努力",
        originalTerm: "conatus",
        language: "Latin",
        alternateTranslations: ["努力", "持存冲力"],
        definition:
          "每一事物依自身能力坚持存在并扩展其行动力量的基本趋向；在人具有意识时，它以欲望等形式表现。",
        boundary:
          "它不是一个与身体分离的小意志，也不必然等于自私逐利；人的能力可能通过理性合作而共同增强。",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part III, prop. 6–9 and prop. 9 schol.",
            support: "direct",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.4 Passion and Action",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:adequate-idea",
        labelZh: "适当观念",
        originalTerm: "idea adaequata",
        language: "Latin",
        alternateTranslations: ["充分观念", "恰当观念"],
        definition:
          "从心灵内部性质看具有真观念全部内在标志、并能通过充分原因把对象理解出来的观念，是主动情感与理性生活的认识条件。",
        boundary:
          "它不是主观确信或信息数量堆积；人作为有限样态不可能因此获得对每个具体因果链的全知。",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part II, def. 4; prop. 34–40; Part III, prop. 1",
            support: "direct",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.3 Knowledge; §2.4 Passion and Action",
            support: "interpretive",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:spinoza-against-absolute-free-will",
        title: "反对无决定的自由意志",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "每个有限样态的存在与行动都由其他确定原因所决定，不存在脱离自然秩序的有限实体。",
          "心灵中的个别意愿是观念性的样态，也需要由另一原因决定，而不能成为自身的绝对起点。",
          "意识到自己的欲望而不知道欲望的原因，只能解释自由感如何形成，不能证明欲望没有原因。",
        ],
        conclusion:
          "人不具有能够在完全相同条件下无因地选择相反行动的绝对自由意志。",
        strongestObjection:
          "从每个事件皆有原因，是否足以排除行动者以理由回应并对多个可能方案进行真实控制，取决于对决定与能动性的进一步分析。",
        reply:
          "斯宾诺莎会把这种控制重新描述为主体的理由、性格与理解成为行动的充分原因，而不把它安置在因果秩序之外。",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part I, prop. 28–29; Part II, prop. 48–49; Part III, prop. 2 schol.",
            support: "direct",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.1 God or Nature; §2.2 The Human Being",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:spinoza-understanding-liberates",
        title: "因果理解如何增加自由",
        reconstructionStatus: "editorial-teaching-reconstruction",
        premises: [
          "被动情感对应于我们只是其部分原因并且只有不充分观念的身心变化。",
          "当我们对一种情感形成适当观念时，它不再以同样方式仅作为被动情感支配心灵。",
          "能从自身本性与适当观念得到较充分解释的行为，比由未理解外因支配的行为具有更高主动性。",
        ],
        hiddenAssumption:
          "自由可以有程度，并以因果自我理解和行动能力衡量，而不必被定义为绝对的可另行其是。",
        conclusion:
          "认识情感的原因、关系与规律能够改变情感配置，使人获得更高程度的主动性和自由。",
        strongestObjection:
          "知道某种成瘾或恐惧的原因经常不足以改变它，因而把理解直接等同于解放可能高估理智的实际力量。",
        reply:
          "斯宾诺莎的充分理解涉及身体与情感能力的重新组织，不只是获得一个标签；现实应用仍需环境支持、练习与共同制度。",
        evidence: [
          {
            sourceId: "source:spinoza-ethics",
            locator: "Part III, defs. 1–3 and prop. 1; Part V, prop. 3, 10 and 20",
            support: "direct",
          },
          {
            sourceId: "source:sep-spinoza",
            locator: "§2.4 Passion and Action; §2.5 Virtue and Happiness",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "既然一切都是必然的，斯宾诺莎主张人应当消极认命，任何努力都不会改变结果。",
        correction:
          "努力、理解、训练和制度干预本身就是自然中的真实原因；必然论否定无因跳跃，却不否定不同原因会产生不同结果，更不取消扩大行动能力的伦理任务。",
      },
      {
        misreading: "否认绝对自由意志等于取消一切责任，所以伤害行为只能听之任之。",
        correction:
          "斯宾诺莎仍区分主动与被动、理性与受役，并重视公共安全与合作。改变的是责罚理由：从报复终极自因者转向理解、约束和重塑真实原因。",
      },
      {
        misreading: "神即自然只是把传统人格神换了一个自然的名字，其他教义保持不变。",
        correction:
          "其实体论取消了一个在世界之外按目的作选择的造物主，也否定自然为了人类利益安排万物；这是一场结构性改造而非术语替换。",
      },
    ],
    works: [
      {
        id: "work:spinoza-ethics",
        titleZh: "伦理学",
        titleOriginal: "Ethica ordine geometrico demonstrata",
        year: "1677",
        readingGuide:
          "不要跳过前两部形而上学直接摘取生活格言；沿实体、心身、情感、受役和理智力量的次序阅读，才能看见自由观为何依赖整个系统。",
      },
      {
        id: "work:spinoza-theological-political-treatise",
        titleZh: "神学政治论",
        titleOriginal: "Tractatus Theologico-Politicus",
        year: "1670",
        readingGuide:
          "把经文解释、思想自由与国家目的连在一起阅读，可见斯宾诺莎的自由不只是一种内在心境，也具有制度与公共理性的维度。",
      },
    ],
    contemporaryApplication: {
      title: "为成瘾与操控绘制真实因果图",
      body:
        "面对短视频沉迷、愤怒循环或消费冲动，可以把一次失败选择拆成身体疲劳、奖励机制、社交压力、错误预期与平台设计等原因，再寻找能改变因果结构的杠杆。这样既不把人骂成意志薄弱，也不把人当作完全无能，而是用可理解、可干预的主动性程度来制定改变计划。",
      boundary:
        "因果解释不能自动成为免责证明，也不能让机构以懂得用户为名实施更精密的操纵。对责任程度、正当约束和资源分配的判断仍需要独立的法律与政治原则。",
    },
    sourceIds: ["source:spinoza-ethics", "source:sep-spinoza"],
    editorial: {
      status: "reviewed",
      scope:
        "以实体一元论、必然性、情感理论和适当观念重构自由及责任，现代刑责含义明确标为编辑性推演。",
      revision: 1,
    },
  },
  {
    id: "philosopher:hume",
    slug: "hume",
    nameZh: "大卫·休谟",
    nameEn: "David Hume",
    life: { display: "1711–1776", born: 1711, died: 1776 },
    era: "enlightenment",
    coverageLevel: "deep",
    traditions: ["经验主义", "自然主义", "相容论"],
    questionIds: [
      "question:freedom",
      "question:knowledge",
      "question:self",
      "question:good-life",
    ],
    coreQuestion:
      "如果我们所能认识的必然联系只是经验中的规律与心灵推断，可预测、有动机的行动为什么仍能属于行动者并接受评价？",
    oneSentence:
      "休谟把自由从无原因选择改写为依自己的意愿行动的能力，并论证稳定的动机与性格因果不仅不取消责任，反而是归责能够成立的条件。",
    whyItMatters:
      "他的相容论直接击中算法预测时代的焦虑：行为可解释或可预测不等于受到强迫。与此同时，他要求我们把自由受损定位在真实障碍、胁迫和能力缺失上，并把责任放回人类情感与共同评价实践。",
    historicalContext:
      "十八世纪英国经验论、新兴实验科学与关于宗教和道德基础的争论构成休谟的背景。他反对从纯粹概念推演世界的必然结构，转而研究人类心灵实际怎样形成因果信念、行动动机和道德评价。《人类理解研究》第八节用这种经验主义方法处理自由与必然之争，试图说明争论很大程度源于双方对术语的含混使用。",
    chapters: [
      {
        title: "我们经验到的是规律，不是神秘纽带",
        body:
          "观察单一事件时，我们看见一件事跟随另一件事，却看不见某种迫使结果发生的隐藏力量。重复经验形成恒常结合，也使心灵从原因习惯性地期待结果。休谟因此以对象间的规律结合和心灵的推断来说明我们实际拥有的必然性观念。这个认识论降格十分重要：自然决定不再意味着洞见宇宙内部的形而上锁链。",
      },
      {
        title: "自由排除强迫，而不排除原因",
        body:
          "休谟把行动自由界定为：一个人若愿意行动便能行动，若愿意不行动便能不行动。被锁住、被威胁到无法依意愿行动或缺乏相关能力会损害自由；欲望、理由与性格导致行动本身则不会。这个定义关注反事实能力和外在约束，使自由成为可以观察、比较与制度保护的实践条件，而不是不可检验的因果断裂。",
      },
      {
        title: "没有性格联系，责任反而失去对象",
        body:
          "赞扬与责备通常针对行动所显露的较稳定品质：残酷行为之所以可责，不只是因为身体运动造成后果，也因为它使我们推断行动者的动机和品格。若一次行为与人的意愿、性格和理由毫无规律联系，只是随机落下的事件，它便更难归属于这个人。必然性在这里不是责任的敌人，而是从行为追溯行动者的桥梁。",
      },
      {
        title: "理性提供事实，情感使事实具有道德重量",
        body:
          "理性能够发现因果、后果和情境，却不能仅凭这些事实产生最终的赞许或谴责。道德评价依赖人类对幸福、伤害、可亲品质和社会效用的情感反应，并通过同情和共同观点修正私人偏爱。责任因此既不是宇宙刻写的纯理性标签，也不是瞬间情绪发泄，而是人类共同生活中经校正的评价实践。",
      },
    ],
    claims: [
      {
        id: "claim:hume-necessity-regularity-inference",
        title: "必然性落实为恒常结合与推断",
        statement:
          "我们关于因果必然的可用观念来自相似事件的恒常结合以及心灵由一个事件过渡到另一个事件的习惯性推断。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §7.2, pars. 28–29 (SBN 74–77)",
            support: "direct",
          },
          {
            sourceId: "source:sep-hume",
            locator: "§2 The Passions and the Will",
            support: "contextual",
          },
        ],
      },
      {
        id: "claim:hume-liberty-as-acting-on-will",
        title: "自由是依意愿行动的能力",
        statement:
          "自由并不要求行动没有原因，而要求行动者在愿意做或不做时具有相应行动能力，没有被外部障碍直接阻断。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §8.1, par. 23 (SBN 95)",
            support: "direct",
          },
          {
            sourceId: "source:sep-hume",
            locator: "§2 The Passions and the Will",
            support: "contextual",
          },
        ],
      },
      {
        id: "claim:hume-necessity-enables-attribution",
        title: "规律联系使行动能够归属于品格",
        statement:
          "道德归责需要行动与动机、性格之间存在足够稳定的联系；若行动完全随机而不显露行动者，赞扬和责备便找不到对象。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §8.2, pars. 28–31 (SBN 97–99)",
            support: "direct",
          },
          {
            sourceId: "source:sep-hume",
            locator: "§2 The Passions and the Will; §3 The Influencing Motives of the Will",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:hume-morality-needs-sentiment",
        title: "事实推理不足以单独产生道德评价",
        statement:
          "理性帮助我们认识事实与后果，但德性和恶行的最终区分依赖经同情与共同观点校正的赞许和反感。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:sep-hume",
            locator: "§4 Ethical Anti-rationalism; §7 Sympathy; §8 The Common Point of View",
            support: "interpretive",
          },
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §8.2, pars. 31–36 (SBN 99–103)",
            support: "contextual",
            note: "此处支持责任与人类情感实践的联系；完整道德情感论主要见休谟的其他伦理著作。",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:humean-necessity",
        labelZh: "休谟式必然性",
        originalTerm: "necessity",
        language: "English",
        alternateTranslations: ["规律性必然", "因果必然"],
        definition:
          "由相似对象间的恒常结合与心灵从一个对象推断另一个对象的过渡构成的经验概念，可同样应用于自然事件和人类行动。",
        boundary:
          "它不声称直接把握对象内部不可见的形而上强制力，也绝不把事件降为彼此毫无规律的偶然序列。",
        evidence: [
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §7.2, pars. 28–29 (SBN 74–77); §8.1, pars. 4–7 (SBN 82–84)",
            support: "direct",
          },
          {
            sourceId: "source:sep-hume",
            locator: "§2 The Passions and the Will",
            support: "contextual",
          },
        ],
      },
      {
        id: "concept:humean-liberty",
        labelZh: "自发行动的自由",
        originalTerm: "liberty of spontaneity",
        language: "English",
        alternateTranslations: ["行动自由", "自发性自由"],
        definition:
          "行动者能够按照自己的意愿行动或不行动、未受监禁等外在障碍阻断的能力，是休谟认为人人能够合理要求的自由。",
        boundary:
          "它不等于所有欲望都真实代表深层自我；成瘾、操纵、能力缺失等案例会要求比简单外部障碍更精细的扩展分析。",
        evidence: [
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §8.1, par. 23 (SBN 95)",
            support: "direct",
          },
          {
            sourceId: "source:sep-hume",
            locator: "§2 The Passions and the Will",
            support: "contextual",
          },
        ],
      },
      {
        id: "concept:motive-character-regularity",
        labelZh: "动机—品格规律",
        originalTerm: "motives and character",
        language: "English",
        alternateTranslations: ["行动者规律性"],
        definition:
          "相似动机、性情与处境和相似行动之间可观察的稳定联系，使我们能够解释、预测并把行为归属于行动者。",
        boundary:
          "规律是一般性的而非无例外公式；文化差异、情境变化和隐藏信息会限制从单一行为推断整体品格的可靠性。",
        evidence: [
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §8.1, pars. 7–17 (SBN 84–91)",
            support: "direct",
          },
          {
            sourceId: "source:sep-hume",
            locator: "§2 The Passions and the Will",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:moral-sentiment",
        labelZh: "道德情感",
        originalTerm: "moral sentiment",
        language: "English",
        alternateTranslations: ["道德感情", "赞许与反感"],
        definition:
          "观察者在考虑行为或品格及其对人类幸福的影响时产生的赞许或反感，并可通过同情与共同观点获得跨越私人利害的校正。",
        boundary:
          "它不是未经反思的个人好恶，也不排斥理性提供事实、因果与长期后果；理性不足以独自评价不等于理性毫无作用。",
        evidence: [
          {
            sourceId: "source:sep-hume",
            locator: "§6 The Nature of Moral Judgment; §7 Sympathy; §8 The Common Point of View",
            support: "interpretive",
          },
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §8.2, pars. 31–36 (SBN 99–103)",
            support: "contextual",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:hume-compatibilism",
        title: "自由与必然为何相容",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "人类行动像自然事件一样呈现动机、性格与行为之间的稳定结合，使推断和解释成为可能。",
          "值得保护的自由是按自己的意愿行动或不行动的能力，其反面是外部强迫和行动障碍，而非因果规律本身。",
          "同一个行动可以既由行动者的动机和性格规律地产生，又未被外部障碍阻止，因此同时具有必要性与自由。",
        ],
        conclusion:
          "只要正确区分因果必然与外部强迫，行动受原因决定和行动者拥有实践自由可以同时为真。",
        strongestObjection:
          "一个被长期操纵而形成特定欲望的人可能按当下意愿行动，却直觉上并不完全自由，显示简单的愿望—行动条件可能过于宽松。",
        reply:
          "休谟的定义提供相容论的最低层；当代扩展需要加入欲望形成史、反思认同和摆脱操纵的能力，而不必诉诸无因选择。",
        evidence: [
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §8.1, pars. 4–23 (SBN 82–95)",
            support: "direct",
          },
          {
            sourceId: "source:sep-hume",
            locator: "§2 The Passions and the Will",
            support: "contextual",
          },
        ],
      },
      {
        id: "argument:hume-necessity-for-responsibility",
        title: "责任为何需要行动者规律",
        reconstructionStatus: "text-explicit",
        premises: [
          "赞扬或责备一个人，需要把行动视为其较稳定动机、性情或品格的表现，而不是与他无关的身体事件。",
          "只有行动与这些行动者特征存在规律因果联系，我们才有理由从行为推断到可评价的行动者。",
          "若行动完全没有原因或与行动者毫无联系，结果虽可能有害，却更像偶然事件而难以支撑人格归责。",
        ],
        conclusion:
          "某种因果必然性不是道德责任的障碍，而是行为能够归属于一个行动者的重要条件。",
        strongestObjection:
          "即便行动可靠地源自品格，若行动者从未有公平机会塑造该品格，规律归属似乎仍不足以证明深层应得责任。",
        reply:
          "这一反驳限制了报应性结论，但不取消行为表达品格后产生的保护、信任调整与道德沟通理由。",
        evidence: [
          {
            sourceId: "source:hume-enquiry",
            locator: "EHU §8.2, pars. 28–32 (SBN 97–100)",
            support: "direct",
          },
          {
            sourceId: "source:sep-hume",
            locator: "§2 The Passions and the Will; §7 Sympathy",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "休谟怀疑因果，所以他的世界里事件毫无规律，一切行动都只是随机发生。",
        correction:
          "休谟质疑的是我们对隐藏必然力量的理性洞见，并以恒常结合和习惯推断说明因果观念；规律性不仅保留，而且是其自由与责任论证的前提。",
      },
      {
        misreading: "按欲望行事就是自由，因此成瘾、洗脑或被精密操纵的选择必然完全自由。",
        correction:
          "休谟给出的是排除直接障碍的基础行动自由。复杂操纵案例揭示该模型需要关于欲望形成和反思能力的补充，而不是证明因果必须中断。",
      },
      {
        misreading: "道德源于情感意味着任何人的即时好恶都同样正确，理性与公共讨论毫无意义。",
        correction:
          "休谟让事实推理、同情和共同观点共同校正评价；情感提供评价动力与效价，但成熟判断并非私人冲动的原样投射。",
      },
    ],
    works: [
      {
        id: "work:hume-enquiry-human-understanding",
        titleZh: "人类理解研究",
        titleOriginal: "An Enquiry concerning Human Understanding",
        year: "1748",
        readingGuide:
          "先读第四至七节理解因果知识的限度，再进入第八节区分必然、自由和强迫；注意休谟如何用定义澄清替代形而上对峙。",
      },
      {
        id: "work:hume-treatise",
        titleZh: "人性论",
        titleOriginal: "A Treatise of Human Nature",
        year: "1739–1740",
        readingGuide:
          "把知性、激情与道德三卷视为同一个人性科学计划，尤其观察因果推断、意志动机和道德情感如何彼此支撑。",
      },
      {
        id: "work:hume-enquiry-morals",
        titleZh: "道德原则研究",
        titleOriginal: "An Enquiry concerning the Principles of Morals",
        year: "1751",
        readingGuide:
          "围绕效用、同情与共同评价立场阅读，可补足《人类理解研究》第八节没有完整展开的道德情感背景。",
      },
    ],
    contemporaryApplication: {
      title: "行为可预测不等于行动不自由",
      body:
        "当算法准确预测一次购买、投票或离职时，先分别检查三个问题：模型是否只是捕捉规律，行动者能否按相反意愿采取行动，平台是否通过威胁、欺骗或成瘾机制削弱了这种能力。休谟框架能把抽象恐慌转化为对约束、能力和动机形成机制的具体审计。",
      boundary:
        "经典休谟式行动自由对内部强迫和操纵史处理不足；预测准确率也不能直接证明严格决定论。实际伦理判断还需考察信息质量、反思能力与替代选项是否真实可得。",
    },
    sourceIds: ["source:hume-enquiry", "source:sep-hume"],
    editorial: {
      status: "reviewed",
      scope:
        "以《人类理解研究》第八节为主轴，连接经验主义因果论、行动自由与道德归责；道德情感部分以 SEP 研究综述补足。",
      revision: 1,
    },
  },
  {
    id: "philosopher:kant",
    slug: "kant",
    nameZh: "伊曼努尔·康德",
    nameEn: "Immanuel Kant",
    life: { display: "1724–1804", born: 1724, died: 1804 },
    era: "enlightenment",
    coverageLevel: "deep",
    traditions: ["批判哲学", "先验唯心论", "义务论"],
    questionIds: [
      "question:freedom",
      "question:knowledge",
      "question:self",
      "question:good-life",
      "question:justice",
    ],
    coreQuestion:
      "一个处在自然因果世界中的有限理性者，如何能够为自己立下普遍有效的行动法则，并因此把自己与他人当作负责任的人？",
    oneSentence:
      "康德把自由理解为意志的自律：行动者不由偶然欲望或外部权威替自己立法，而以每个理性者都能共同认可的原则约束自身。",
    whyItMatters:
      "他让自由不再只是选项数量，而成为能够说明行动原则、尊重每个人并拒绝把他人仅作工具的规范地位。这套模型适合审查制度、技术和个人选择，却也要求诚实面对理论理性无法证明自由的边界。",
    historicalContext:
      "康德面对莱布尼茨—沃尔夫理性主义、休谟经验主义、牛顿科学与启蒙政治的多重压力：若自然知识要求普遍因果律，道德自由似乎无处容身；若价值只依欲望或情感，普遍义务又难以成立。批判哲学通过限制理论知识的适用范围，同时说明经验的法则结构与实践理性的自我立法，试图让自然必然性和责任自由处在同一体系而不互相吞没。",
    chapters: [
      {
        title: "先限制知识，才为自由留下正当位置",
        body:
          "经验对象必须服从因果法则，但我们对事物的理论认识只及于它们在人的感性与知性条件下如何显现，不能把经验范畴无条件扩张到事物自身。这个认识论边界没有证明另一个自由世界，却阻止自然科学从经验对象的决定性直接推出自由绝不可能。自由由此获得实践思考空间，而非成为理论知识发现的特殊事实。",
      },
      {
        title: "道德价值不只取决于碰巧成功",
        body:
          "善良意志的价值不由结果幸运与否决定，而在于行动原则如何回应义务。康德并非说后果不必考虑；行动者仍需理解世界才能有效履行义务。他要排除的是把道德价值完全寄托于不可控制的成败，或只因欲望恰巧与正确行为一致便认定具有同等道德动机。责任聚焦于主体采用了怎样的准则。",
      },
      {
        title: "把你的准则交给所有人检验",
        body:
          "定言命令要求行动者把个人准则设想为普遍法则，检查其是否在普遍实行时自我破坏，或是否无法被理性地意愿。另一公式要求始终把人性作为目的，而不只作为手段。两者把自由从随心所欲转为公开可说明的自我约束：真正属于我的原则，也必须承认其他理性者拥有同等立法地位。",
      },
      {
        title: "自律不是服从内化，而是共同立法",
        body:
          "他律意志让欲望、奖惩、权威命令或幸福目标决定法则；自律意志则以理性形式为自己立法。自我立法不等于每个人发明私法，因为能够约束意志的法则必须可普遍化，并尊重所有理性者。自由与道德由此互相说明：把自己视为有义务者，就必须从实践立场把自己视为能够依理性法则行动者。",
      },
      {
        title: "两个立场不是两个人格",
        body:
          "同一行动者可以作为经验世界中的现象接受心理与自然因果解释，也可以从实践理性的立场把自己看作法则的作者和责任主体。康德没有让我们观察到一个脱离时间的本体自我，也承认无法解释纯粹理性怎样成为行动原因。两个立场的区分旨在表明自然解释不会自动耗尽实践自我理解，而不是提供可检测的超自然器官。",
      },
    ],
    claims: [
      {
        id: "claim:kant-morality-centers-maxim",
        title: "责任评价首先针对行动准则",
        statement:
          "行动的道德价值核心在于主体因何种准则而行动，不能只由欲望是否满足或结果是否幸运来决定。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:393–400",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5 Morality and freedom; §5.4 The categorical imperative",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:kant-autonomy-self-legislation",
        title: "自由的规范核心是自律",
        statement:
          "意志自由不是任意摆脱一切法则，而是理性意志把自己同时视为普遍法则的作者与受约束者。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:431–440; 4:446–447",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5.1 Theoretical and practical autonomy; §5.2 Freedom",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:kant-humanity-as-end",
        title: "每个人都具有不可仅作工具的地位",
        statement:
          "理性行动者必须在自己和他人身上把人性同时当作目的，任何合作都需要保留对方能够理解并同意原则的地位。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:427–429",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5.4 The categorical imperative",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:kant-freedom-practical-not-theoretical-knowledge",
        title: "自由是实践预设而非经验知识",
        statement:
          "我们不能像认识自然对象那样理论说明自由，却在把自己视为受无条件义务约束时，必须从实践立场预设能够依理性行动。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:447–463",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5.2 Freedom; §5.3 The fact of reason",
            support: "interpretive",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:good-will",
        labelZh: "善良意志",
        originalTerm: "guter Wille",
        language: "German",
        alternateTranslations: ["善的意志"],
        definition:
          "其道德价值来自行动准则本身而非外在成功、天赋或幸福结果的意志，是康德寻找无条件之善的起点。",
        boundary:
          "它不等于善意愿望或忽视行动后果；履行义务仍需关于处境和手段的经验判断，只是幸运不能创造道德动机。",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:393–396",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5 Morality and freedom",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:maxim",
        labelZh: "准则",
        originalTerm: "Maxime",
        language: "German",
        alternateTranslations: ["行动格言", "主观行动原则"],
        definition:
          "行动者据以行事的主观原则，通常包含所处情境、拟采取的行动和追求的目的，是普遍化检验直接审查的对象。",
        boundary:
          "准则不是事后为行为包装的口号；表述过窄会逃避检验，表述过宽也会抹去真正动机，需以诚实自我解释为前提。",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:400–401 note; 4:420–424",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5.4 The categorical imperative",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:categorical-imperative",
        labelZh: "定言命令",
        originalTerm: "kategorischer Imperativ",
        language: "German",
        alternateTranslations: ["绝对命令", "无条件命令"],
        definition:
          "不依赖某个偶然欲望或目的而约束理性意志的实践原则，通过普遍法则、人性目的和自律等公式得到阐释。",
        boundary:
          "它不是一条无需解释情境即可自动吐出答案的算法，各公式的统一、义务冲突与应用判断都存在持续争论。",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:414–421; 4:427–436",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5.4 The categorical imperative",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:kantian-autonomy",
        labelZh: "意志自律",
        originalTerm: "Autonomie des Willens",
        language: "German",
        alternateTranslations: ["意志自主", "自我立法"],
        definition:
          "理性意志不让对象、欲望或外部权威提供最高法则，而把自己视为普遍法则的共同制定者并依之行动。",
        boundary:
          "自律不是个人偏好至上，也不是服从任何已经内化的规则；自立的法则必须能够对每个理性者普遍说明。",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:431–440",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5.1 Theoretical and practical autonomy",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:kingdom-of-ends",
        labelZh: "目的王国",
        originalTerm: "Reich der Zwecke",
        language: "German",
        alternateTranslations: ["目的的王国"],
        definition:
          "所有理性者既作为目的又作为共同立法成员而联结的系统性理想，用来检验个人准则能否进入平等的规范共同体。",
        boundary:
          "它不是关于某个历史国家的经验描述，也不保证现实制度天然代表普遍意志，而是批判现有关系的规范尺度。",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:433–439",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5.4 The categorical imperative",
            support: "interpretive",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:kant-universal-law-test",
        title: "从无条件义务到普遍法则检验",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "假言命令只在行动者具有某个偶然目的时约束他，不能解释不依赖个人偏好的无条件义务。",
          "若一条命令无条件约束所有理性意志，它不能从特定对象或欲望取材，只能要求行动准则具有普遍法则的形式。",
          "不能被一致设想或理性意愿为普遍实行的准则，把自己置于他人不能共同接受的例外位置。",
        ],
        conclusion:
          "道德行动者应只依能够同时意愿成为普遍法则的准则行动。",
        strongestObjection:
          "准则可以被策略性地描述得极窄以通过检验，而且不同的普遍化理解可能对同一案例给出不同结果。",
        reply:
          "检验需要真实刻画行动理由，并与人性目的及自律公式交叉校验；它是一套规范审议结构，而非字符串算法。",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:412–424",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5.4 The categorical imperative",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:kant-freedom-autonomy",
        title: "自由意志为何必须自律",
        reconstructionStatus: "text-explicit",
        premises: [
          "自由意志不能让自己的最高决定原则完全由外部原因或偶然欲望提供，否则它在规范意义上只是被他物规定。",
          "意志若仍是能够行动的因果能力，就必须具有某种法则，而不能被理解为毫无法则的随机发生。",
          "不由外部对象提供、又能够作为法则规定意志的原则，只能是意志给自己制定的可普遍化法则。",
        ],
        conclusion:
          "自由意志与处在道德法则下的自律意志在规范结构上相互蕴含。",
        strongestObjection:
          "从不受外部规范支配是否必然推出服从康德式普遍道德法则，而不是其他形式的自我治理，论证存在著名的互相预设疑难。",
        reply:
          "《奠基》第三章提供实践立场而非理论证明；应把互惠命题视为道德能动性的规范阐明，并保留其演绎是否成功的争论。",
        evidence: [
          {
            sourceId: "source:kant-groundwork",
            locator: "GMS 4:446–455",
            support: "direct",
          },
          {
            sourceId: "source:sep-kant",
            locator: "§5.1 Theoretical and practical autonomy; §5.2 Freedom",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "康德式自由就是压抑自己并服从一套从外部强加的僵硬规则。",
        correction:
          "康德把外部权威、奖惩和欲望决定最高原则称为他律；自律要求行动者以同等承认所有理性者的方式参与立法，而非盲从现成命令。",
      },
      {
        misreading: "两个立场证明人体内部存在一个不受时间和因果影响、可以被发现的本体人格。",
        correction:
          "康德限制对本体的理论知识，也承认无法解释自由因果怎样运作。实践立场为责任自我理解提供正当性，不是关于隐藏实体的经验发现。",
      },
      {
        misreading: "康德完全不关心行动后果，只要主观上觉得动机好就可以。",
        correction:
          "道德价值不由幸运结果创造，但履行义务需要准确理解可预见后果与有效手段；随意忽略事实会使准则和行动本身无法通过理性检验。",
      },
    ],
    works: [
      {
        id: "work:kant-groundwork",
        titleZh: "道德形而上学奠基",
        titleOriginal: "Grundlegung zur Metaphysik der Sitten",
        year: "1785",
        readingGuide:
          "按善良意志、定言命令、自律与自由的推进阅读，持续区分原典声称的互惠结构与它是否已经成功证明自由这一批判问题。",
      },
      {
        id: "work:kant-critique-pure-reason",
        titleZh: "纯粹理性批判",
        titleOriginal: "Kritik der reinen Vernunft",
        year: "1781/1787",
        readingGuide:
          "重点追踪经验知识的条件、现象与物自身的边界以及第三二律背反，理解康德不是用科学空白安放自由，而是限制范畴的合法适用。",
      },
      {
        id: "work:kant-critique-practical-reason",
        titleZh: "实践理性批判",
        titleOriginal: "Kritik der praktischen Vernunft",
        year: "1788",
        readingGuide:
          "结合道德法则的理性事实、自由与最高善阅读，可比较康德如何修订《奠基》第三章的论证策略。",
      },
    ],
    contemporaryApplication: {
      title: "审查自动化决策中的自律与尊重",
      body:
        "当机构用算法筛选求职者、分配信用或引导用户选择时，可以把政策写成完整准则并进行三重检查：能否公开成为普遍规则，受影响者能否理解和质疑，系统是否把某些人仅当成优化指标。个人使用 AI 代写决定时，也应保留对理由的理解、签署与承担，而非把责任外包给工具。",
      boundary:
        "普遍化和人性公式不能自动解决所有政策冲突，也需要经验数据判断伤害与能力。康德本人著作中的性别、种族与殖民偏见不能因抽象普遍主义被掩盖，现代应用必须接受平等原则的反向批判。",
    },
    sourceIds: ["source:kant-groundwork", "source:sep-kant"],
    editorial: {
      status: "reviewed",
      scope:
        "围绕批判哲学的知识边界、准则检验、自律与实践自由组织内容，并明确区分道德实践预设和自由的理论证明。",
      revision: 1,
    },
  },
] satisfies Philosopher[];
