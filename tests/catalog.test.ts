import { describe, expect, it } from "vitest";

import { rawCatalog } from "../content/catalog";
import {
  catalog,
  getPhilosopher,
  getQuestionPhilosophers,
  getRelationsFor,
  philosophersById,
  philosophersBySlug,
  questionsById,
  sourcesById,
} from "../lib/content/catalog";
import {
  CatalogSchema,
  EntityIdSchema,
  EvidenceRefSchema,
  RelationSchema,
  SourceSchema,
} from "../lib/domain/schema";
import { PersonalSnapshotSchema, emptyPersonalSnapshot } from "../lib/personal/model";

function expectUnique(values: string[]) {
  expect(new Set(values).size).toBe(values.length);
}

describe("catalog schema", () => {
  it("parses the complete authored catalog", () => {
    const result = CatalogSchema.safeParse(rawCatalog);

    expect(result.success).toBe(true);
    expect(catalog.philosophers).toHaveLength(12);
    expect(catalog.relations).toHaveLength(17);
    expect(catalog.questions).toHaveLength(7);
    expect(catalog.sources).toHaveLength(26);
  });

  it("enforces stable typed identifiers and evidence values", () => {
    expect(EntityIdSchema.safeParse("philosopher:kant").success).toBe(true);
    expect(EntityIdSchema.safeParse("kant").success).toBe(false);
    expect(EntityIdSchema.safeParse("claim:kant-autonomy").success).toBe(false);

    expect(
      EvidenceRefSchema.safeParse({
        sourceId: "source:kant-groundwork",
        locator: "Groundwork III",
        support: "direct",
      }).success,
    ).toBe(true);
    expect(
      EvidenceRefSchema.safeParse({
        sourceId: "source:kant-groundwork",
        locator: "",
        support: "certain",
      }).success,
    ).toBe(false);
  });

  it("rejects malformed sources and relations", () => {
    const validSource = catalog.sources[0];
    const validRelation = catalog.relations[0];

    expect(SourceSchema.safeParse({ ...validSource, url: "not-a-url" }).success).toBe(false);
    expect(
      RelationSchema.safeParse({
        ...validRelation,
        kind: "vaguely-related-to",
      }).success,
    ).toBe(false);
    expect(
      RelationSchema.safeParse({
        ...validRelation,
        summary: "太短",
      }).success,
    ).toBe(false);
  });
});

