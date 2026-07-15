"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";

export type ConceptIndexItem = {
  id: string;
  labelZh: string;
  originalTerm?: string;
  alternateTranslations: string[];
  definition: string;
  boundary: string;
  philosopherName: string;
  philosopherSlug: string;
  era: string;
};

const eraLabels: Record<string, string> = {
  ancient: "古代",
  "late-antique-medieval": "晚期古代与中世纪",
  "early-modern": "早期现代",
  enlightenment: "启蒙时期",
  "nineteenth-century": "十九世纪",
  "twentieth-century": "二十世纪",
};

export function ConceptIndex({ items }: { items: ConceptIndexItem[] }) {
  const [query, setQuery] = useState("");
  const [era, setEra] = useState("all");

  const visibleItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return items.filter((item) => {
      const matchesEra = era === "all" || item.era === era;
      if (!normalized) return matchesEra;
      const searchable = [
        item.labelZh,
        item.originalTerm,
        item.philosopherName,
        item.definition,
        ...item.alternateTranslations,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase();
      return matchesEra && searchable.includes(normalized);
    });
  }, [era, items, query]);

  const eras = Array.from(new Set(items.map((item) => item.era)));

  return (
    <div className="concept-index">
      <div className="concept-tools">
        <label>
          <Search aria-hidden="true" size={17} />
          <span className="sr-only">搜索概念、原文或哲学家</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索概念、原文或哲学家"
          />
          {query ? (
            <button type="button" onClick={() => setQuery("")} aria-label="清空搜索">
              <X size={15} />
            </button>
          ) : null}
        </label>
        <div className="era-filter" aria-label="按时期筛选">
          <button type="button" className={era === "all" ? "active" : ""} onClick={() => setEra("all")}>全部时期</button>
          {eras.map((item) => (
            <button type="button" className={era === item ? "active" : ""} onClick={() => setEra(item)} key={item}>
              {eraLabels[item] ?? item}
            </button>
          ))}
        </div>
      </div>

      <p className="concept-count" role="status">显示 {visibleItems.length} / {items.length} 个概念</p>
      {visibleItems.length ? (
        <div className="glossary-grid">
          {visibleItems.map((item) => (
            <article key={`${item.philosopherSlug}-${item.id}`}>
              <div className="glossary-card-head">
                <div>
                  <span>{item.originalTerm || "核心概念"}</span>
                  <h2>{item.labelZh}</h2>
                </div>
                <small>{eraLabels[item.era] ?? item.era}</small>
              </div>
              {item.alternateTranslations.length ? <p className="translation-line">另译：{item.alternateTranslations.join("、")}</p> : null}
              <p>{item.definition}</p>
              <aside><b>不要越界理解：</b>{item.boundary}</aside>
              <Link href={`/philosophers/${item.philosopherSlug}#concepts`}>回到 {item.philosopherName} 的论证语境 →</Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-glossary">
          <strong>没有找到相符概念</strong>
          <p>尝试原文术语、其他译法或哲学家名字。</p>
          <button type="button" onClick={() => { setQuery(""); setEra("all"); }}>重置筛选</button>
        </div>
      )}
    </div>
  );
}
