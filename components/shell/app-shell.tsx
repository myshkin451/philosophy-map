import Link from "next/link";
import { catalog } from "@/lib/content/catalog";
import { CommandSearch } from "@/components/search/command-search";

const navItems = [
  ["/map", "探索地图"],
  ["/journeys/freedom-responsibility", "思想路径"],
  ["/labs/predicted-person", "论证实验室"],
  ["/compare", "比较"],
  ["/me", "我的地图"],
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const searchItems = [
    ...catalog.philosophers.map((item) => ({
      id: item.id,
      title: item.nameZh,
      subtitle: `${item.nameEn} · ${item.life.display}`,
      kind: "哲学家",
      href: `/philosophers/${item.slug}`,
      keywords: [
        item.nameEn,
        item.coreQuestion,
        ...item.traditions,
        ...item.concepts.flatMap((concept) => [
          concept.labelZh,
          concept.originalTerm ?? "",
        ]),
      ],
    })),
    ...catalog.questions.map((item) => ({
      id: item.id,
      title: item.title,
      subtitle: item.stakes,
      kind: "根本问题",
      href: `/map?question=${item.slug}`,
      keywords: [item.shortTitle, item.prompt],
    })),
    ...catalog.philosophers.flatMap((philosopher) =>
      philosopher.concepts.map((concept) => ({
        id: `${philosopher.id}:${concept.id}`,
        title: concept.labelZh,
        subtitle: `${concept.originalTerm ?? "核心概念"} · ${philosopher.nameZh}`,
        kind: "概念",
        href: `/philosophers/${philosopher.slug}#concepts`,
        keywords: [
          philosopher.nameEn,
          philosopher.nameZh,
          concept.originalTerm ?? "",
          ...concept.alternateTranslations,
        ],
      })),
    ),
  ];

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="思想地形志首页">
          <span className="brand-mark" aria-hidden="true">
            ϕ
          </span>
          <span>
            <strong>思想地形志</strong>
            <small>ATLAS OF ARGUMENTS</small>
          </span>
        </Link>
        <nav className="primary-nav" aria-label="主要导航">
          {navItems.map(([href, label]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <CommandSearch items={searchItems} />
      </header>
      <main id="main-content">{children}</main>
      <footer className="site-footer">
        <div>
          <strong>思想地形志</strong>
          <p>把哲学从人名列表还原成问题、论证、分歧与可修订的个人判断。</p>
        </div>
        <div className="footer-links">
          <Link href="/methodology">来源与方法</Link>
          <Link href="/glossary">概念索引</Link>
          <Link href="/methodology#privacy">本地数据</Link>
          <Link href="/map?view=list">无障碍大纲</Link>
        </div>
      </footer>
    </div>
  );
}