describe("editorial completeness", () => {
  it("ships twelve genuinely deep philosopher dossiers", () => {
    expect(catalog.philosophers.every((item) => item.coverageLevel === "deep")).toBe(true);

    for (const philosopher of catalog.philosophers) {
      expect(philosopher.chapters.length, philosopher.nameZh).toBeGreaterThanOrEqual(3);
      expect(philosopher.claims.length, philosopher.nameZh).toBeGreaterThanOrEqual(2);
      expect(philosopher.concepts.length, philosopher.nameZh).toBeGreaterThanOrEqual(3);
      expect(philosopher.arguments.length, philosopher.nameZh).toBeGreaterThanOrEqual(2);
      expect(philosopher.misreadings.length, philosopher.nameZh).toBeGreaterThanOrEqual(1);
      expect(philosopher.sourceIds.length, philosopher.nameZh).toBeGreaterThanOrEqual(2);
    }
  });

  it("keeps catalog, claim, argument, and relation identifiers unique", () => {
    expectUnique(catalog.sources.map((item) => item.id));
    expectUnique(catalog.questions.map((item) => item.id));
    expectUnique(catalog.philosophers.map((item) => item.id));
    expectUnique(catalog.philosophers.map((item) => item.slug));
    expectUnique(catalog.relations.map((item) => item.id));
    expectUnique(catalog.philosophers.flatMap((item) => item.claims.map((claim) => claim.id)));
    expectUnique(
      catalog.philosophers.flatMap((item) => item.arguments.map((argument) => argument.id)),
    );
  });

  it("resolves every relation endpoint, question, layout item, and source declaration", () => {
    const philosopherIds = new Set(catalog.philosophers.map((item) => item.id));
    const questionIds = new Set(catalog.questions.map((item) => item.id));
    const sourceIds = new Set(catalog.sources.map((item) => item.id));

    for (const relation of catalog.relations) {
      expect(philosopherIds.has(relation.sourceId), `${relation.id} source`).toBe(true);
      expect(philosopherIds.has(relation.targetId), `${relation.id} target`).toBe(true);
      expect(relation.sourceId, `${relation.id} must connect distinct entities`).not.toBe(
        relation.targetId,
      );
      for (const questionId of relation.questionIds) {
        expect(questionIds.has(questionId), `${relation.id}: ${questionId}`).toBe(true);
      }
    }

    for (const philosopher of catalog.philosophers) {
      for (const questionId of philosopher.questionIds) {
        expect(questionIds.has(questionId), `${philosopher.nameZh}: ${questionId}`).toBe(true);
      }
      for (const sourceId of philosopher.sourceIds) {
        expect(sourceIds.has(sourceId), `${philosopher.nameZh}: ${sourceId}`).toBe(true);
      }
    }

    expect(catalog.layout).toHaveLength(catalog.philosophers.length);
    expectUnique(catalog.layout.map((item) => item.entityId));
    for (const item of catalog.layout) {
      expect(philosopherIds.has(item.entityId), item.entityId).toBe(true);
    }
  });

  it("resolves every claim, concept, argument, and relation evidence reference", () => {
    const sourceIds = new Set(catalog.sources.map((item) => item.id));
    const allEvidence = [
      ...catalog.philosophers.flatMap((philosopher) => [
        ...philosopher.claims.flatMap((item) => item.evidence),
        ...philosopher.concepts.flatMap((item) => item.evidence),
        ...philosopher.arguments.flatMap((item) => item.evidence),
      ]),
      ...catalog.relations.flatMap((relation) => relation.evidence),
    ];

    expect(allEvidence.length).toBeGreaterThan(100);
    for (const evidence of allEvidence) {
      expect(sourceIds.has(evidence.sourceId), evidence.sourceId).toBe(true);
      expect(evidence.locator.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("catalog query helpers", () => {
  it("indexes every catalog collection without loss", () => {
    expect(philosophersBySlug.size).toBe(catalog.philosophers.length);
    expect(philosophersById.size).toBe(catalog.philosophers.length);
    expect(questionsById.size).toBe(catalog.questions.length);
    expect(sourcesById.size).toBe(catalog.sources.length);
  });

  it("finds a philosopher by slug and returns undefined for unknown slugs", () => {
    expect(getPhilosopher("kant")?.id).toBe("philosopher:kant");
    expect(getPhilosopher("kant")?.nameZh).toContain("康德");
    expect(getPhilosopher("not-in-catalog")).toBeUndefined();
  });

  it("returns both incoming and outgoing relations for an entity", () => {
    const kantRelations = getRelationsFor("philosopher:kant");

    expect(kantRelations.length).toBeGreaterThanOrEqual(5);
    expect(
      kantRelations.some(
        (relation) =>
          relation.sourceId === "philosopher:kant" &&
          relation.targetId === "philosopher:hume",
      ),
    ).toBe(true);
    expect(
      kantRelations.some(
        (relation) =>
          relation.sourceId === "philosopher:hegel" &&
          relation.targetId === "philosopher:kant",
      ),
    ).toBe(true);
    expect(getRelationsFor("philosopher:unknown")).toEqual([]);
  });

  it("finds philosophers through a root question", () => {
    const freedomPhilosophers = getQuestionPhilosophers("question:freedom");
    const ids = freedomPhilosophers.map((item) => item.id);

    expect(ids).toContain("philosopher:spinoza");
    expect(ids).toContain("philosopher:hume");
    expect(ids).toContain("philosopher:kant");
    expect(ids).toContain("philosopher:arendt");
    expect(
      freedomPhilosophers.every((item) => item.questionIds.includes("question:freedom")),
    ).toBe(true);
    expect(getQuestionPhilosophers("question:unknown")).toEqual([]);
  });
});

describe("local personal archive", () => {
  it("accepts the versioned empty archive and rejects structurally unsafe imports", () => {
    expect(PersonalSnapshotSchema.safeParse(emptyPersonalSnapshot).success).toBe(true);
    expect(
      PersonalSnapshotSchema.safeParse({
        schemaVersion: 1,
        stances: [],
      }).success,
    ).toBe(false);
    expect(
      PersonalSnapshotSchema.safeParse({
        ...emptyPersonalSnapshot,
        stances: [
          {
            id: "stance:bad",
            propositionId: "proposition:test",
            answer: "yes",
            reason: "",
            confidence: 99,
            context: "test",
            createdAt: "not-a-date",
          },
        ],
      }).success,
    ).toBe(false);
  });
});
