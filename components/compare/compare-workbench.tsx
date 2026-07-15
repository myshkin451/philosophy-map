"use client";

import { ArrowLeftRight, GitFork, Scale } from "lucide-react";
import { useMemo, useState } from "react";
import type { Philosopher, Question } from "@/lib/domain/schema";
import { ThinkingNote } from "@/components/personal/thinking-note";

const forkDescriptions: Record<string, string> = {
  "hume-kant": "休谟把关键边界放在外部强迫与按自身意志行动之间；康德认为这仍停留在经验欲望层，真正分歧是自由是否必须意味着理性自我立法。",
  "kant-hume": "康德认为按自身欲望行动仍可能是他律；休谟则怀疑，为责任额外要求一种脱离因果秩序的意志是否真的可理解或必要。",
  "spinoza-sartre": "斯宾诺莎认为理解必然性会增加行动者的主动程度；萨特则把意识理解为无法与既有事实完全重合的超越。分歧在于事实因果能否穷尽行动的来源。",
  "sartre-spinoza": "萨特把自由放在意识超越事实性的结构中；斯宾诺莎则认为把意志当作独立起因来自对真实原因的无知。",
  "plato-aristotle": "柏拉图倾向用独立而稳定的形式说明知识对象；亚里士多德把形式置于具体实体之中。分歧从‘可理解性必须在哪里’开始。",
  "aristotle-plato": "亚里士多德拒绝让形式与具体实体分离；柏拉图担心如果标准完全内在于变化事物，我们就无法解释知识的稳定对象。",
  "kant-nietzsche": "康德追问理性意志如何为自己给出普遍法；尼采则追问这种普遍性、罪责与负责主体是在怎样的历史实践中形成的。",
  "nietzsche-kant": "尼采把问题从‘道德法如何有效’移向‘谁需要这种道德与责任观’；康德会反问，谱系来源是否足以取消规范的有效性。",
};

export function CompareWorkbench({
  philosophers,
  questions,
}: {
  philosophers: Philosopher[];
  questions: Question[];
}) {
  const [leftSlug, setLeftSlug] = useState("hume");
  const [rightSlug, setRightSlug] = useState("kant");
  const left = philosophers.find((item) => item.slug === leftSlug) ?? philosophers[0];
  const right = philosophers.find((item) => item.slug === rightSlug) ?? philosophers[1];

  const sharedQuestions = useMemo(
    () =>
      left.questionIds
        .filter((id) => right.questionIds.includes(id))
        .map((id) => questions.find((question) => question.id === id))
        .filter((question) => question !== undefined),
    [left, questions, right],
  );

  const fork =
    forkDescriptions[`${left.slug}-${right.slug}`] ??
    `${left.nameZh}与${right.nameZh}并非在所有问题上直接交锋。这里的比较是一项编辑性重构：先找到共同问题，再检查双方对行动者、理由和约束所做的不同承诺。`;

  return (
    <div className="compare-workbench">
      <header className="compare-header">
        <div>
          <p className="eyebrow">比较的不是生平，而是分叉前提</p>
          <h1>让两个系统回答同一个问题</h1>
        </div>
        <p>比较从共享问题、术语定义和第一处分歧开始。你看到的不是“谁赢了”，而是每个答案能解释什么、又必须付出什么代价。</p>
      </header>

      <div className="compare-selectors">
        <label>
          <span>左侧立场</span>
          <select value={leftSlug} onChange={(event) => setLeftSlug(event.target.value)}>
            {philosophers.filter((item) => item.slug !== rightSlug).map((item) => (
              <option value={item.slug} key={item.id}>{item.nameZh} · {item.nameEn}</option>
            ))}
          </select>
        </label>
        <ArrowLeftRight aria-hidden="true" />
        <label>
          <span>右侧立场</span>
          <select value={rightSlug} onChange={(event) => setRightSlug(event.target.value)}>
            {philosophers.filter((item) => item.slug !== leftSlug).map((item) => (
              <option value={item.slug} key={item.id}>{item.nameZh} · {item.nameEn}</option>
            ))}
          </select>
        </label>
      </div>

      <section className="shared-question-band">
        <div>
          <span>共同问题</span>
          <h2>{sharedQuestions[0]?.title ?? "他们从不同问题进入，但可以在后设层面比较"}</h2>
        </div>
        <p>{sharedQuestions[0]?.stakes ?? "这种比较需要明确标注为项目的教学重构，而不是历史上的直接交锋。"}</p>
      </section>

      <section className="comparison-columns">
        {[left, right].map((philosopher) => (
          <article key={philosopher.id}>
            <header>
              <span>{philosopher.life.display}</span>
              <h2>{philosopher.nameZh}</h2>
              <small>{philosopher.nameEn}</small>
            </header>
            <div className="compare-thesis">
              <b>核心答案</b>
              <p>{philosopher.oneSentence}</p>
            </div>
            <div>
              <b>关键词如何被定义</b>
              {philosopher.concepts.slice(0, 3).map((concept) => (
                <details key={concept.id}>
                  <summary>{concept.labelZh} <i>{concept.originalTerm}</i></summary>
                  <p>{concept.definition}</p>
                </details>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="disagreement-fork">
        <GitFork size={22} aria-hidden="true" />
        <div>
          <span>第一个真正的分歧</span>
          <p>{fork}</p>
        </div>
      </section>

      <section className="consequence-matrix">
        <header>
          <Scale size={21} />
          <h2>解释力与理论代价</h2>
        </header>
        <div className="matrix-row matrix-heading">
          <span />
          <b>{left.nameZh}</b>
          <b>{right.nameZh}</b>
        </div>
        <div className="matrix-row">
          <strong>它能够解释</strong>
          <p>{left.whyItMatters}</p>
          <p>{right.whyItMatters}</p>
        </div>
        <div className="matrix-row">
          <strong>最强压力</strong>
          <p>{left.arguments[0]?.strongestObjection}</p>
          <p>{right.arguments[0]?.strongestObjection}</p>
        </div>
        <div className="matrix-row">
          <strong>使用边界</strong>
          <p>{left.contemporaryApplication.boundary}</p>
          <p>{right.contemporaryApplication.boundary}</p>
        </div>
      </section>

      <ThinkingNote
        entityId={`comparison:${left.slug}-${right.slug}`}
        entityName={`${left.nameZh}与${right.nameZh}`}
        prompt={`你拒绝的是${left.nameZh}或${right.nameZh}的哪一个前提，而不只是哪个结论？`}
      />
    </div>
  );
}
