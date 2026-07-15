import type { Metadata } from "next";
import { ConceptIndex } from "@/components/glossary/concept-index";
import { catalog } from "@/lib/content/catalog";

export const metadata: Metadata = {
  title: "概念索引",
  description: "按哲学家、时期与原文术语检索思想地形志中的核心概念，并查看每个概念的解释边界。",
};

export default function GlossaryPage() {
  const items = catalog.philosophers.flatMap((philosopher) =>
    philosopher.concepts.map((concept) => ({
      id: concept.id,
      labelZh: concept.labelZh,
      originalTerm: concept.originalTerm,
      alternateTranslations: concept.alternateTranslations,
      definition: concept.definition,
      boundary: concept.boundary,
      philosopherName: philosopher.nameZh,
      philosopherSlug: philosopher.slug,
      era: philosopher.era,
    })),
  );

  return (
    <main className="glossary-page">
      <header>
        <p className="eyebrow">词语不是标签，而是论证的关节</p>
        <h1>概念与译法索引</h1>
        <p>同一个中文词可能遮蔽不同哲学家的问题。这里保留原文术语、常见译法与解释边界，并把你带回概念真正发挥作用的论证语境。</p>
      </header>
      <ConceptIndex items={items} />
    </main>
  );
}
