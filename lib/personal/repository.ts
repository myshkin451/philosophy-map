import { del, get, set } from "idb-keyval";
import {
  emptyPersonalSnapshot,
  PersonalSnapshotSchema,
  type BeliefRevision,
  type NotebookEntry,
  type PersonalSnapshot,
  type StanceSnapshot,
} from "./model";

const STORAGE_KEY = "philosophy-map:personal:v1";

function createId(prefix: string) {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}:${random}`;
}

export async function saveNotebookEntry(
  input: Omit<NotebookEntry, "id" | "createdAt" | "updatedAt">,
) {
  const now = new Date().toISOString();
  const entry: NotebookEntry = {
    ...input,
    id: createId("note"),
    createdAt: now,
    updatedAt: now,
  };
  await updateSnapshot((snapshot) => ({
    ...snapshot,
    notebook: [...snapshot.notebook, entry],
  }));
  return entry;
}

export async function loadPersonalSnapshot(): Promise<PersonalSnapshot> {
  const stored = await get<unknown>(STORAGE_KEY);
  const parsed = PersonalSnapshotSchema.safeParse(stored);
  return parsed.success
    ? parsed.data
    : structuredClone(emptyPersonalSnapshot);
}

async function updateSnapshot(
  updater: (snapshot: PersonalSnapshot) => PersonalSnapshot,
) {
  const current = await loadPersonalSnapshot();
  const next = updater(current);
  await set(STORAGE_KEY, next);
  return next;
}

export async function saveStanceSnapshot(
  input: Omit<StanceSnapshot, "id" | "createdAt">,
) {
  const stance: StanceSnapshot = {
    ...input,
    id: createId("stance"),
    createdAt: new Date().toISOString(),
  };
  await updateSnapshot((snapshot) => ({
    ...snapshot,
    stances: [...snapshot.stances, stance],
  }));
  return stance;
}

export async function saveBeliefRevision(
  input: Omit<BeliefRevision, "id" | "createdAt">,
) {
  const revision: BeliefRevision = {
    ...input,
    id: createId("revision"),
    createdAt: new Date().toISOString(),
  };
  await updateSnapshot((snapshot) => ({
    ...snapshot,
    revisions: [...snapshot.revisions, revision],
  }));
  return revision;
}

export async function markJourneyComplete(journeyId: string) {
  await updateSnapshot((snapshot) => ({
    ...snapshot,
    completedJourneys: Array.from(
      new Set([...snapshot.completedJourneys, journeyId]),
    ),
  }));
}

export async function toggleBookmark(entityId: string) {
  return updateSnapshot((snapshot) => ({
    ...snapshot,
    bookmarks: snapshot.bookmarks.includes(entityId)
      ? snapshot.bookmarks.filter((item) => item !== entityId)
      : [...snapshot.bookmarks, entityId],
  }));
}

export async function exportPersonalData() {
  const snapshot = await loadPersonalSnapshot();
  return JSON.stringify(snapshot, null, 2);
}

export async function importPersonalData(raw: string) {
  let candidate: unknown;
  try {
    candidate = JSON.parse(raw);
  } catch {
    throw new Error("这不是思想地形志支持的个人档案格式。");
  }
  const parsed = PersonalSnapshotSchema.safeParse(candidate);
  if (!parsed.success) {
    throw new Error("个人档案结构不完整或包含无效数据，未执行导入。");
  }
  await set(STORAGE_KEY, parsed.data);
  return parsed.data;
}

export async function clearPersonalData() {
  await del(STORAGE_KEY);
}
