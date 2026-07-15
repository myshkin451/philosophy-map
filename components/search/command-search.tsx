"use client";

import { Search, X } from "lucide-react";
import MiniSearch from "minisearch";
import { useEffect, useMemo, useRef, useState } from "react";

type SearchItem = {
  id: string;
  title: string;
  subtitle: string;
  kind: string;
  href: string;
  keywords: string[];
};

export function CommandSearch({ items }: { items: SearchItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const miniSearch = useMemo(() => {
    const index = new MiniSearch<SearchItem>({
      fields: ["title", "subtitle", "keywords"],
      storeFields: ["title", "subtitle", "kind", "href"],
      searchOptions: { prefix: true, fuzzy: 0.2, boost: { title: 4 } },
    });
    index.addAll(items);
    return index;
  }, [items]);

  const results = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return items.slice(0, 6);

    // MiniSearch is strong for Latin spelling and fuzzy matching, but Chinese
    // compounds are commonly indexed as one token. Put literal substring
    // matches first so “自律” can find “意志自律”.
    const literalMatches = items.filter((item) =>
      [item.title, item.subtitle, ...item.keywords]
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalized),
    );
    const seen = new Set(literalMatches.map((item) => item.id));
    const fuzzyMatches = miniSearch
      .search(normalized)
      .filter((item) => !seen.has(String(item.id)));

    return [...literalMatches, ...fuzzyMatches].slice(0, 8);
  }, [items, miniSearch, query]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) window.requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  return (
    <>
      <button
        className="search-trigger"
        type="button"
        onClick={() => setOpen(true)}
        aria-label="搜索哲学家、概念与问题"
      >
        <Search size={17} aria-hidden="true" />
        <span>搜索</span>
        <kbd>⌘K</kbd>
      </button>
      {open ? (
        <div className="dialog-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
          <section
            className="command-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="全局搜索"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="command-input-row">
              <Search size={19} aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索：康德、自由、自我立法……"
                aria-label="搜索关键词"
              />
              <button type="button" onClick={() => setOpen(false)} aria-label="关闭搜索">
                <X size={18} />
              </button>
            </div>
            <div className="command-results" aria-live="polite">
              {results.length ? (
                results.map((result) => (
                  <a href={String(result.href)} key={String(result.id)}>
                    <span className="result-kind">{String(result.kind)}</span>
                    <strong>{String(result.title)}</strong>
                    <small>{String(result.subtitle)}</small>
                  </a>
                ))
              ) : (
                <p className="empty-state">没有找到。试试哲学家的原文名或核心概念。</p>
              )}
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
