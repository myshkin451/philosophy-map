import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookMarked, ExternalLink } from "lucide-react";
import { ThinkingNote } from "@/components/personal/thinking-note";
import {
  catalog,
  getPhilosopher,
  getRelationsFor,
  philosophersById,
  questionsById,
  sourcesById,
} from "@/lib/content/catalog";

export function generateStaticParams() {
  return catalog.philosophers.map((philosopher) => ({ slug: philosopher.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const philosopher = getPhilosopher(slug);
  if (!philosopher) return {};
  return {
    title: philosopher.nameZh,
    description: philosopher.oneSentence,
  };
}

export default async function PhilosopherPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const philosopher = getPhilosopher(slug);
  if (!philosopher) notFound();

  const relations = getRelationsFor(philosopher.id);
  const sources = philosopher.sourceIds
    .map((sourceId) => sourcesById.get(sourceId))
    .filter((source) => source !== undefined);

  return (
    <article className="philosopher-page">
      <header className="philosopher-hero">
        <div className="philosopher-hero-main">
          <Link className="back-link" href="/map">
            <ArrowLeft size={15} /> 返回思想地图
          </Link>
          <div className="philosopher-meta">
            <span>{philosopher.life.display}</span>
            <span>{philosopher.traditions.join(" · ")}</span>
            <span>主题深度版 · 修订 {philosopher.editorial.revision}</span>
          </div>
          <h1>{philosopher.nameZh}</h1>
          <p className="philosopher-original">{philosopher.nameEn}</p>
          <p className="philosopher-thesis">{philosopher.oneSentence}</p>
          <div className="question-tags">
            {philosopher.questionIds.map((questionId) => {
              const question = questionsById.get(questionId);
              return question ? (
                <Link href={`/map?question=${question.slug}`} key={question.id}>
                  {question.shortTitle}
                </Link>
              ) : null;
            })}
          </div>
        </div>
        <aside className="problem-frame">
          <span>他真正面对的困难</span>
          <p>{philosopher.coreQuestion}</p>
          <div>
            <small>为什么今天仍然重要</small>
            <p>{philosopher.whyItMatters}</p>
          </div>
        </aside>
      </header>

      <div className="philosopher-layout">
        <nav className="article-toc" aria-label="本页目录">
          <p>阅读深度</p>
          <a href="#model">12 分钟模型</a>
          <a href="#claims">核心主张</a>
          <a href="#arguments">论证与反驳</a>
          <a href="#concepts">概念与译法</a>
          <a href="#relations">思想关系</a>
          <a href="#sources">来源</a>
        </nav>

        <div className="philosopher-content">
          <section id="model" className="content-section">
            <p className="eyebrow">12 分钟思想模型</p>
            <h2>先理解问题如何迫使他这样思考</h2>
            <p className="historical-context">{philosopher.historicalContext}</p>
            {philosopher.chapters.map((chapter, index) => (
              <div className="editorial-chapter" key={chapter.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.body}</p>
                </div>
              </div>
            ))}
          </section>

          <section id="claims" className="content-section">
            <p className="eyebrow">命题矩阵</p>
            <h2>他主张什么，以及我们凭什么这样归属</h2>
            <div className="claim-list">
              {philosopher.claims.map((claim) => (
                <article key={claim.id}>
                  <div>
                    <span className={`evidence-badge ${claim.status}`}>
                      {claim.status}
                    </span>
                    <h3>{claim.title}</h3>
                  </div>
                  <p>{claim.statement}</p>
                  <small>
                    {claim.evidence.map((item) => item.locator).join("；")}
                  </small>
                </article>
              ))}
            </div>
          </section>

          <section id="arguments" className="content-section">
            <p className="eyebrow">45 分钟论证层</p>
            <h2>结论不是名言，它必须由前提承担</h2>
            <div className="argument-list">
              {philosopher.arguments.map((argument) => (
                <article key={argument.id}>
                  <header>
                    <span>{argument.reconstructionStatus}</span>
                    <h3>{argument.title}</h3>
                  </header>
                  <ol>
                    {argument.premises.map((premise) => (
                      <li key={premise}>{premise}</li>
                    ))}
                  </ol>
                  {argument.hiddenAssumption ? (
                    <p className="hidden-assumption">
                      <b>隐含承诺</b>{argument.hiddenAssumption}
                    </p>
                  ) : null}
                  <p className="argument-conclusion">
                    <b>因此</b>{argument.conclusion}
                  </p>
                  <details>
                    <summary>打开最强反对意见</summary>
                    <p>{argument.strongestObjection}</p>
                    {argument.reply ? <p><b>可能的回应：</b>{argument.reply}</p> : null}
                  </details>
                  <small>定位：{argument.evidence.map((item) => item.locator).join("；")}</small>
                </article>
              ))}
            </div>
          </section>

          <section id="concepts" className="content-section">
            <p className="eyebrow">术语与翻译</p>
            <h2>概念不是可以随意替换的标签</h2>
            <div className="concept-grid">
              {philosopher.concepts.map((concept) => (
                <article key={concept.id}>
                  <span>{concept.originalTerm || "核心概念"}</span>
                  <h3>{concept.labelZh}</h3>
                  {concept.alternateTranslations.length ? (
                    <small>其他译法：{concept.alternateTranslations.join("、")}</small>
                  ) : null}
                  <p>{concept.definition}</p>
                  <div><b>边界：</b>{concept.boundary}</div>
                </article>
              ))}
            </div>
            <div className="misreading-block">
              <h3>常见误读</h3>
              {philosopher.misreadings.map((item) => (
                <div key={item.misreading}>
                  <p><del>{item.misreading}</del></p>
                  <p>{item.correction}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="relations" className="content-section">
            <p className="eyebrow">思想关系</p>
            <h2>关系本身也是需要证据的主张</h2>
            <div className="relation-cards">
              {relations.map((relation) => {
                const otherId =
                  relation.sourceId === philosopher.id
                    ? relation.targetId
                    : relation.sourceId;
                const other = philosophersById.get(otherId);
                return (
                  <article key={relation.id}>
                    <span>{relation.kind} · {relation.certainty}</span>
                    <h3>{other?.nameZh ?? otherId}</h3>
                    <p>{relation.summary}</p>
                    <small>{relation.evidence[0]?.locator}</small>
                    {other ? (
                      <Link href={`/philosophers/${other.slug}`}>查看对方 <ArrowRight size={14} /></Link>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>

          <section className="content-section application-boundary">
            <p className="eyebrow">当代推演</p>
            <h2>{philosopher.contemporaryApplication.title}</h2>
            <p>{philosopher.contemporaryApplication.body}</p>
            <div><b>解释边界：</b>{philosopher.contemporaryApplication.boundary}</div>
          </section>

          <ThinkingNote
            entityId={philosopher.id}
            entityName={philosopher.nameZh}
            prompt={`如果接受${philosopher.nameZh}的核心答案，你必须同时承担什么理论代价？`}
          />

          <section id="sources" className="content-section sources-section">
            <p className="eyebrow">来源与阅读入口</p>
            <h2>从项目释义返回文本和研究</h2>
            <div className="works-grid">
              {philosopher.works.map((work) => (
                <article key={work.id}>
                  <BookMarked size={18} />
                  <span>{work.year}</span>
                  <h3>{work.titleZh}</h3>
                  <small>{work.titleOriginal}</small>
                  <p>{work.readingGuide}</p>
                </article>
              ))}
            </div>
            <ul className="source-list">
              {sources.map((source) => (
                <li key={source.id}>
                  <span>{source.type}</span>
                  <div>
                    <b>{source.author}</b>
                    <p>{source.title}（{source.year}）</p>
                  </div>
                  {source.url ? (
                    <a href={source.url} target="_blank" rel="noreferrer">
                      打开来源 <ExternalLink size={13} />
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
            <p className="scope-note"><b>当前覆盖范围：</b>{philosopher.editorial.scope}</p>
          </section>
        </div>
      </div>
    </article>
  );
}
