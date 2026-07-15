import { rawCatalog } from "../../content/catalog";
import { CatalogSchema } from "../../lib/domain/schema";

const result = CatalogSchema.safeParse(rawCatalog);

if (!result.success) {
  console.error("内容结构校验失败：");
  console.error(result.error.issues);
  process.exit(1);
}

const catalog = result.data;
const errors: string[] = [];

function unique(label: string, values: string[]) {
  const seen = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) errors.push(`${label} 重复：${value}`);
    seen.add(value);
  }
}

unique("来源 ID", catalog.sources.map((item) => item.id));
unique("问题 ID", catalog.questions.map((item) => item.id));
unique("哲学家 ID", catalog.philosophers.map((item) => item.id));
unique("哲学家 slug", catalog.philosophers.map((item) => item.slug));
unique("关系 ID", catalog.relations.map((item) => item.id));
unique(
  "主张 ID",
  catalog.philosophers.flatMap((item) => item.claims.map((claim) => claim.id)),
);
unique(
  "论证 ID",
  catalog.philosophers.flatMap((item) => item.arguments.map((argument) => argument.id)),
);

const sourceIds = new Set(catalog.sources.map((source) => source.id));
const questionIds = new Set(catalog.questions.map((question) => question.id));
const philosopherIds = new Set(catalog.philosophers.map((item) => item.id));
const entityIds = new Set<string>([
  ...philosopherIds,
  ...questionIds,
  ...catalog.philosophers.flatMap((item) => [
    ...item.concepts.map((concept) => concept.id),
    ...item.arguments.map((argument) => argument.id),
    ...item.works.map((work) => work.id),
  ]),
]);

for (const philosopher of catalog.philosophers) {
  if (philosopher.coverageLevel === "deep") {
    if (philosopher.arguments.length < 2) {
      errors.push(`${philosopher.nameZh} 缺少至少两个可重构论证`);
    }
    if (philosopher.concepts.length < 3) {
      errors.push(`${philosopher.nameZh} 缺少至少三个核心概念`);
    }
    if (philosopher.chapters.length < 3) {
      errors.push(`${philosopher.nameZh} 缺少至少三个深度章节`);
    }
  }

  for (const questionId of philosopher.questionIds) {
    if (!questionIds.has(questionId)) {
      errors.push(`${philosopher.nameZh} 引用了不存在的问题 ${questionId}`);
    }
  }

  const evidence = [
    ...philosopher.claims.flatMap((item) => item.evidence),
    ...philosopher.concepts.flatMap((item) => item.evidence),
    ...philosopher.arguments.flatMap((item) => item.evidence),
  ];
  for (const ref of evidence) {
    if (!sourceIds.has(ref.sourceId)) {
      errors.push(`${philosopher.nameZh} 引用了不存在的来源 ${ref.sourceId}`);
    }
  }
}

for (const relation of catalog.relations) {
  if (!entityIds.has(relation.sourceId)) {
    errors.push(`${relation.id} 的起点不存在：${relation.sourceId}`);
  }
  if (!entityIds.has(relation.targetId)) {
    errors.push(`${relation.id} 的终点不存在：${relation.targetId}`);
  }
  for (const ref of relation.evidence) {
    if (!sourceIds.has(ref.sourceId)) {
      errors.push(`${relation.id} 引用了不存在的来源 ${ref.sourceId}`);
    }
  }
}

for (const item of catalog.layout) {
  if (!philosopherIds.has(item.entityId)) {
    errors.push(`地图布局引用了不存在的哲学家 ${item.entityId}`);
  }
}

if (errors.length > 0) {
  console.error("内容完整性校验失败：");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

const deepCount = catalog.philosophers.filter(
  (item) => item.coverageLevel === "deep",
).length;

console.log(
  `内容校验通过：${catalog.philosophers.length} 位哲学家（${deepCount} 位深度）、${catalog.relations.length} 条有证据关系、${catalog.sources.length} 个来源。`,
);
