# 技术架构

## 架构目标

第一版采用静态内容优先、本地个人状态优先的架构。专业内容需要可审查、可版本化和可在构建时失败；私人文字不需要为了“产品完整”而先进入服务器。

## 技术栈

| 层 | 当前选择 | 作用 |
| --- | --- | --- |
| 应用框架 | Next.js 16 + React 19 + vinext | 路由、服务端内容组合、客户端交互与 Cloudflare 构建 |
| 内容契约 | TypeScript + Zod | 运行时解析、静态类型和错误信息 |
| 地图 | `@xyflow/react` | 可缩放画布、节点、类型化边和交互检查器 |
| 本地状态 | IndexedDB + `idb-keyval` | 判断快照、理由修订、笔记、收藏与路径进度 |
| 搜索 | MiniSearch | 浏览器内的人物、概念和问题检索 |
| 图标 | Lucide React | 一致、可隐藏于辅助技术的界面图标 |
| 测试与门禁 | Vitest、ESLint、内容检查脚本、生产构建 | 防止结构、类型、渲染和引用回归 |

## 分层

```text
content/
  catalog.ts              组合原始知识目录
  philosophers/           分时期维护的深度条目
  questions.ts            根本问题
  relations.ts            独立关系断言
  sources.ts              来源与权利状态
  layout.ts               地图编辑坐标

lib/domain/schema.ts       领域 schema 和导出类型
lib/content/catalog.ts     解析后的只读目录与查询函数
lib/personal/model.ts      个人档案 schemaVersion 1
lib/personal/repository.ts IndexedDB 读写、导入与导出

components/                客户端交互单元
app/                       路由、元数据与服务端页面组合
scripts/content/check.ts   跨实体完整性检查
```

依赖方向应保持单向：`content → schema`，`lib/content → content + schema`，页面与组件读取 `lib/content`；通用组件不反向修改知识源。

## 内容构建数据流

```mermaid
flowchart LR
  T[TypeScript 内容模块] --> Z[CatalogSchema.parse]
  Z --> X[跨实体完整性检查]
  X --> B[vinext 生产构建]
  Z --> Q[查询函数与 Map]
  Q --> S[服务端页面]
  Q --> C[客户端地图/比较/搜索]
```

`npm run build` 先执行 `npm run content:check`，再执行 vinext 构建。结构错误、重复 ID、失效问题引用、缺失来源、关系端点错误或深度下限不足都会显式阻止构建。

## 服务端与客户端边界

哲学家目录、来源和页面主体是版本化公开内容，可在服务端组合并静态生成。地图、搜索、路径、比较和个人空间需要浏览器事件或本地存储，因此作为客户端组件运行。

内容目录在模块加载时由 Zod 解析。交互组件接收已验证的数据，不直接读取散落文件。动态哲学家路由通过目录生成静态参数，新增合规条目后无需手写页面路由。

## 个人数据

当前个人档案使用 `schemaVersion: 1`：

```text
stances             判断、理由、确信程度和情境
revisions           从某个快照到另一个快照的触发与说明
notebook            笔记及关联实体
bookmarks           收藏实体 ID
completedJourneys   完成路径 ID
```

存储键为 `philosophy-map:personal:v1`。当前实现没有账户、服务端用户表、用户内容上传或云同步；`.openai/hosting.json` 中 D1 与 R2 均为 `null`。JSON 导入只做基础版本和数组检查，并以导入档案替换当前档案。未来增强导入前必须增加完整 schema 校验、迁移和冲突策略。

## 搜索与地图

搜索索引在浏览器中从已验证目录构建，适合当前内容规模。地图使用手工维护的 `MapLayout` 坐标，保证叙事可控；关系按当前问题过滤，置信和后设性质通过线型表达。

当内容量显著增长时，应先做分区、语义缩放和按需索引，再考虑把完整图直接交给自动布局。自动布局不能替代编辑对思想史叙事的责任。

## 部署形态

仓库由 vinext/Vite 构建为 Cloudflare 兼容应用，当前不依赖 D1、R2 或应用密钥。开发命令把 Wrangler 日志和本地状态保留在项目目录。部署前最低门禁是：

```bash
npm run content:check
npm run lint
npm test
```

## 演进边界

以下变化属于架构升级，不能作为普通 UI 功能静默加入：

- 账户、跨设备同步或服务端个人档案；
- 用户回答遥测、推荐模型或任何第三方分析；
- 从 Git 内容迁移到 CMS 或数据库；
- AI 动态生成对用户可见的哲学解释；
- 个人档案 schema 版本升级；
- D1、R2、向量索引或付费外部 API。

每项升级都必须先更新产品边界、隐私说明、威胁模型、迁移方案和失败策略，并保留可导出的用户数据。
