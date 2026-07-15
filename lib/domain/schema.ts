import { z } from "zod";

export const EntityIdSchema = z.string().regex(
  /^(philosopher|concept|question|argument|work|tradition|event):[a-z0-9-]+$/,
  "实体 ID 必须采用 kind:slug",
);

export const SourceIdSchema = z
  .string()
  .regex(/^source:[a-z0-9-]+$/, "来源 ID 必须采用 source:slug");

export const EvidenceRefSchema = z.object({
  sourceId: SourceIdSchema,
  locator: z.string().min(1),
  support: z.enum(["direct", "interpretive", "contextual"]),
  note: z.string().optional(),
});

export const SourceSchema = z.object({
  id: SourceIdSchema,
  type: z.enum([
    "primary-text",
    "scholarly-book",
    "peer-reviewed-article",
    "scholarly-encyclopedia",
    "critical-edition",
    "reference",
  ]),
  author: z.string().min(1),
  title: z.string().min(1),
  year: z.string().min(1),
  publisher: z.string().optional(),
  url: z.string().url().optional(),
  rightsStatus: z.enum([
    "public-domain",
    "open-access-link-only",
    "copyrighted-citation-only",
  ]),
  note: z.string().optional(),
});

export const ClaimSchema = z.object({
  id: z.string().regex(/^claim:[a-z0-9-]+$/),
  title: z.string().min(1),
  statement: z.string().min(30),
  status: z.enum([
    "primary-text",
    "scholarly-consensus",
    "contested-interpretation",
    "editorial-synthesis",
    "contemporary-application",
  ]),
  evidence: z.array(EvidenceRefSchema).min(1),
});

export const ConceptSchema = z.object({
  id: EntityIdSchema,
  labelZh: z.string().min(1),
  originalTerm: z.string().optional(),
  language: z.string().optional(),
  alternateTranslations: z.array(z.string()).default([]),
  definition: z.string().min(30),
  boundary: z.string().min(20),
  evidence: z.array(EvidenceRefSchema).min(1),
});

export const ArgumentSchema = z.object({
  id: EntityIdSchema,
  title: z.string().min(1),
  reconstructionStatus: z.enum([
    "text-explicit",
    "standard-scholarly-reconstruction",
    "editorial-teaching-reconstruction",
  ]),
  premises: z.array(z.string().min(12)).min(2),
  hiddenAssumption: z.string().min(12).optional(),
  conclusion: z.string().min(12),
  strongestObjection: z.string().min(30),
  reply: z.string().min(20).optional(),
  evidence: z.array(EvidenceRefSchema).min(1),
});

export const PhilosopherSchema = z.object({
  id: EntityIdSchema,
  slug: z.string().regex(/^[a-z0-9-]+$/),
  nameZh: z.string().min(1),
  nameEn: z.string().min(1),
  life: z.object({
    display: z.string().min(1),
    born: z.number().int().optional(),
    died: z.number().int().optional(),
  }),
  era: z.enum([
    "ancient",
    "late-antique-medieval",
    "early-modern",
    "enlightenment",
    "nineteenth-century",
    "twentieth-century",
  ]),
  coverageLevel: z.enum(["deep", "overview", "bridge"]),
  traditions: z.array(z.string()).min(1),
  questionIds: z.array(EntityIdSchema).min(1),
  coreQuestion: z.string().min(20),
  oneSentence: z.string().min(30),
  whyItMatters: z.string().min(40),
  historicalContext: z.string().min(60),
  chapters: z
    .array(
      z.object({
        title: z.string().min(1),
        body: z.string().min(80),
      }),
    )
    .min(2),
  claims: z.array(ClaimSchema).min(2),
  concepts: z.array(ConceptSchema).min(2),
  arguments: z.array(ArgumentSchema).min(1),
  misreadings: z
    .array(
      z.object({
        misreading: z.string().min(20),
        correction: z.string().min(30),
      }),
    )
    .min(1),
  works: z
    .array(
      z.object({
        id: EntityIdSchema,
        titleZh: z.string().min(1),
        titleOriginal: z.string().min(1),
        year: z.string().min(1),
        readingGuide: z.string().min(30),
      }),
    )
    .min(1),
  contemporaryApplication: z.object({
    title: z.string().min(1),
    body: z.string().min(60),
    boundary: z.string().min(30),
  }),
  sourceIds: z.array(SourceIdSchema).min(2),
  editorial: z.object({
    status: z.enum(["draft", "reviewed", "published"]),
    scope: z.string().min(20),
    revision: z.number().int().positive(),
  }),
});

export const RelationSchema = z.object({
  id: z.string().regex(/^relation:[a-z0-9-]+$/),
  sourceId: EntityIdSchema,
  targetId: EntityIdSchema,
  kind: z.enum([
    "documented-influence",
    "inherits",
    "criticizes",
    "develops",
    "reframes",
    "rejects",
    "parallel-comparison",
    "question-shift",
  ]),
  summary: z.string().min(30),
  certainty: z.enum([
    "direct-evidence",
    "scholarly-consensus",
    "strong-inference",
    "interpretive",
    "contested",
  ]),
  questionIds: z.array(EntityIdSchema).min(1),
  evidence: z.array(EvidenceRefSchema).min(1),
});

export const QuestionSchema = z.object({
  id: EntityIdSchema,
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  shortTitle: z.string().min(1),
  stakes: z.string().min(40),
  prompt: z.string().min(20),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});

export const MapLayoutSchema = z.object({
  entityId: EntityIdSchema,
  x: z.number(),
  y: z.number(),
  importance: z.number().int().min(1).max(5),
});

export const CatalogSchema = z.object({
  sources: z.array(SourceSchema),
  questions: z.array(QuestionSchema),
  philosophers: z.array(PhilosopherSchema),
  relations: z.array(RelationSchema),
  layout: z.array(MapLayoutSchema),
});

export type EvidenceRef = z.infer<typeof EvidenceRefSchema>;
export type Source = z.infer<typeof SourceSchema>;
export type Claim = z.infer<typeof ClaimSchema>;
export type Concept = z.infer<typeof ConceptSchema>;
export type Argument = z.infer<typeof ArgumentSchema>;
export type Philosopher = z.infer<typeof PhilosopherSchema>;
export type Relation = z.infer<typeof RelationSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type MapLayout = z.infer<typeof MapLayoutSchema>;
export type Catalog = z.infer<typeof CatalogSchema>;
