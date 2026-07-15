import { z } from "zod";

export const StanceSnapshotSchema = z.object({
  id: z.string().min(1),
  propositionId: z.string().min(1),
  answer: z.string().min(1),
  reason: z.string(),
  confidence: z.number().int().min(1).max(5),
  context: z.string().min(1),
  createdAt: z.string().datetime(),
});

export const BeliefRevisionSchema = z.object({
  id: z.string().min(1),
  propositionId: z.string().min(1),
  fromSnapshotId: z.string().min(1).optional(),
  toSnapshotId: z.string().min(1),
  trigger: z.string().min(1),
  explanation: z.string(),
  createdAt: z.string().datetime(),
});

export const NotebookEntrySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1),
  relatedEntityIds: z.array(z.string().min(1)),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const PersonalSnapshotSchema = z.object({
  schemaVersion: z.literal(1),
  stances: z.array(StanceSnapshotSchema),
  revisions: z.array(BeliefRevisionSchema),
  notebook: z.array(NotebookEntrySchema),
  bookmarks: z.array(z.string().min(1)),
  completedJourneys: z.array(z.string().min(1)),
});

export type StanceSnapshot = z.infer<typeof StanceSnapshotSchema>;
export type BeliefRevision = z.infer<typeof BeliefRevisionSchema>;
export type NotebookEntry = z.infer<typeof NotebookEntrySchema>;
export type PersonalSnapshot = z.infer<typeof PersonalSnapshotSchema>;

export const emptyPersonalSnapshot: PersonalSnapshot = {
  schemaVersion: 1,
  stances: [],
  revisions: [],
  notebook: [],
  bookmarks: [],
  completedJourneys: [],
};
