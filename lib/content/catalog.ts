import { rawCatalog } from "@/content/catalog";
import { CatalogSchema } from "@/lib/domain/schema";

export const catalog = CatalogSchema.parse(rawCatalog);

export const philosophersBySlug = new Map(
  catalog.philosophers.map((philosopher) => [philosopher.slug, philosopher]),
);

export const philosophersById = new Map(
  catalog.philosophers.map((philosopher) => [philosopher.id, philosopher]),
);

export const questionsById = new Map(
  catalog.questions.map((question) => [question.id, question]),
);

export const sourcesById = new Map(
  catalog.sources.map((source) => [source.id, source]),
);

export function getPhilosopher(slug: string) {
  return philosophersBySlug.get(slug);
}

export function getRelationsFor(entityId: string) {
  return catalog.relations.filter(
    (relation) =>
      relation.sourceId === entityId || relation.targetId === entityId,
  );
}

export function getQuestionPhilosophers(questionId: string) {
  return catalog.philosophers.filter((philosopher) =>
    philosopher.questionIds.includes(questionId),
  );
}
