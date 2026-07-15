"use client";

import { Bookmark, Check, PenLine } from "lucide-react";
import { useState } from "react";
import {
  saveNotebookEntry,
  toggleBookmark,
} from "@/lib/personal/repository";

export function ThinkingNote({
  entityId,
  entityName,
  prompt,
}: {
  entityId: string;
  entityName: string;
  prompt: string;
}) {
  const [body, setBody] = useState("");
  const [saved, setSaved] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  async function save() {
    if (!body.trim()) return;
    await saveNotebookEntry({
      title: `关于${entityName}：${prompt}`,
      body: body.trim(),
      relatedEntityIds: [entityId],
    });
    setSaved(true);
  }

  async function bookmark() {
    const snapshot = await toggleBookmark(entityId);
    setBookmarked(snapshot.bookmarks.includes(entityId));
  }

  return (
    <section className="thinking-note" aria-labelledby="thinking-note-title">
      <div>
        <span className="note-icon"><PenLine size={17} /></span>
        <p className="eyebrow">自我解释检查点</p>
        <h2 id="thinking-note-title">{prompt}</h2>
        <p>先用自己的语言回答。这里不判断立场，只保存你此刻能够给出的理由。</p>
      </div>
      <textarea
        value={body}
        onChange={(event) => {
          setBody(event.target.value);
          setSaved(false);
        }}
        placeholder="我目前的理解是……其中我还不能确定的是……"
        rows={6}
      />
      <div className="note-actions">
        <button type="button" onClick={save} disabled={!body.trim()}>
          {saved ? <Check size={16} /> : <PenLine size={16} />}
          {saved ? "已保存到我的地图" : "保存这次解释"}
        </button>
        <button type="button" className="secondary" onClick={bookmark}>
          <Bookmark size={16} fill={bookmarked ? "currentColor" : "none"} />
          {bookmarked ? "已收藏" : "收藏哲学家"}
        </button>
      </div>
      <small>仅保存在当前浏览器，可在“我的地图”中导出。</small>
    </section>
  );
}
