# 知识模型

## 模型目标

知识模型必须同时支持三件事：内容能够被编辑和审查；地图能够表达关系与不确定性；页面和互动能够复用同一份事实，而不是维护多套互相漂移的文案。

`lib/domain/schema.ts` 是机器可执行的领域契约，`content/` 是受 Git 管理的数据源，`scripts/content/check.ts` 负责 schema 之外的跨实体完整性。

## 实体图

```mermaid
flowchart LR
  Q[Question 根本问题] -->|questionIds| P[Philosopher 哲学家]
  P --> C[Concept 概念]
  P --> A[Argument 论证]
  P --> W[Work 作品]
  P --> CL[Claim 主张]
  R[Relation 关系断言] -->|sourceId / targetId| P
  R --> Q
  CL --> E[EvidenceRef 证据引用]
  C --> E
  A --> E
  R --> E
  E --> S[Source 来源]
  L[MapLayout 编辑布局] --> P
```

关系不是从人物对象里顺手写出的一段描述，而是一等实体。来源也不是页面脚注字符串，而是带类型、权利状态和可选链接的实体。

## ID 约定

所有可被关系或引用指向的实体采用稳定、语义化 ID：

```text
philosopher:kant
concept:kant-autonomy
question:freedom
argument:hume-compatibilism
work:kant-groundwork
source:kant-groundwork
```

- 实体 ID 必须匹配 `kind:slug`；
- 来源 ID 必须匹配 `source:slug`；
- 主张和关系分别使用 `claim:slug` 与 `relation:slug`；
- ID 一旦公开，应尽量保持稳定。名称或译法变化不等于 ID 变化；
- slug 使用小写英文字母、数字与连字符。

## 核心实体

### Philosopher

哲学家条目包含身份与年代、传统、根本问题、核心问题、一句话答案、历史语境、章节、主张、概念、论证、误读、作品、当代应用、来源和编辑元数据。

`coverageLevel` 有三档：

- `deep`：满足主题深度页要求；当前校验额外要求至少 3 个章节、3 个概念和 2 个可重构论证；
- `overview`：用于建立版图，但不应伪装成深度条目；
- `bridge`：用于解释传统、时期或问题之间的过渡。

当前 12 位哲学家均为 `deep`，编辑状态均为 `reviewed`，不是 `published`。

### Claim

主张保存可理解的陈述、归属状态和至少一条证据。机器字段 `status` 包括：

- `primary-text`
- `scholarly-consensus`
- `contested-interpretation`
- `editorial-synthesis`
- `contemporary-application`

状态回答“这句话以什么资格出现”，证据回答“它凭什么成立”。两者不能互相替代。

### Concept

概念同时保存中文标签、原文术语、语言、其他译法、定义、边界和证据。`boundary` 用于说明它不等于哪些日常词义或邻近概念，防止搜索和比较把同名术语误当成同一概念。

### Argument

论证保存至少两个前提、可选的隐含假设、结论、最强反对意见、可选回应和证据。`reconstructionStatus` 明确区分：

- `text-explicit`：文本结构相对明示；
- `standard-scholarly-reconstruction`：可靠研究中稳定使用的重构；
- `editorial-teaching-reconstruction`：为了学习而做的编辑性重构。

### Relation

关系使用可读句式：`sourceId` 对 `targetId` 做出 `kind` 所描述的关系。例如“亚里士多德批评柏拉图”。`sourceId → targetId` 表示断言的语法方向，不自动表示思想传播的时间或因果方向。

关系类型：

- `documented-influence`：有文本或可靠史料支持的影响；
- `inherits`：保留关键问题、框架或承诺；
- `criticizes`：针对某个主张或方法提出批评；
- `develops`：在保留核心的前提下继续展开；
- `reframes`：更换问题语言、解释框架或分析单位；
- `rejects`：明确拒绝关键前提；
- `question-shift`：把争论转移到另一层问题；
- `parallel-comparison`：项目或后世研究做出的比较，不暗示历史接触。

每条关系还必须保存摘要、涉及的问题、置信等级和证据。置信等级为 `direct-evidence`、`scholarly-consensus`、`strong-inference`、`interpretive` 或 `contested`。关系类型与置信等级是两个维度：某条“批评”也可能只有解释性把握。

### Source 与 EvidenceRef

`Source` 记录来源类型、作者、题名、年份、出版者、链接和权利状态。当前权利状态包括：

- `public-domain`
- `open-access-link-only`
- `copyrighted-citation-only`

`EvidenceRef` 连接内容与来源，并保存定位、支持方式和可选说明。`support` 的 `direct`、`interpretive`、`contextual` 描述这条来源如何支持当前断言，不是整体学术质量评分。

## 编辑证据等级与机器字段的关系

方法页使用 A–E 作为面向编辑者和读者的判断量表：

- A：原始文本明确支持；
- B：文本基础与学术共识共同支持；
- C：有可靠研究支持的解释；
- D：重要但存在替代读法的争议解释；
- E：教学重构或当代推演。

A–E 当前不是单独存储的 schema 字段，而是由 `Claim.status`、`Argument.reconstructionStatus`、`Relation.certainty`、`EvidenceRef.support` 和具体来源共同表达。不要把 A–E 简化成单一数字，除非未来能够保持这些维度的信息。

## 跨实体完整性

`npm run content:check` 在 Zod 解析之外检查：

- 来源、问题、哲学家、slug、关系、主张和论证 ID 唯一；
- 哲学家引用的问题和证据来源存在；
- 关系端点、关系证据与地图布局实体存在；
- `deep` 条目满足章节、概念和论证的额外下限。

当前基线是 12 位深度哲学家、17 条关系、26 个来源和 7 个问题。数量只是完整性快照，不是内容质量的替代指标。

## 扩展原则

1. 先补来源实体，再写内容；
2. 先说明问题与覆盖范围，再选择人物；
3. 不复用概念 ID 来掩盖不同哲学家对同一词的不同定义；
4. 新关系必须能读成明确句子，并回答“在哪个问题上、凭什么”；
5. 地图坐标是编辑布局，不是假装客观的数学距离；
6. schema 变更必须同时考虑旧内容、个人档案版本和导入兼容性。
