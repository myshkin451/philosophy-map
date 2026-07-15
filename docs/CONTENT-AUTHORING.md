# 内容扩展手册

这份手册描述怎样在不复制页面骨架、不破坏证据链的前提下扩展哲学家、概念、论证、问题和关系。开始前请先阅读[知识模型](KNOWLEDGE-MODEL.md)与[编辑标准](EDITORIAL-STANDARD.md)。

## 先决定扩展单位

不要从“再加一个名人节点”开始。先写清：

- 用户正在面对哪个根本问题；
- 新人物在该问题上提供了什么不可替代的分叉；
- 当前条目是 `deep`、`overview` 还是 `bridge`；
- 这次覆盖哪些著作和阶段，明确不覆盖哪些；
- 新内容需要哪些一手文本、学术研究和版权判断。

只有当一位人物能够连接现有问题或补足明确缺口时，才进入地图。

## 推荐编辑顺序

### 1. 登记来源

在 `content/sources.ts` 增加 `Source`。先确认类型、书目信息、直接链接和 `rightsStatus`，再写正文。

```ts
{
  id: "source:example-primary",
  type: "primary-text",
  author: "Author",
  title: "Work",
  year: "1900",
  rightsStatus: "copyrighted-citation-only",
  note: "只使用标准定位与原创释义，不复刻现代译文。",
}
```

来源记录不等于授权副本。若只允许链接或引用，不要把全文、译文或图片放进仓库。

### 2. 复用或新增根本问题

优先复用 `content/questions.ts` 中的 7 个问题。新增问题必须足够根本，能够组织多位哲学家的真实分歧，并包含 stakes、prompt 和可访问的十六进制颜色；不要为单篇文章创建一次性问题。

### 3. 编写哲学家条目

在合适的 `content/philosophers/*.ts` 中加入对象，或在内容规模需要时创建新的分期文件并更新 `content/philosophers/index.ts`。

建议写作次序：

1. `coreQuestion`、`oneSentence`、`whyItMatters` 和 `editorial.scope`；
2. `historicalContext` 与章节；
3. 主张与证据；
4. 概念、原文术语、译法与边界；
5. 论证、隐含承诺、最强反对意见与回应；
6. 误读、作品与当代应用；
7. `sourceIds` 和编辑元数据。

`deep` 条目必须至少有 3 个章节、3 个概念和 2 个论证；实际质量还需满足[编辑标准](EDITORIAL-STANDARD.md)的完整清单。

### 4. 创建关系断言

在 `content/relations.ts` 单独创建关系。先把它读成一句话：

> `sourceId` 在哪些问题上，以何种方式，关联 `targetId`？

然后选择 `kind` 与 `certainty`。证据必须支持关系本身；分别证明两个人存在，不等于证明他们之间有关系。

```ts
{
  id: "relation:example-criticizes-example",
  sourceId: "philosopher:example-later",
  targetId: "philosopher:example-earlier",
  kind: "criticizes",
  summary: "至少三十字，说明被批评的具体前提、保留了什么以及改变了什么。",
  certainty: "direct-evidence",
  questionIds: ["question:knowledge"],
  evidence: [{
    sourceId: "source:example-primary",
    locator: "标准卷章节定位",
    support: "direct",
  }],
}
```

不确定是否存在历史接触时，使用 `parallel-comparison` 或暂不建边，不要使用 `documented-influence`。

### 5. 增加地图布局

在 `content/layout.ts` 为可见哲学家加入唯一坐标与 `importance`。坐标用于阅读叙事和避免遮挡，不表示可量化的思想距离。新增节点后同时检查所有问题透镜，而不仅是默认自由透镜。

### 6. 检查衍生体验

哲学家详情页会自动使用结构化内容，但以下体验可能需要人工更新：

- 比较工具中的“第一处分歧”预写解释；
- 主题路径的立场卡、论证任务和反馈；
- 首页主题文案与统计；
- 搜索关键词、方法页范围与路线图；
- 与被修改实体相关的个人笔记提示。

不要在互动组件里复制一份完整哲学家解释；能从目录读取的内容应保持单一来源。

## 修订已有内容

- 小的标点和不改变含义的修正可保持修订号；
- 解释、范围、主张、概念边界、论证或来源发生实质变化时递增 `editorial.revision`；
- 状态只能反映真实审阅进度，不能因准备发布网站而批量改成 `published`；
- 修改某一主张后，检索其概念、关系、比较和路径是否引用了旧解释。

## 验证

```bash
npm run content:check
npm run lint
npm test
```

自动检查之外，至少手工完成：

- 阅读条目从核心问题到来源是否形成连贯论证；
- 打开每条外部链接并核对定位；
- 检查问题透镜下的地图与文本大纲；
- 用键盘走过受影响的互动；
- 在窄屏确认长术语、原文、表格和论证卡不溢出；
- 由另一位审阅者核对争议状态、译法与版权边界。

## 提交清单

- [ ] 选择人物的理由来自问题缺口，而不是知名度；
- [ ] `editorial.scope` 具体说明覆盖和不覆盖内容；
- [ ] 一手与二手来源已登记，权利状态真实；
- [ ] 每条主张、概念、论证和关系都能返回证据；
- [ ] 术语具有原文、译法和边界；
- [ ] 论证包含最强反对意见；
- [ ] 历史影响与后设比较没有混淆；
- [ ] 地图、比较、路径和文档没有留下旧说法；
- [ ] 修订号和编辑状态已按事实更新；
- [ ] 自动门禁和人工审阅均已记录。
