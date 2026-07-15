import type { Philosopher } from "@/lib/domain/schema";

export const ancientAndMedieval = [
  {
    id: "philosopher:plato",
    slug: "plato",
    nameZh: "柏拉图",
    nameEn: "Plato",
    life: {
      display: "约前 428/427—前 348/347",
      born: -428,
      died: -348,
    },
    era: "ancient",
    coverageLevel: "deep",
    traditions: ["古典希腊哲学", "柏拉图主义", "德性伦理", "政治哲学"],
    questionIds: [
      "question:freedom",
      "question:justice",
      "question:good-life",
      "question:knowledge",
      "question:self",
      "question:reality",
    ],
    coreQuestion:
      "当欲望、荣誉冲动与理性彼此冲突时，一个人怎样才能真正统治自己，并与正义共同生活？",
    oneSentence:
      "柏拉图把自由的前史写成灵魂秩序的问题：行动属于一个人的程度，取决于其欲望是否在关于善的理性判断下形成协调，而不只是有没有受到外力阻拦。",
    whyItMatters:
      "他第一次把认识论、灵魂论、伦理学与政治制度编织为同一问题：错误的欲望既会奴役个人，也会塑造失序的城邦。即使拒绝他的等级政治，我们仍要回答他留下的难题——未经教育的偏好为什么足以代表真实的自己？",
    historicalContext:
      "柏拉图成长于伯罗奔尼撒战争、雅典民主危机与苏格拉底被处死之后的政治世界。智者运动已经把修辞、法律与德性变成公开争论的对象；苏格拉底则把哲学转向对生活的审问。《理想国》借一场长对话回应正义是否只是一种强者利益，并把个人灵魂的冲突与城邦制度的冲突置于同一解释框架中。",
    chapters: [
      {
        title: "自由之前：谁在统治灵魂",
        body:
          "《理想国》没有提出近代意义上的自由意志官能，而是先追问行动者内部由谁掌舵。柏拉图笔下的灵魂包含求知和计算的部分、追求荣誉并支持愤慨的部分，以及指向饮食、财富等对象的多样欲望。一个人即使没有被别人强迫，也可能被某个膨胀的欲望牵引；相反，理性判断善、激情协助理性、欲望接受适当限度时，行动才表现出较完整的自我治理。这里的自由不是选项越多越好，而是行动来自一个不再内战的自我。",
      },
      {
        title: "善、知识与欲望的改造",
        body:
          "灵魂秩序不能只靠压抑建立，因为理性必须知道什么真正值得追求。柏拉图以太阳、线段和洞穴等连续比喻说明：教育不是向空白头脑灌入信息，而是让整个灵魂转向更可理解、更稳定的对象，最终以善作为知识与实践判断的最高参照。这个过程会改造欲望本身，使人不再把即时快感、名望或权力误当作终极善。因此，认识论在他的系统中同时是一种人格教育；看见得更清楚意味着应当生活得不同。",
      },
      {
        title: "从灵魂正义到城邦正义",
        body:
          "柏拉图先在放大的城邦中寻找正义，再把得到的结构返回个人：正义并非单个善举，而是不同部分各自履行适当功能并接受合宜统辖的整体状态。这个类比把伦理与政治紧密相连，也产生危险的制度结论——若知识赋予统治资格，哲学教育者似乎可以替公众判断其真正利益。它因此既揭示制度会培养何种人格，也迫使后世追问：关于善的专业判断怎样才能避免蜕变成不受问责的家长主义？",
      },
      {
        title: "选择、责任与文本边界",
        body:
          "《理想国》末尾的厄尔神话让灵魂在新的生命方案之间作选择，并把选择后果归于选择者，这为责任主题提供了鲜明图景。但神话同时强调选择能力受既往教育、习惯与辨识力影响，不能直接等同于现代的无条件另选能力。更重要的是，柏拉图以角色、场景和未封闭的论证写作，苏格拉底的发言不能不经解释就当作作者教条。阅读他的自由观，既要重构核心论证，也要保留对戏剧语境和思想发展问题的警觉。",
      },
    ],
    claims: [
      {
        id: "claim:plato-justice-is-psychic-order",
        title: "正义首先是灵魂的有序活动",
        statement:
          "《理想国》的中心回答把个人正义解释为灵魂各部分在恰当统辖下完成自身功能；正义因此既是行为评价，也是使一个人能够稳定行动的内在结构。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:plato-republic",
            locator: "IV, 436a–441c; 441d–444a",
            support: "direct",
          },
          {
            sourceId: "source:sep-plato",
            locator: "§6 Can we know Plato’s mind?（对《理想国》灵魂正义论证的说明）",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:plato-good-orients-reason",
        title: "善为知识和实践判断提供方向",
        statement:
          "哲学教育的最高目标不是积累事实，而是使理性能够依据善来理解其他知识对象的价值与可知性，由此重新安排个人欲望和公共职责。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:plato-republic",
            locator: "VI, 504d–509c; VII, 518b–521b",
            support: "direct",
          },
          {
            sourceId: "source:sep-plato",
            locator: "§1 Plato’s central doctrines; §2 Plato’s puzzles",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:plato-freedom-as-self-rule",
        title: "柏拉图式自由宜理解为自我治理",
        statement:
          "把灵魂秩序、僭主式欲望与选择责任合并来看，可以将柏拉图的贡献重构为一种自我治理观；但这是一种教学性综合，不应冒充他明确提出的现代自由意志理论。",
        status: "editorial-synthesis",
        evidence: [
          {
            sourceId: "source:plato-republic",
            locator: "IV, 430e–432a; IX, 571a–580c; X, 617e–620d",
            support: "interpretive",
            note: "以节制、僭主灵魂和厄尔神话三组段落重构自我治理主题。",
          },
          {
            sourceId: "source:sep-plato",
            locator: "§1 Plato’s central doctrines; §5 Plato’s indirectness",
            support: "contextual",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:plato-tripartite-soul",
        labelZh: "灵魂三分",
        originalTerm: "psychē",
        language: "古希腊语",
        alternateTranslations: ["灵魂的三重结构", "理性—激情—欲望结构"],
        definition:
          "一种解释心理冲突的模型：灵魂中可区分进行计算与求真的理性部分、关乎荣誉和愤慨的激情部分，以及面向多种身体和物质对象的欲望部分。",
        boundary:
          "它不是现代脑科学的三个模块，也不意味着每个行为都能机械地归入单一部分；论证首先服务于德性与正义的规范性说明。",
        evidence: [
          {
            sourceId: "source:plato-republic",
            locator: "IV, 436a–441c",
            support: "direct",
          },
          {
            sourceId: "source:sep-plato",
            locator: "§1 Plato’s central doctrines",
            support: "contextual",
          },
        ],
      },
      {
        id: "concept:plato-justice",
        labelZh: "正义",
        originalTerm: "dikaiosynē",
        language: "古希腊语",
        alternateTranslations: ["公正", "合序"],
        definition:
          "个人层面是灵魂各部分在理性统辖下各尽其能的整体秩序；城邦层面则是不同职能群体在共同善的安排中完成适当工作。",
        boundary:
          "这一概念不等同于现代程序正义、平等权利或资源公平；从功能秩序推出政治等级，正是其最需批判检验之处。",
        evidence: [
          {
            sourceId: "source:plato-republic",
            locator: "IV, 432b–434c; 441d–444a",
            support: "direct",
          },
          {
            sourceId: "source:sep-plato",
            locator: "§6 Can we know Plato’s mind?",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:plato-form-of-good",
        labelZh: "善的理念",
        originalTerm: "idea tou agathou",
        language: "古希腊语",
        alternateTranslations: ["善本身", "善之相"],
        definition:
          "使其他可知对象获得可理解性与价值方向的最高原则；在实践上，它要求统治与教育以关于何为真正有益的知识为依据。",
        boundary:
          "《理想国》借比喻说明其功能，却没有给出一套封闭定义；把它简单理解为一件超自然物品或一条功利总量公式都会失真。",
        evidence: [
          {
            sourceId: "source:plato-republic",
            locator: "VI, 504d–509c",
            support: "direct",
          },
          {
            sourceId: "source:sep-plato",
            locator: "§1 Plato’s central doctrines; §2 Plato’s puzzles",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:plato-self-mastery",
        labelZh: "自我治理",
        originalTerm: "sōphrosynē",
        language: "古希腊语",
        alternateTranslations: ["节制", "自制", "内在统治"],
        definition:
          "灵魂中较优部分与其他部分对谁应统治形成协调，并使欲望接受关于整体善的限度；它是本项目连接柏拉图与自由问题的桥梁概念。",
        boundary:
          "自我治理并非情绪消失或苦行式压抑，也不能自动证明由少数自称理性者统治多数人的政治制度具有正当性。",
        evidence: [
          {
            sourceId: "source:plato-republic",
            locator: "IV, 430e–432a; IX, 589a–590d",
            support: "direct",
          },
          {
            sourceId: "source:sep-plato",
            locator: "§1 Plato’s central doctrines",
            support: "interpretive",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:plato-justice-harmony",
        title: "从心理冲突到灵魂正义",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "同一主体不能在同一方面、同一时间对同一对象作出相反活动，因此稳定的心理冲突需要区分灵魂中的不同动力。",
          "理性能够考虑整个生命的利益，激情可以支持理性的判断，而具体欲望通常只追逐其局部对象。",
          "一个复合整体的良好运作，要求不同部分完成适当功能，并由最能判断整体利益的部分统辖。",
        ],
        hiddenAssumption:
          "个人灵魂与城邦具有足够相似的功能结构，因而从城邦获得的秩序模型可以返回个人心理。",
        conclusion:
          "个人正义是灵魂各部分在理性统辖下形成的和谐秩序，而这种秩序同时构成行动者较强的自我治理能力。",
        strongestObjection:
          "城邦与灵魂的类比可能只是一种启发性比喻；即便灵魂存在不同动力，也不能仅凭理性具有整体视角，就证明理性应当无条件统治，更不能推出政治阶层的固定分工。",
        reply:
          "论证最有力的部分是对心理冲突与整全判断的分析；从心理秩序扩展到严格政治等级则需要额外前提，应作为可分离且可批判的制度主张。",
        evidence: [
          {
            sourceId: "source:plato-republic",
            locator: "II, 368c–369b; IV, 434d–444a",
            support: "direct",
          },
          {
            sourceId: "source:sep-plato",
            locator: "§6 Can we know Plato’s mind?",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:plato-philosophical-rule",
        title: "从善的知识到哲学者的公共责任",
        reconstructionStatus: "editorial-teaching-reconstruction",
        premises: [
          "政治统治若要正当，必须以整个城邦的善而不是统治者的私利为目标。",
          "可靠判断共同善需要区分表面利益与真实利益，并理解正义及善等稳定对象。",
          "经过长期辩证、数学与品格教育的哲学者，原则上比只受意见和欲望支配者更有能力作这种判断。",
        ],
        hiddenAssumption:
          "关于共同善的知识可以被少数人充分掌握，而且教育制度能够可靠识别这些人并防止其权力腐化。",
        conclusion:
          "拥有关于善之知识的哲学者负有返回公共世界并承担治理责任的义务。",
        strongestObjection:
          "即使政治判断需要知识，也不存在无争议的共同善专家；把认识优势转换为强制权力，可能封闭异议、掩盖利益冲突，并让统治者免于被统治者问责。",
        reply:
          "柏拉图有效指出政治偏好需要接受理由审查，但知识与统治权之间不是自动蕴含关系；现代应用应保留公共论证、权利保障与可撤换机制。",
        evidence: [
          {
            sourceId: "source:plato-republic",
            locator: "V, 473c–480a; VI, 484a–487a; VII, 519c–521b",
            support: "direct",
          },
          {
            sourceId: "source:sep-plato",
            locator: "§10 Does Plato change his mind about politics?",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "柏拉图认为身体和欲望本身都是邪恶，只要彻底压制情感，人就会自由。",
        correction:
          "《理想国》的目标是功能秩序而非消灭非理性部分；激情可以成为理性的盟友，欲望也有其生活功能。问题在于某种局部动力是否僭越为整体统治者。",
      },
      {
        misreading: "哲人王论证表明任何自称掌握真理的精英都天然拥有统治普通人的权利。",
        correction:
          "文本对哲学者设置了漫长教育、去私利与服务共同体的严苛条件；即便如此，从知识优势到强制权力的跳跃仍是必须独立检验的争议，而不是现成授权。",
      },
    ],
    works: [
      {
        id: "work:plato-republic",
        titleZh: "理想国",
        titleOriginal: "Politeia",
        year: "约前 380 年",
        readingGuide:
          "先读第一至二卷的问题设定，再把第四卷灵魂结构、第六至七卷知识教育、第八至九卷失序人格和第十卷选择神话连成一条论证路线。",
      },
      {
        id: "work:plato-phaedo",
        titleZh: "斐多",
        titleOriginal: "Phaedo",
        year: "约前 360 年",
        readingGuide:
          "将灵魂不朽论证与哲学生活方式分开检验，特别留意理念作为假设的方法角色，并与《理想国》的灵魂分部模型比较。",
      },
    ],
    contemporaryApplication: {
      title: "算法时代的欲望治理",
      body:
        "面对推荐系统和行为设计，可以用柏拉图的问题框架区分：我眼前的偏好是否代表经过反思的整体利益，平台又在培养灵魂中的哪一种动力。实践上可让用户记录一次冲动的对象、支持它的理由、与长期目标的冲突，以及重新审视后欲望是否改变，从而把自由训练为偏好形成过程的可见化。",
      boundary:
        "该框架不能成为替别人决定其真正利益的借口，也不能把成瘾、贫困或信息操控纯粹归咎于个人灵魂失序；制度权力、心理健康与基本权利必须另行分析。",
    },
    sourceIds: ["source:plato-republic", "source:sep-plato"],
    editorial: {
      status: "reviewed",
      scope:
        "以《理想国》为主轴，覆盖灵魂、知识、正义、政治与选择责任，并明确区分文本主张、标准重构和现代自由问题的教学性连接。",
      revision: 1,
    },
  },
  {
    id: "philosopher:aristotle",
    slug: "aristotle",
    nameZh: "亚里士多德",
    nameEn: "Aristotle",
    life: {
      display: "前 384—前 322",
      born: -384,
      died: -322,
    },
    era: "ancient",
    coverageLevel: "deep",
    traditions: ["古典希腊哲学", "德性伦理", "目的论", "实践哲学"],
    questionIds: [
      "question:freedom",
      "question:good-life",
      "question:self",
      "question:justice",
      "question:knowledge",
      "question:reality",
    ],
    coreQuestion:
      "一个被习惯、情感、教育与处境塑造的人，怎样通过审议和实践成为自己行动的可靠起点？",
    oneSentence:
      "亚里士多德把责任安置在可辨认的行动条件与长期人格形成中：自由不是脱离原因，而是知情地从自身出发、审议可行手段，并逐渐成为能判断得好的人。",
    whyItMatters:
      "他让自由问题离开抽象的瞬间选择，进入习惯、情绪、社会教育和具体判断：我们既为当下自愿行动负责，也通过重复行动参与塑造未来会觉得自然的选择。这套模型能够同时解释成长与问责，却也暴露出道德运气和不平等教育的难题。",
    historicalContext:
      "亚里士多德在柏拉图学园学习多年，后来于吕克昂组织跨越逻辑、生物学、自然哲学、形而上学、修辞、伦理与政治的研究。他继承关于形式、理性与好生活的问题，却反对把解释主要安置在与具体事物分离的理念中。《尼各马可伦理学》面向城邦中的实践者，以常见判断和实际难题为起点，试图说明有限而社会性的人成为善者所需的能力。",
    chapters: [
      {
        title: "好生活是一种持续活动",
        body:
          "亚里士多德以目的论组织伦理学：行动追求某种善，而完整、可自足且为自身而选择的最高目标是 eudaimonia。它不是短暂愉快或对生活满意的心理状态，而是人在完整生命中把特有能力实现得好的活动。人的特有功能与能够听从理由、运用理由的生活相关，因此幸福要通过合乎卓越的理性活动实现。自由在这里没有脱离好生活成为最高价值；它首先是实践者把理由转化为优秀活动的能力。",
      },
      {
        title: "习惯怎样进入选择",
        body:
          "品格德性既不是出生时已经完成的天性，也不只是背会规则后的知识。人通过反复做某类行动形成稳定倾向，逐渐学会在恰当对象、时机、方式和理由下感受并行动。习惯因此具有双重面貌：它让优秀行动变得稳定，也可能把早先选择沉淀成难以逆转的坏品格。亚里士多德的责任模型要求我们同时看一次行动和一段形成史，而不是把人格当成不可改变的借口或把每次决定想象成毫无过去的起点。",
      },
      {
        title: "自愿、选择与审议",
        body:
          "责任判断首先要辨别行动是否受外在强制，以及行动者是否知道关键具体情况。风暴中弃货、威胁下行动等混合案例说明，自愿与非自愿不是粗糙二分；必须回到行动当时的处境。进一步，选择比一般自愿行动更窄，它是经过审议的欲求，面向在我们能力范围内的手段。实践智慧则使人看见具体情境中什么真正重要。自由由此是一组可分析能力：理解处境、形成合宜目的、比较手段并从自身发动行动。",
      },
      {
        title: "个人能动性依赖共同世界",
        body:
          "伦理学并不以孤立个人结束。家庭、法律、教育、友爱和城邦共同塑造行动者能否形成德性；外在善的严重缺失也会妨碍幸福。亚里士多德因此承认能动性具有社会条件，却保留对自愿行动和可归责品格的评价。这种结合比纯粹意志论更现实，但其城邦范围排除奴隶、女性与许多劳动者，分配正义又带有强烈等级性。继承其关系性洞见，必须拒绝这些历史排除，并追问制度如何公平地提供能动性条件。",
      },
    ],
    claims: [
      {
        id: "claim:aristotle-flourishing-is-activity",
        title: "幸福是合乎卓越的活动",
        statement:
          "最高人类善不是一种被动拥有的状态，而是在完整生命中持续实现理性能力的优秀活动；情感、关系和一定外在条件也参与其实现。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:aristotle-nicomachean-ethics",
            locator: "I.7, 1097a15–1098a20; I.8, 1098b9–1099b8",
            support: "direct",
          },
          {
            sourceId: "source:sep-aristotle",
            locator: "§12 Happiness and Political Association",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:aristotle-character-is-habituated",
        title: "品格通过重复行动形成",
        statement:
          "德性是经由习惯形成并在选择中表现的稳定状态；行动者不仅从既有品格行动，也通过一次次行动参与塑造日后的欲望和判断。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:aristotle-nicomachean-ethics",
            locator: "II.1, 1103a14–1103b25; II.4, 1105a17–1105b18",
            support: "direct",
          },
          {
            sourceId: "source:sep-aristotle",
            locator: "§12 Happiness and Political Association",
            support: "contextual",
          },
        ],
      },
      {
        id: "claim:aristotle-responsibility-is-graded",
        title: "责任取决于行动的来源、知识与处境",
        statement:
          "外在强制和对具体事实的无知可减轻或取消归责，混合行动则须按当时处境判断；亚里士多德因而提供的是分层的责任分析，而非任何身体动作都完全自愿的简单规则。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:aristotle-nicomachean-ethics",
            locator: "III.1, 1109b30–1111b3",
            support: "direct",
          },
          {
            sourceId: "source:sep-aristotle",
            locator: "§3 Phainomena and the Endoxic Method",
            support: "contextual",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:aristotle-eudaimonia",
        labelZh: "幸福／兴盛",
        originalTerm: "eudaimonia",
        language: "古希腊语",
        alternateTranslations: ["福乐", "繁荣", "活得好"],
        definition:
          "人生作为整体实现得好的状态，但其核心不是感受，而是灵魂依照卓越展开的持续活动；它因自身而值得选择，并组织其他具体目标。",
        boundary:
          "不能把它缩减为快乐、财富、主观满意或单一美德得分；亚里士多德也承认友爱、政治共同体和一定外在善的作用。",
        evidence: [
          {
            sourceId: "source:aristotle-nicomachean-ethics",
            locator: "I.7, 1097a15–1098a20; I.8, 1099a31–1099b8",
            support: "direct",
          },
          {
            sourceId: "source:sep-aristotle",
            locator: "§12 Happiness and Political Association",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:aristotle-virtue",
        labelZh: "德性／卓越",
        originalTerm: "aretē",
        language: "古希腊语",
        alternateTranslations: ["卓越", "优秀状态"],
        definition:
          "使某种能力发挥良好的稳定品质；品格德性使行动者在情感与行动中依照理由把握适当尺度，并从稳定选择而非偶然结果行动。",
        boundary:
          "适当尺度不是两个数量极端的算术平均，也不是一套对所有人相同的温和规则；其判断相对于情境，却不等于个人随意偏好。",
        evidence: [
          {
            sourceId: "source:aristotle-nicomachean-ethics",
            locator: "II.5–6, 1105b19–1107a27",
            support: "direct",
          },
          {
            sourceId: "source:sep-aristotle",
            locator: "§12 Happiness and Political Association",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:aristotle-choice",
        labelZh: "选择",
        originalTerm: "prohairesis",
        language: "古希腊语",
        alternateTranslations: ["审慎选择", "意图性选择"],
        definition:
          "经过审议的欲求，通常指向行动者能力范围内、通往既定目的的手段；它比自愿行动范围更窄，也比一时冲动更能显现品格。",
        boundary:
          "它不是现代偏好菜单中的任意挑选，也不意味着人总能直接选择最终目的；目的本身深受品格、教育与对善的呈现方式影响。",
        evidence: [
          {
            sourceId: "source:aristotle-nicomachean-ethics",
            locator: "III.2–3, 1111b4–1113a14",
            support: "direct",
          },
          {
            sourceId: "source:sep-aristotle",
            locator: "§3 Phainomena and the Endoxic Method",
            support: "contextual",
          },
        ],
      },
      {
        id: "concept:aristotle-practical-wisdom",
        labelZh: "实践智慧",
        originalTerm: "phronēsis",
        language: "古希腊语",
        alternateTranslations: ["明智", "实践理性"],
        definition:
          "关于人类善与具体可行行动的真实、带理由的实践能力；它连接一般目标与不可被公式穷尽的情境细节，并与良好品格相互依赖。",
        boundary:
          "实践智慧不是工具性算计、聪明取胜或背诵道德原则；若目的败坏，单纯找到高效手段只能算技巧而非实践智慧。",
        evidence: [
          {
            sourceId: "source:aristotle-nicomachean-ethics",
            locator: "VI.5, 1140a24–1140b30; VI.12–13, 1144a1–1145a11",
            support: "direct",
          },
          {
            sourceId: "source:sep-aristotle",
            locator: "§12 Happiness and Political Association",
            support: "contextual",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:aristotle-human-function",
        title: "人的功能论证",
        reconstructionStatus: "text-explicit",
        premises: [
          "最高人类善应当完整、自足，并作为其他目标的组织性终点而被选择。",
          "一个事物实现得好，要看它是否优秀地完成其特有功能，而人的营养和感知活动并非人所特有。",
          "人的特有生活是能够运用理由或听从理由的灵魂活动，卓越使这种活动完成得好。",
        ],
        hiddenAssumption:
          "人作为一种自然存在者具有足够统一的特有功能，而且从物种功能能够推出个体应当追求的规范性善。",
        conclusion:
          "人类幸福的核心是在完整生命中持续进行合乎卓越的理性活动。",
        strongestObjection:
          "人可能没有像工具那样预定的单一功能；即使理性具有物种特征，也不能仅从这种事实推出所有人都应以某种理性生活为最高善。",
        reply:
          "论证可弱化为对繁荣条件的反思：与其从生物本质直接推出义务，不如检验反思、关系和能动实践是否构成我们难以放弃的人类能力。",
        evidence: [
          {
            sourceId: "source:aristotle-nicomachean-ethics",
            locator: "I.7, 1097a15–1098a20",
            support: "direct",
          },
          {
            sourceId: "source:sep-aristotle",
            locator: "§12 Happiness and Political Association",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:aristotle-voluntary-responsibility",
        title: "从自愿行动到品格责任",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "当行动的发动原则在行动者自身，且行动者知道相关具体情况时，该行动通常是自愿的。",
          "赞扬、责备、惩罚和宽恕合理地随强制、无知及行动者贡献程度而变化。",
          "品格由反复进行的相关自愿行动形成，而行动者在形成过程中至少对许多起始行动有所贡献。",
        ],
        hiddenAssumption:
          "行动者在坏品格固化之前拥有足够的教育机会和可行替代行动，因此早期贡献能够支持对后期品格的持续归责。",
        conclusion:
          "我们既可为知情且由自身发动的具体行动负责，也在一定程度上为通过反复选择形成的品格负责。",
        strongestObjection:
          "家庭、制度、创伤和偶然环境会在反思能力成熟前塑造品格；坏品格又会扭曲何者显得为善，因此从早期行动追溯终身责任可能严重低估道德运气。",
        reply:
          "亚里士多德已经区分强制、无知与混合行动，并承认教育的重要性；当代扩展应据真实控制能力分配责任，同时把塑造选择环境的制度责任纳入分析。",
        evidence: [
          {
            sourceId: "source:aristotle-nicomachean-ethics",
            locator: "III.1–5, 1109b30–1114b25",
            support: "direct",
          },
          {
            sourceId: "source:sep-aristotle",
            locator: "§3 Phainomena and the Endoxic Method; §12 Happiness and Political Association",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "亚里士多德的中道就是凡事折中，勇敢永远等于鲁莽和怯懦之间的五五开。",
        correction:
          "中道是相对于行动者和情境、由理由确定的合宜反应；某些行为本身就没有合宜版本。它要求更精确的判断，不是回避立场的温吞折衷。",
      },
      {
        misreading: "既然品格由习惯造成，坏人已经无法看见善，因此不应对其任何行为负责。",
        correction:
          "他的论证区分当下行动与品格形成史，并认为行动者曾通过许多自愿行动参与形成品格；但这种追溯责任受教育、强制和机会差异限制，不能无限外推。",
      },
    ],
    works: [
      {
        id: "work:aristotle-nicomachean-ethics",
        titleZh: "尼各马可伦理学",
        titleOriginal: "Ēthika Nikomacheia",
        year: "前 4 世纪",
        readingGuide:
          "先以第一卷确定幸福问题，再读第二、三卷的习惯与责任，第六卷的实践智慧和第十卷的生活形态；每一步都记录论证依赖的社会条件。",
      },
      {
        id: "work:aristotle-politics",
        titleZh: "政治学",
        titleOriginal: "Politika",
        year: "前 4 世纪",
        readingGuide:
          "把伦理学的好生活与城邦制度连接起来阅读，同时持续标记其奴隶制、性别等级与公民排除，区分关系性洞见和不可接受的历史前提。",
      },
    ],
    contemporaryApplication: {
      title: "从意志力管理转向品格环境设计",
      body:
        "对长期学习、健康或团队伦理问题，可用行动—反馈—习惯—品格链条分析：哪些情境反复触发行动，行动者看见了什么理由，哪些制度奖励正在塑造未来偏好。干预不只要求一次正确决定，也要安排练习、榜样、同伴、反馈和可持续的行动尺度，并定期让实践者重新审议目标是否真的值得。",
      boundary:
        "习惯模型不能把结构性压迫、神经差异、成瘾或创伤化约为个人德性不足；责任必须按知识、控制、资源和现实替代可能分层，且亚里士多德本人的排除性政治不能直接移植。",
    },
    sourceIds: [
      "source:aristotle-nicomachean-ethics",
      "source:sep-aristotle",
    ],
    editorial: {
      status: "reviewed",
      scope:
        "以《尼各马可伦理学》的幸福、习惯、自愿行动、选择与实践智慧为核心，补入伦理与政治的系统连接，并突出责任的条件性与道德运气边界。",
      revision: 1,
    },
  },
  {
    id: "philosopher:epictetus",
    slug: "epictetus",
    nameZh: "爱比克泰德",
    nameEn: "Epictetus",
    life: {
      display: "约 50—约 135",
      born: 50,
      died: 135,
    },
    era: "ancient",
    coverageLevel: "deep",
    traditions: ["斯多葛主义", "希腊化—罗马哲学", "德性伦理", "哲学践行"],
    questionIds: [
      "question:freedom",
      "question:good-life",
      "question:self",
      "question:knowledge",
      "question:justice",
    ],
    coreQuestion:
      "在身体、名誉、财产和结果都可能被夺走的世界里，什么仍真正属于行动者，责任又从哪里开始？",
    oneSentence:
      "爱比克泰德把自由集中到选择能力对印象、欲望和行动冲动的运用：我们不能主宰结果，却能训练自己如何判断、赞同并履行在共同世界中的职责。",
    whyItMatters:
      "他的方案不是一句控制能控制之事，而是一套把注意力、价值判断、情绪、角色义务和每日练习连起来的能动性技术。它能帮助人在不确定中停止把结果错当品格，却也必须防止被用来合理化压迫、否认损失或把所有痛苦变成个人认知失败。",
    historicalContext:
      "爱比克泰德生于罗马帝国时期，早年曾为奴，获释后学习并教授斯多葛哲学，后来在尼科波利斯办学。他本人没有留下著作，现存《论说集》和由其节编成的《手册》主要经学生阿里安保存，原八卷《论说集》仅存四卷。他继承斯多葛派的理性宇宙、德性唯一善和因果秩序，将教学重点集中到选择能力及三类训练，使哲学成为反复操练的生活方式。",
    chapters: [
      {
        title: "自由不等于控制世界",
        body:
          "斯多葛宇宙不是为无因选择留下空白的世界，而是一个具有因果与理性秩序的整体。爱比克泰德因此不从是否逃离因果链寻找自由，而从什么能够不被他人直接替我完成来界定行动核心。身体、财富、职位、声誉乃至行动结果都不完全由我支配；判断、欲求、拒斥和行动冲动则属于我的运用。这个区分不是把世界切成能控制与不能控制的静态清单，而是要求在每次经验中重新辨认自己的实际贡献。",
      },
      {
        title: "选择能力与真正的善恶",
        body:
          "prohairesis 是爱比克泰德伦理学的枢纽，它不是某一个瞬间决定，而是能够理解、评估并运用印象的选择性人格。健康、朋友和公共职位具有可取价值，却不因其本身使人道德上更好；真正的善恶在于选择能力使用这些材料的方式。由此，一个遭遇损失的人仍可能保存正直，一个成功者也可能因谄媚和欺骗损坏自己。自由与责任遂落在价值判断和运用方式，而不是外部结果是否如愿。",
      },
      {
        title: "三类训练：从印象到行动",
        body:
          "印象会自动出现，但出现不等于它所呈现的评价已经为真。训练者先暂停赞同，检查对象是否真是善恶，再校正欲望和避免，最后依据自己的关系与角色采取合宜行动。爱比克泰德用欲望、行动和赞同三类训练组织这种实践：欲望训练减少对不可支配结果的依附，行动训练维持社会职责，赞同训练检验表象。情绪转变不是强行麻木，而是由评价结构改变所产生的结果。",
      },
      {
        title: "宇宙公民而非独自退场",
        body:
          "外物不构成道德善，并不意味着亲人、政治和共同体毫无价值。人在父母、子女、邻人和公民等关系中承担相应行动；结果不可保证，履责方式却仍可被审查。顺应自然既指接受超出选择能力的遭遇，也指作为理性且社会性的存在者善待他人。其难题在于：若过分强调内在不可侵犯，可能忽视暴力造成的真实能力损害。忠于这一体系需要同时保留内在判断训练和对外部职责的积极承担。",
      },
    ],
    claims: [
      {
        id: "claim:epictetus-good-lies-in-choice",
        title: "道德善恶取决于选择能力的运用",
        statement:
          "健康、财富、地位等外在对象本身不决定一个人的道德状态；真正的善恶在于行动者如何判断并运用这些材料，以何种品格形成欲望和行动。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:epictetus-discourses",
            locator: "Discourses I.1.7–17; I.29.1–4",
            support: "direct",
          },
          {
            sourceId: "source:sep-epictetus",
            locator: "§4.b What is Really Good; §4.c What is in our Power",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:epictetus-assent-is-trainable",
        title: "印象出现与赞同印象可以区分",
        statement:
          "行动者不能阻止所有印象出现，却能够训练对印象的检查和赞同；错误情绪与不当行动因而可以从其评价前提处接受哲学检验。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:epictetus-discourses",
            locator: "Discourses I.28.1–10; III.12.14–15; Enchiridion 1, 20",
            support: "direct",
          },
          {
            sourceId: "source:sep-epictetus",
            locator: "§4.d Making Proper Use of Impressions; §4.e.iii The Discipline of Assent",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:epictetus-freedom-keeps-duty",
        title: "内在自由不取消社会职责",
        statement:
          "区分可支配与不可支配之事的目的不是退出关系，而是让行动者不以结果为善恶标准，同时按照作为亲属、公民和理性社会存在者的角色履行合宜行动。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:epictetus-discourses",
            locator: "Discourses II.10.1–12; III.2.1–5; IV.12.15–18",
            support: "direct",
          },
          {
            sourceId: "source:sep-epictetus",
            locator: "§4.e.ii The Discipline of Action; §4.g On Living in Accord with Nature",
            support: "interpretive",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:epictetus-prohairesis",
        labelZh: "选择能力",
        originalTerm: "prohairesis",
        language: "古希腊语",
        alternateTranslations: ["意志", "道德人格", "选择性品格"],
        definition:
          "能够运用印象、形成赞同与欲求并发动行动的反思能力，也是一个人的道德人格所在；其好坏取决于是否依照正确价值判断运作。",
        boundary:
          "它不等于没有原因的任意决断，也不保证身体行动和外部结果不受阻；把它译成现代单一意志官能会遮蔽其判断与人格维度。",
        evidence: [
          {
            sourceId: "source:epictetus-discourses",
            locator: "Discourses I.1.7–17; I.29.1–4; II.23.5–15",
            support: "direct",
          },
          {
            sourceId: "source:sep-epictetus",
            locator: "§4.b What is Really Good; §5 Glossary of Terms: prohairesis",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:epictetus-in-our-power",
        labelZh: "取决于我们之事",
        originalTerm: "eph’ hēmin",
        language: "古希腊语",
        alternateTranslations: ["在我们能力之内", "由我们掌握", "可归于我们"],
        definition:
          "对自身判断、欲望、拒斥和冲动的规范性归属：这些活动是行动者自己的工作，而外在对象和最终结果不能由其单方面保证。",
        boundary:
          "它不是日常管理学意义的完全控制，也不把身体照护、法律改革等外部行动判为无用；这些行动仍是职责，只是成败不构成道德善恶。",
        evidence: [
          {
            sourceId: "source:epictetus-discourses",
            locator: "Enchiridion 1; Discourses I.22.9–16",
            support: "direct",
          },
          {
            sourceId: "source:sep-epictetus",
            locator: "§4.c What is in our Power",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:epictetus-assent",
        labelZh: "赞同",
        originalTerm: "sunkatathesis",
        language: "古希腊语",
        alternateTranslations: ["同意印象", "认可信念"],
        definition:
          "主体把一个出现的印象认可为对事实或价值的正确呈现，从而让它进入信念、情绪与行动链条的认知活动。",
        boundary:
          "赞同并不意味着人能即时关闭创伤反应或所有情绪，也不是对明显事实进行积极幻想；训练对象是评价和承诺，而非否认经验。",
        evidence: [
          {
            sourceId: "source:epictetus-discourses",
            locator: "Discourses III.12.14–15; Enchiridion 20",
            support: "direct",
          },
          {
            sourceId: "source:sep-epictetus",
            locator: "§4.e.iii The Discipline of Assent",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:epictetus-three-disciplines",
        labelZh: "三类训练",
        originalTerm: "treis topoi",
        language: "古希腊语",
        alternateTranslations: ["三个论域", "欲望—行动—赞同训练"],
        definition:
          "将哲学实践组织为欲望与避免、行动冲动与职责、对印象的赞同三类相互支持的训练，使价值理解落实为日常人格。",
        boundary:
          "三类训练不是彼此隔绝的课程，也不是爱比克泰德对斯多葛伦理内容的彻底改造；其原创性主要在教学组织和实践重心。",
        evidence: [
          {
            sourceId: "source:epictetus-discourses",
            locator: "Discourses III.2.1–5; III.12.14–15",
            support: "direct",
          },
          {
            sourceId: "source:sep-epictetus",
            locator: "§3 Epictetus’ Stoicism; §4.e The Three Topoi",
            support: "interpretive",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:epictetus-freedom-through-prohairesis",
        title: "从可受阻之物到不可替代的能动核心",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "身体、财产、声誉、职位和行动结果依赖他人、环境与偶然事件，行动者不能单方面保证它们。",
          "若把善和幸福置于不能保证之物，行动者的生活必然持续受制于可能夺走或阻断这些对象的力量。",
          "判断、赞同、欲望与冲动作为选择能力的活动不能由他人直接替行动者完成，其道德品质取决于自身运用。",
        ],
        hiddenAssumption:
          "幸福所需的善必须在规范意义上不受外在阻碍，而且选择能力即使在极端压迫下仍保留足以承担道德评价的核心。",
        conclusion:
          "把道德善恶安置在选择能力的正确运用中，行动者便能在结果不可控的因果世界里获得不以任性为前提的自由。",
        strongestObjection:
          "酷刑、疾病、贫困和长期操控不仅改变结果，也会损伤注意、判断和行动能力；宣称内在选择不可侵犯，可能低估真实伤害并转化为对受害者的责备。",
        reply:
          "该论证可作为区分品格评价与遭遇评价的训练，而不能充当伤害不存在的本体论保证；外部能力损害及施害者、制度的责任仍需如实承认。",
        evidence: [
          {
            sourceId: "source:epictetus-discourses",
            locator: "Discourses I.1.7–17; IV.1.62–75; Enchiridion 1",
            support: "direct",
          },
          {
            sourceId: "source:sep-epictetus",
            locator: "§4.c What is in our Power; §4.g On Living in Accord with Nature",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:epictetus-responsibility-for-assent",
        title: "从印象检验到行动责任",
        reconstructionStatus: "editorial-teaching-reconstruction",
        premises: [
          "印象只是对象如何向主体显现，印象出现本身尚不等于其事实判断和价值判断为真。",
          "欲望、恐惧和行动冲动依赖主体对相关印象的赞同，例如把名誉损失判断为真正的恶。",
          "赞同能够通过暂停、比较原则与反复练习接受检验，虽非每次都轻易成功，却构成行动者可培养的贡献。",
        ],
        hiddenAssumption:
          "情绪和行动与评价之间的联系足够紧密，以至于改造赞同能够显著改造实践反应。",
        conclusion:
          "行动者的责任不在于阻止所有第一印象，而在于尽其能力检验所赞同的评价，并据此调整欲望和行动。",
        strongestObjection:
          "许多情绪反应由创伤、身体状态和无意识学习迅速触发，主体未必拥有可辨认的赞同时刻；把责任集中于评价会造成过度理智化。",
        reply:
          "赞同可理解为可逐步训练的持续认知承诺，而非每次事件中的瞬时按钮；对能力受损者应降低归责，并结合身体、关系和专业支持。",
        evidence: [
          {
            sourceId: "source:epictetus-discourses",
            locator: "Discourses I.28.1–10; III.12.14–15; Enchiridion 20",
            support: "direct",
          },
          {
            sourceId: "source:sep-epictetus",
            locator: "§4.d Making Proper Use of Impressions; §4.e.iii The Discipline of Assent",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "爱比克泰德认为外在事物都毫无价值，所以遭遇疾病、贫困和不公时什么也不必做。",
        correction:
          "外物在道德善恶上属于无差别项，不等于实践上无价值；健康和关系可以合理选择，社会角色还要求采取合宜行动，只是结果不能成为品格好坏的最终尺度。",
      },
      {
        misreading: "斯多葛训练要求压住所有情绪，并把痛苦解释成当事人想错了，所以痛苦都是个人责任。",
        correction:
          "训练区分第一印象与经过认可的评价，目标是校正判断而非假装没有感受。现实创伤会损害能力，施害者与制度责任不会因内在训练而消失。",
      },
    ],
    works: [
      {
        id: "work:epictetus-discourses",
        titleZh: "论说集",
        titleOriginal: "Diatribai",
        year: "2 世纪初",
        readingGuide:
          "不要按格言集跳读；围绕选择能力、印象和三类训练建立跨卷索引，并留意现存四卷由阿里安记录、原集可能有八卷这一文本条件。",
      },
      {
        id: "work:epictetus-enchiridion",
        titleZh: "手册",
        titleOriginal: "Encheiridion",
        year: "2 世纪初",
        readingGuide:
          "把每条短则返回《论说集》的教学语境，再将其改写为可执行练习；尤其避免把第一章的区分压缩成成功学式控制清单。",
      },
    ],
    contemporaryApplication: {
      title: "不确定工作中的判断日志",
      body:
        "面对项目失败、评价压力或公开表达，可把事件拆成四栏：自动出现的印象、其中暗含的善恶判断、自己的实际职责、不可保证的结果。用户先为判断寻找证据，再选择一个即使结果不佳仍能体现正直的行动，事后只复盘可归于自身的过程，同时记录外部约束，以此训练清醒而非自责式的责任感。",
      boundary:
        "该练习不替代心理治疗、劳动保障或政治行动；在虐待、歧视和健康危机中，离开危险、求助和改变制度同样属于合宜行动，不能用内在自由要求受害者忍耐。",
    },
    sourceIds: ["source:epictetus-discourses", "source:sep-epictetus"],
    editorial: {
      status: "reviewed",
      scope:
        "覆盖选择能力、可归于我们之事、印象与赞同、三类训练、宇宙秩序和社会职责，突出其自由模型的实践力量与受害者责备风险。",
      revision: 1,
    },
  },
  {
    id: "philosopher:augustine",
    slug: "augustine",
    nameZh: "奥古斯丁",
    nameEn: "Augustine of Hippo",
    life: {
      display: "354—430",
      born: 354,
      died: 430,
    },
    era: "late-antique-medieval",
    coverageLevel: "deep",
    traditions: ["教父哲学", "基督教哲学", "奥古斯丁主义", "意志哲学"],
    questionIds: [
      "question:freedom",
      "question:self",
      "question:good-life",
      "question:reality",
      "question:knowledge",
      "question:justice",
    ],
    coreQuestion:
      "如果一切存在来自善的上帝，恶从何而来；如果人的意志被习惯和罪分裂，又凭什么归责并可能获得自由？",
    oneSentence:
      "奥古斯丁把自由从一次选择推进为意志的归属、方向与能力问题：人会自愿地形成束缚自己的爱与习惯，而真正向善的自由在其成熟思想中需要恩典医治。",
    whyItMatters:
      "他准确描述了人明知较好方向却无法全心选择的经验，并把责任、习惯、爱、自我认识和救助需要连在一起。由此产生的张力至今仍尖锐：行为属于我，不等于我拥有同等行动能力；需要帮助，也不必取消责任。其神学答案影响巨大，却必须作为有争议的传统主张呈现。",
    historicalContext:
      "奥古斯丁生活在罗马帝国晚期，先后经历摩尼教、怀疑主义与新柏拉图主义思想影响，皈依基督教后任希波主教。他早期反摩尼教著作《论自由选择》要保全上帝的善与人的责任；此后对《罗马书》的解释、个人皈依经验及反伯拉纠论战，使他越来越强调原罪、习惯性无力和恩典优先。其自由理论不是一次定稿，而是在哲学论证、经文解释和教会争论中持续发展。",
    chapters: [
      {
        title: "恶不是一种与善对抗的实体",
        body:
          "为摆脱摩尼教式善恶二元论，奥古斯丁接受并改造柏拉图主义的存在等级：一切存在者就其存在而言是善的，因为它们来自善的创造者；恶不是另一种自立本质，而是某种应有善的败坏或缺失。这个本体论框架把道德恶的来源转向受造意志的失序。意志追求的对象本身可能是有限善，罪却发生在它背离更高且共同的善、把较低或私人之善置于错误位置时。",
      },
      {
        title: "自由选择为何是中间之善",
        body:
          "《论自由选择》从一个尖锐反问展开：如果人用自由选择犯罪，上帝为什么还要赐予它？奥古斯丁的回答是，没有自由选择就不能正当地生活，因而它本身是善；但它不像德性那样只能被正确使用，而是一种可以转向更高善或沉溺较低善的中间之善。道德恶不需归于创造意志能力的上帝，而归于意志对秩序的背离。责任由此要求行为确实属于行动者，而不要求选择能力本身是最高善。",
      },
      {
        title: "从选择到分裂意志",
        body:
          "成熟的奥古斯丁不满足于说明人有选择。他在自我叙述中分析一种更困难的状态：相反欲求都属于同一个我，过去自愿重复的习惯已经形成近似必然的牵引，人看见较好的生活却不能完整地愿望它。意志不是被一个外来邪恶实体劫持，而是在自身之内分裂。这使自由与责任分开层次：行为仍可能是自愿且可归属的，行动者实现较好意愿的能力却已经受损，单纯增加选项不能治愈这种无力。",
      },
      {
        title: "恩典、自由与未消失的张力",
        body:
          "在后期反伯拉纠语境中，奥古斯丁强调堕落的人不能单凭自身发动通向终极善的正确意志，恩典不是外部强迫，而是从内部释放、重新整合并改变意志所爱。这样理解的圆满自由不是善恶之间保持中立，而是能够稳定地爱善。然而，若恩典的给予不由人的先行功绩决定，罪责、公平和预定便形成持久难题。专业呈现不能用早期自由选择论掩盖后期转向，也不能把后期观点简化成他彻底否认意志归属。",
      },
    ],
    claims: [
      {
        id: "claim:augustine-free-choice-intermediate-good",
        title: "自由选择是一种可被误用的善",
        statement:
          "自由选择是正当行动的必要条件，因而作为受造能力本身是善；它又能转向不变的共同善或较低的私人善，所以是可能被错误使用的中间之善。",
        status: "primary-text",
        evidence: [
          {
            sourceId: "source:augustine-free-choice",
            locator: "II.18–20 (2.47–54)",
            support: "direct",
          },
          {
            sourceId: "source:sep-augustine",
            locator: "§7.4 Will and Freedom",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:augustine-evil-is-privation",
        title: "恶是善的缺失而非独立实体",
        statement:
          "受造本性就其存在而言为善，恶是本性应有秩序和完善的败坏；道德恶尤其表现为意志从较高共同善向较低或私人之善的无序背离。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:augustine-free-choice",
            locator: "III.13 (3.36–38)",
            support: "interpretive",
          },
          {
            sourceId: "source:sep-augustine",
            locator: "§7.5 Will and Evil",
            support: "interpretive",
          },
        ],
      },
      {
        id: "claim:augustine-grace-liberates-will",
        title: "成熟自由观把恩典理解为意志的释放",
        statement:
          "奥古斯丁后期认为堕落和习惯严重损害人向善的能力，恩典从内部医治而非外部强迫意志；这一发展保留意志归属，却改变了仅凭自然选择能力足以向善的早期乐观印象。",
        status: "scholarly-consensus",
        evidence: [
          {
            sourceId: "source:augustine-free-choice",
            locator: "III.18–19 (3.52–54)",
            support: "contextual",
            note: "早期文本已以无知和困难说明堕落处境中的能力损伤。",
          },
          {
            sourceId: "source:sep-augustine",
            locator: "§7.4 Will and Freedom; §7.6 Grace, Predestination and Original Sin",
            support: "interpretive",
          },
        ],
      },
    ],
    concepts: [
      {
        id: "concept:augustine-free-choice",
        labelZh: "意志的自由选择",
        originalTerm: "liberum voluntatis arbitrium",
        language: "拉丁语",
        alternateTranslations: ["自由决断", "自由选择", "意志自由裁断"],
        definition:
          "行动者能够自愿转向不同对象并使行动归属于自己的选择能力；在早期论证中，它使正当生活与可归责的犯罪同时成为可能。",
        boundary:
          "它不等同于成熟意义上稳定行善的自由 libertas，也不等同于当代形而上学中完全不受先前原因影响的选择瞬间。",
        evidence: [
          {
            sourceId: "source:augustine-free-choice",
            locator: "I.12 (1.25–26); II.18–20 (2.47–54)",
            support: "direct",
          },
          {
            sourceId: "source:sep-augustine",
            locator: "§7.4 Will and Freedom",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:augustine-will",
        labelZh: "意志",
        originalTerm: "voluntas",
        language: "拉丁语",
        alternateTranslations: ["意愿", "意欲"],
        definition:
          "灵魂向所欲对象运动并体现其爱的总体方向的能动维度；它使相反欲求可以都属于同一自我，也让习惯形成的无力仍是第一人称的无力。",
        boundary:
          "意志不是完全透明、永远统一或能够凭命令实现任何愿望的执行器；奥古斯丁恰恰用分裂、习惯和恩典揭示它的有限性。",
        evidence: [
          {
            sourceId: "source:augustine-free-choice",
            locator: "III.1–3 (3.1–8); III.18 (3.52)",
            support: "direct",
          },
          {
            sourceId: "source:sep-augustine",
            locator: "§7.3 Love; §7.4 Will and Freedom",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:augustine-privation",
        labelZh: "善的缺失",
        originalTerm: "privatio boni",
        language: "拉丁语",
        alternateTranslations: ["善之匮乏", "善的败坏"],
        definition:
          "恶不是一种自立实体，而是本来应当存在的秩序、能力或完善发生败坏；存在者作为存在者仍在某种程度上是善的。",
        boundary:
          "缺失论不是说痛苦和暴行不真实，也不自动解释每种自然恶为何被允许；它首先是否定恶拥有与善对等的本体地位。",
        evidence: [
          {
            sourceId: "source:augustine-free-choice",
            locator: "III.13 (3.36–38)",
            support: "interpretive",
          },
          {
            sourceId: "source:sep-augustine",
            locator: "§7.5 Will and Evil",
            support: "interpretive",
          },
        ],
      },
      {
        id: "concept:augustine-grace",
        labelZh: "恩典",
        originalTerm: "gratia",
        language: "拉丁语",
        alternateTranslations: ["神恩", "恩宠"],
        definition:
          "不由人的先行功绩挣得、却能在内部唤起并医治意志的神圣帮助，使受习惯和罪束缚的人重新能够爱与实行较高之善。",
        boundary:
          "它不是外部暴力迫使人违背所愿，也不能在世俗应用中直接替换心理治疗或社会支持；其神学真实性属于信仰与哲学争论。",
        evidence: [
          {
            sourceId: "source:augustine-free-choice",
            locator: "III.18–19 (3.52–54)",
            support: "contextual",
          },
          {
            sourceId: "source:sep-augustine",
            locator: "§7.4 Will and Freedom; §7.6 Grace, Predestination and Original Sin",
            support: "interpretive",
          },
        ],
      },
    ],
    arguments: [
      {
        id: "argument:augustine-free-choice-is-good",
        title: "自由选择为何不是恶的赠礼",
        reconstructionStatus: "text-explicit",
        premises: [
          "公正生活要求行动者能够自愿选择并实行正当行为，没有选择能力就不能以正当方式生活。",
          "使一种真正善的活动成为可能的受造能力本身属于善，能力被误用不等于能力的来源为恶。",
          "自由选择既能依附不变的共同善，也能背离它而追逐较低、外在或私人之善，因此其价值处于可正用也可误用的中间层级。",
        ],
        hiddenAssumption:
          "上帝创造的每种能力都按其本性拥有善的用途，而道德恶能够完全归于受造意志的无序运动。",
        conclusion:
          "上帝给予自由选择是合宜的；道德恶的责任落在意志的错误使用，而不落在这项能力作为善的创造来源。",
        strongestObjection:
          "若全知创造者预见能力将造成巨大恶，并能创造不同条件，仅说明能力有善用并不足以解除创造者对风险结构和后果的责任。",
        reply:
          "奥古斯丁的论证成功区分能力、使用与缺失，但完整神义论还需说明为何这个风险世界总体值得创造；《论自由选择》的回答不能终结该质疑。",
        evidence: [
          {
            sourceId: "source:augustine-free-choice",
            locator: "II.1 (2.1–3); II.18–20 (2.47–54)",
            support: "direct",
          },
          {
            sourceId: "source:sep-augustine",
            locator: "§7.4 Will and Freedom; §7.5 Will and Evil",
            support: "interpretive",
          },
        ],
      },
      {
        id: "argument:augustine-foreknowledge-does-not-compel",
        title: "预知不等于强迫意志",
        reconstructionStatus: "standard-scholarly-reconstruction",
        premises: [
          "神的预知若无误，未来意志行为会按被预知的方式发生，但无误性本身尚未说明行为由外力强迫。",
          "当某人预知另一行动者将自愿行动时，预知的内容恰是该行动作为行动者自己的意愿发生。",
          "必要地为真的关于行动之知识，与行动在因果和能动意义上出于谁，是两个不同问题。",
        ],
        hiddenAssumption:
          "一个事件可以在真值或认识意义上确定，同时仍在相关能动意义上由行动者自愿发动。",
        conclusion:
          "神对未来意志行为的无误预知不会仅凭其为预知，就把自愿行动转变成被迫行动或取消其归责。",
        strongestObjection:
          "若过去关于未来的神圣知识已经不可改变，行动者似乎不再能够采取其他行动；只区分认识与强迫，未必保住另选可能性。",
        reply:
          "论证保住的是行动来源和自愿性，而非显然保住同条件下的另选能力；这也预示奥古斯丁后期将自由更多理解为意志被医治后向善的能力。",
        evidence: [
          {
            sourceId: "source:augustine-free-choice",
            locator: "III.1–3 (3.1–8)",
            support: "direct",
          },
          {
            sourceId: "source:sep-augustine",
            locator: "§7.4 Will and Freedom",
            support: "interpretive",
          },
        ],
      },
    ],
    misreadings: [
      {
        misreading: "奥古斯丁始终坚持一种完全相同的自由意志理论，早期文本足以代表其成熟立场。",
        correction:
          "他的重心从反摩尼教时期对选择归属和责任的辩护，发展到对堕落、分裂意志与恩典优先的强调；连续性与变化都必须呈现。",
      },
      {
        misreading: "恩典意味着上帝替人行动，所以奥古斯丁后来彻底否认意愿属于行动者，也取消一切责任。",
        correction:
          "他把恩典理解为医治并释放意志，使人自愿地转向善，而不是强迫人违背所愿；但恩典、预定与公平的张力真实存在，不能用一句相容就消除。",
      },
    ],
    works: [
      {
        id: "work:augustine-free-choice",
        titleZh: "论自由选择",
        titleOriginal: "De libero arbitrio",
        year: "388—395",
        readingGuide:
          "按三卷的问题推进阅读：恶行与责任、自由选择作为中间之善、预知和堕落处境；同时标记不同写作阶段，避免把全书视作一次完成的论证。",
      },
      {
        id: "work:augustine-confessions",
        titleZh: "忏悔录",
        titleOriginal: "Confessiones",
        year: "约 397—400",
        readingGuide:
          "将第七卷的恶与存在、第八卷的分裂意志和第十卷的自我不透明连读；它不是现代自传，而是面向上帝展开的哲学—神学自我审查。",
      },
    ],
    contemporaryApplication: {
      title: "区分愿望归属与实现能力",
      body:
        "面对拖延、成瘾或反复破坏关系的行为，可以分别记录：哪些欲望确实属于我，它们如何由重复行动变成习惯，我认同的较好方向是什么，我当前缺少哪些实现能力和外部帮助。这样既不把我做过的事推给一个外来坏自我，也不假设只要真心想改就能立刻改变；责任可以表现为承认归属、寻求帮助和重建能力。",
      boundary:
        "奥古斯丁的原罪与恩典属于特定神学体系，不能伪装成临床诊断；对成瘾、抑郁、强迫或创伤应寻求专业支持，也不能以罪责语言加重污名或忽略物质环境。",
    },
    sourceIds: ["source:augustine-free-choice", "source:sep-augustine"],
    editorial: {
      status: "reviewed",
      scope:
        "以《论自由选择》为主要文本，结合权威研究呈现恶的缺失、意志、自由选择、习惯、恩典及思想发展，明确标出早晚期差异与神学边界。",
      revision: 1,
    },
  },
] satisfies Philosopher[];
