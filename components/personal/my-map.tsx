"use client";

import {
  Archive,
  BookMarked,
  Download,
  FileUp,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Philosopher } from "@/lib/domain/schema";
import type { PersonalSnapshot } from "@/lib/personal/model";
import {
  clearPersonalData,
  exportPersonalData,
  importPersonalData,
  loadPersonalSnapshot,
} from "@/lib/personal/repository";

export function MyMap({ philosophers }: { philosophers: Philosopher[] }) {
  const [snapshot, setSnapshot] = useState<PersonalSnapshot>();
  const [message, setMessage] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  async function refresh() {
    setSnapshot(await loadPersonalSnapshot());
  }

  useEffect(() => {
    let active = true;
    void loadPersonalSnapshot().then((nextSnapshot) => {
      if (active) setSnapshot(nextSnapshot);
    });
    return () => {
      active = false;
    };
  }, []);

  function entityName(id: string) {
    if (id.startsWith("comparison:")) return id.replace("comparison:", "比较：");
    return philosophers.find((item) => item.id === id)?.nameZh ?? id;
  }

  async function exportData() {
    const data = await exportPersonalData();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `思想地形志-个人档案-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage("个人档案已导出。它包含你的回答与笔记，请自行妥善保管。");
  }

  async function importFile(file?: File) {
    if (!file) return;
    try {
      await importPersonalData(await file.text());
      await refresh();
      setMessage("个人档案已导入。此次操作会以导入文件替换当前浏览器中的档案。 ");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "导入失败。 ");
    }
  }

  async function clearAll() {
    if (!window.confirm("确定删除这个浏览器中的全部思想快照、笔记和进度吗？此操作无法撤销。")) return;
    await clearPersonalData();
    await refresh();
    setMessage("本地个人数据已全部删除。 ");
  }

  if (!snapshot) {
    return <div className="personal-loading"><RefreshCw className="spin" /> 正在读取当前浏览器中的思想档案……</div>;
  }

  const hasData =
    snapshot.stances.length ||
    snapshot.notebook.length ||
    snapshot.bookmarks.length ||
    snapshot.completedJourneys.length;

  return (
    <div className="my-map-page">
      <header className="my-map-header">
        <div>
          <p className="eyebrow">不是人格标签，而是理由的历史</p>
          <h1>我的思想地图</h1>
        </div>
        <p>这里保存你在不同场景中做过的判断、给出的理由、确信程度和后来的修订。系统只指出待检查的张力，不宣布你“自相矛盾”。</p>
      </header>

      <section className="personal-stats" aria-label="思想档案统计">
        <div><strong>{snapshot.stances.length}</strong><span>判断快照</span></div>
        <div><strong>{snapshot.revisions.length}</strong><span>理由修订</span></div>
        <div><strong>{snapshot.notebook.length}</strong><span>思想笔记</span></div>
        <div><strong>{snapshot.completedJourneys.length}</strong><span>完成路径</span></div>
      </section>

      {!hasData ? (
        <section className="personal-empty">
          <Archive size={28} />
          <h2>这里还没有形成思想轨迹</h2>
          <p>从《你能为自己负责吗？》开始。第一次回答不会成为标签，只会成为以后可以比较的起点。</p>
          <a href="/journeys/freedom-responsibility">开始第一条思想路径</a>
        </section>
      ) : (
        <div className="personal-dashboard">
          <section className="revision-timeline">
            <header>
              <p className="eyebrow">变化时间线</p>
              <h2>我的理由如何移动</h2>
            </header>
            {snapshot.stances.length ? (
              <ol>
                {snapshot.stances.slice().reverse().map((stance) => (
                  <li key={stance.id}>
                    <time>{new Date(stance.createdAt).toLocaleString("zh-CN")}</time>
                    <span>{stance.context}</span>
                    <h3>{stance.answer}</h3>
                    <p>{stance.reason || "没有记录理由"}</p>
                    <small>确信程度 {stance.confidence}/5</small>
                  </li>
                ))}
              </ol>
            ) : <p className="muted-copy">尚无判断快照。</p>}
          </section>

          <aside className="personal-side">
            <section>
              <BookMarked size={18} />
              <h2>收藏与入口</h2>
              {snapshot.bookmarks.length ? (
                <ul>
                  {snapshot.bookmarks.map((id) => {
                    const philosopher = philosophers.find((item) => item.id === id);
                    return <li key={id}>{philosopher ? <a href={`/philosophers/${philosopher.slug}`}>{philosopher.nameZh}</a> : entityName(id)}</li>;
                  })}
                </ul>
              ) : <p>在哲学家页面收藏后，会出现在这里。</p>}
            </section>
            <section>
              <h2>思想笔记</h2>
              {snapshot.notebook.length ? snapshot.notebook.slice().reverse().map((entry) => (
                <article key={entry.id}>
                  <span>{entry.relatedEntityIds.map(entityName).join(" · ")}</span>
                  <h3>{entry.title}</h3>
                  <p>{entry.body}</p>
                </article>
              )) : <p>尚未保存自我解释。</p>}
            </section>
          </aside>
        </div>
      )}

      <section className="local-data-panel" id="local-data">
        <div>
          <p className="eyebrow">本地优先</p>
          <h2>数据由你带走，也由你删除</h2>
          <p>这些私人文本只存在当前浏览器的 IndexedDB 中。清理浏览器数据可能导致丢失，因此建议定期导出。</p>
        </div>
        <div className="data-actions">
          <button type="button" onClick={exportData}><Download size={16} /> 导出 JSON 档案</button>
          <button type="button" onClick={() => fileInput.current?.click()}><FileUp size={16} /> 导入档案</button>
          <input ref={fileInput} type="file" accept="application/json" onChange={(event) => importFile(event.target.files?.[0])} hidden />
          <button type="button" className="danger" onClick={clearAll}><Trash2 size={16} /> 删除全部本地数据</button>
        </div>
        {message ? <p className="data-message" role="status">{message}</p> : null}
      </section>
    </div>
  );
}
