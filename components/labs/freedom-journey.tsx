"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  CircleHelp,
  RotateCcw,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  loadPersonalSnapshot,
  markJourneyComplete,
  saveBeliefRevision,
  saveStanceSnapshot,
} from "@/lib/personal/repository";
import type { StanceSnapshot } from "@/lib/personal/model";

const stages = [
  "定位你的直觉",
  "拆开三个问题",
  "重构休谟论证",
  "进入立场分叉",
  "修订自己的理由",
];

const argumentCards = [
  {
    id: "p1",
    text: "人的行动通常能够由性格、动机与处境中的规律关系来解释。",
  },
  {
    id: "p2",
    text: "自由可以指：一个人能够依照自己的意志行动，而没有受到外部强迫。",
  },
  {
    id: "p3",
    text: "因果上的规律性并不等同于外部强迫；前者反而让行动能够稳定地归属于行动者。",
  },
  {
    id: "c",
    text: "因此，可预测或有原因的行动仍可能是自由的，也仍可能承载责任。",
  },
];

const expectedOrder = ["p1", "p2", "p3", "c"];

const positions = [
  {
    name: "斯宾诺莎",
    key: "理解",
    definition: "自由不是无原因，而是行动越来越由充分理解和自身本性所规定。",
    cost: "必须放弃作为独立起因的自由意志，并承认自由具有程度。",
  },
  {
    name: "休谟",
    key: "无强迫",
    definition: "若行动依照自己的意志发生且未受外部拘束，因果规律不必取消自由。",
    cost: "仍需解释被操纵或被塑造的欲望何时真正属于行动者。",
  },
  {
    name: "康德",
    key: "自治",
    definition: "按欲望行动仍可能是他律；自由要求理性能够为意志给出普遍法则。",
    cost: "实践上必须设想自由，却不能把它当作经验世界中的可观察事实。",
  },
  {
    name: "尼采",
    key: "谱系",
    definition: "先别急着证明自由意志；要追问责任与罪责观念服务了怎样的惩罚实践。",
    cost: "谱系诊断会动摇传统归责，却不自动给出完整的替代制度。",
  },
  {
    name: "萨特",
    key: "超越",
    definition: "处境限制选择的范围，却不能替意识决定它如何理解和承担自己的处境。",
    cost: "若忽视物质与社会压迫，激进自由容易把结构性限制私人化。",
  },
  {
    name: "阿伦特",
    key: "行动",
    definition: "自由首先在与他人共同说话和行动、开始新过程的公共空间中显现。",
    cost: "内在意志与私人选择不再足以构成政治意义上的自由。",
  },
];

export function FreedomJourney() {
  const stageRef = useRef<HTMLDivElement>(null);
  const hasChangedStage = useRef(false);
  const [stage, setStage] = useState(0);
  const [initial, setInitial] = useState<StanceSnapshot | undefined>();
  const [distinction, setDistinction] = useState<string[]>([]);
  const [cards, setCards] = useState([argumentCards[3], argumentCards[1], argumentCards[0], argumentCards[2]]);
  const [argumentChecked, setArgumentChecked] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState("");
  const [finalAnswer, setFinalAnswer] = useState("");
  const [finalReason, setFinalReason] = useState("");
  const [confidence, setConfidence] = useState(3);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadPersonalSnapshot().then((snapshot) => {
      const relevant = snapshot.stances
        .filter((item) => item.propositionId === "proposition:prediction-cancels-freedom")
        .at(-1);
      setInitial(relevant);
      if (relevant) setConfidence(relevant.confidence);
    });
  }, []);

  useEffect(() => {
    if (!hasChangedStage.current) {
      hasChangedStage.current = true;
      return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stageRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [stage]);

  const orderCorrect = useMemo(
    () => cards.every((card, index) => card.id === expectedOrder[index]),
    [cards],
  );

  function moveCard(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= cards.length) return;
    const next = [...cards];
    [next[index], next[target]] = [next[target], next[index]];
    setCards(next);
    setArgumentChecked(false);
  }

  async function finish() {
    if (!finalAnswer || !finalReason.trim()) return;
    const next = await saveStanceSnapshot({
      propositionId: "proposition:prediction-cancels-freedom",
      answer: finalAnswer,
      reason: finalReason.trim(),
      confidence,
      context: "freedom-journey-complete",
    });
    await saveBeliefRevision({
      propositionId: next.propositionId,
      fromSnapshotId: initial?.id,
      toSnapshotId: next.id,
      trigger: `完成自由与责任路径；重点受到“${selectedPosition || "尚未选择单一立场"}”的压力测试`,
      explanation: finalReason.trim(),
    });
    await markJourneyComplete("journey:freedom-responsibility");
    setSaved(true);
  }

  const canContinue = [
    true,
    distinction.length > 0,
    argumentChecked && orderCorrect,
    Boolean(selectedPosition),
    false,
  ][stage];

  return (
    <section className="journey-runner">
      <aside className="journey-progress" aria-label="路径进度">
        <p>自由、责任与共同世界</p>
        <ol>
          {stages.map((item, index) => (
            <li className={index === stage ? "active" : index < stage ? "done" : ""} key={item}>
              <span>{index < stage ? <Check size={13} /> : index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
        <small>约 20–30 分钟 · 不计分 · 自动保存</small>
      </aside>

      <div className="journey-stage" ref={stageRef}>
        {stage === 0 ? (
          <div className="lab-step">
            <p className="eyebrow">01 · 定位直觉</p>
            <h1>被预测的人，仍能为自己负责吗？</h1>
            <p className="lab-lede">
              可预测、被决定、被迫和被操纵听起来很相似，但它们可能击中了自由的不同条件。先看见你最初把它们怎样联系起来。
            </p>
            <div className="initial-snapshot">
              <span>你的入口快照</span>
              {initial ? (
                <>
                  <strong>{initial.answer}</strong>
                  <p>{initial.reason || "当时没有留下理由。"}</p>
                  <small>确信程度 {initial.confidence}/5</small>
                </>
              ) : (
                <p>你从实验室直接进入，因此还没有入口快照。可以继续，最后再留下完整判断。</p>
              )}
            </div>
            <div className="lab-principle">
              <CircleHelp size={18} />
              <p>这里不会努力让你“改变答案”。如果结论不变但理由变得更精确，这次路径依然成功。</p>
            </div>
          </div>
        ) : null}

        {stage === 1 ? (
          <div className="lab-step">
            <p className="eyebrow">02 · 概念分离</p>
            <h1>究竟是哪一种变化让行动不再属于你？</h1>
            <p className="lab-lede">选择所有会实质改变你判断的情形。它们不是同一件事。</p>
            <div className="commitment-options">
              {[
                ["prediction", "准确预测", "算法只预测，没有干预你的欲望、理由或处境。"],
                ["manipulation", "植入欲望", "算法公司秘密制造了你追求晋升的欲望。"],
                ["coercion", "外部强迫", "有人以你重视之人的安全威胁你违背承诺。"],
                ["structure", "结构性限制", "拒绝违背承诺会让你失去基本生计，而且别无现实选择。"],
              ].map(([value, title, description]) => (
                <label className={distinction.includes(value) ? "selected" : ""} key={value}>
                  <input
                    type="checkbox"
                    checked={distinction.includes(value)}
                    onChange={() =>
                      setDistinction((current) =>
                        current.includes(value)
                          ? current.filter((item) => item !== value)
                          : [...current, value],
                      )
                    }
                  />
                  <strong>{title}</strong>
                  <p>{description}</p>
                </label>
              ))}
            </div>
            {distinction.length ? (
              <div className="concept-feedback">
                你已经开始区分：是否有原因、是否受外部强迫、欲望从哪里来，以及是否拥有可行替代。这四者需要不同的自由理论回答。
              </div>
            ) : null}
          </div>
        ) : null}

        {stage === 2 ? (
          <div className="lab-step">
            <p className="eyebrow">03 · 论证重构</p>
            <h1>休谟为什么认为“有原因”不等于“不自由”？</h1>
            <p className="lab-lede">用上下按钮排列论证。目标不是猜句子顺序，而是让每一步都为下一步提供理由。</p>
            <ol className="argument-sorter">
              {cards.map((card, index) => (
                <li key={card.id}>
                  <span>{index + 1}</span>
                  <p>{card.text}</p>
                  <div>
                    <button type="button" onClick={() => moveCard(index, -1)} disabled={index === 0} aria-label={`上移：${card.text}`}>
                      <ArrowUp size={15} />
                    </button>
                    <button type="button" onClick={() => moveCard(index, 1)} disabled={index === cards.length - 1} aria-label={`下移：${card.text}`}>
                      <ArrowDown size={15} />
                    </button>
                  </div>
                </li>
              ))}
            </ol>
            <button className="check-argument" type="button" onClick={() => setArgumentChecked(true)}>
              检查论证结构
            </button>
            {argumentChecked ? (
              <div className={`argument-feedback ${orderCorrect ? "correct" : "needs-work"}`}>
                {orderCorrect ? (
                  <>
                    <Check size={18} />
                    <p><b>结构成立。</b>关键不是“行动没有原因”，而是原因是否通过行动者的性格、动机和意志发挥作用，以及是否存在外部强迫。</p>
                  </>
                ) : (
                  <>
                    <RotateCcw size={18} />
                    <p><b>再检查一次。</b>先说明行动具有规律，再定义这里的自由，随后区分规律与强迫，结论才能跟上。</p>
                  </>
                )}
              </div>
            ) : null}
          </div>
        ) : null}

        {stage === 3 ? (
          <div className="lab-step wide-step">
            <p className="eyebrow">04 · 立场分叉</p>
            <h1>第一个真正的分歧，发生在哪里？</h1>
            <p className="lab-lede">不要选择“最像你”的哲学家。选择目前最能说明自由边界、且你愿意承担其理论代价的答案。</p>
            <div className="position-grid">
              {positions.map((position) => (
                <button
                  type="button"
                  className={selectedPosition === position.name ? "selected" : ""}
                  key={position.name}
                  onClick={() => setSelectedPosition(position.name)}
                >
                  <span>{position.key}</span>
                  <h2>{position.name}</h2>
                  <p>{position.definition}</p>
                  <small><b>理论代价：</b>{position.cost}</small>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {stage === 4 ? (
          <div className="lab-step">
            <p className="eyebrow">05 · 修订理由</p>
            <h1>现在，再回答同一个问题</h1>
            <p className="lab-lede">你可以保持原结论。请尽量说明：预测、决定、强迫、操纵和处境限制之间，哪条边界对你真正重要。</p>
            <fieldset className="final-answer-options">
              <legend>可预测的行动仍然可能是自由的吗？</legend>
              {[
                ["yes", "是，仍然可能自由"],
                ["no", "不，一旦可预测就不自由"],
                ["conditional", "取决于欲望与理由如何形成"],
                ["uncertain", "我仍不能确定"],
              ].map(([value, label]) => (
                <label className={finalAnswer === value ? "selected" : ""} key={value}>
                  <input type="radio" name="final-answer" value={value} checked={finalAnswer === value} onChange={() => setFinalAnswer(value)} />
                  {label}
                </label>
              ))}
            </fieldset>
            <label className="final-reflection">
              <span>我现在的理由</span>
              <textarea
                rows={7}
                value={finalReason}
                onChange={(event) => setFinalReason(event.target.value)}
                placeholder="我现在认为……与最初相比，我区分了……我仍未解决的是……"
              />
            </label>
            <label className="confidence-field lab-confidence">
              <span>现在的确信程度</span>
              <input type="range" min="1" max="5" value={confidence} onChange={(event) => setConfidence(Number(event.target.value))} />
              <output>{confidence} / 5</output>
            </label>
            <button className="primary-action" type="button" onClick={finish} disabled={!finalAnswer || !finalReason.trim() || saved}>
              {saved ? "思想变化已保存" : "保存这次修订"} <Check size={17} />
            </button>
            {saved ? (
              <div className="revision-result">
                <span>这次变化已经进入“我的思想地图”</span>
                <p><b>最初：</b>{initial?.reason || "没有记录理由"}</p>
                <p><b>现在：</b>{finalReason}</p>
                <a href="/me">查看思想变化时间线 <ArrowRight size={15} /></a>
              </div>
            ) : null}
          </div>
        ) : null}

        <footer className="journey-navigation">
          <button type="button" onClick={() => setStage((current) => Math.max(0, current - 1))} disabled={stage === 0}>
            <ArrowLeft size={16} /> 上一步
          </button>
          {stage < stages.length - 1 ? (
            <button className="next" type="button" onClick={() => setStage((current) => Math.min(stages.length - 1, current + 1))} disabled={!canContinue}>
              继续 <ArrowRight size={16} />
            </button>
          ) : null}
        </footer>
      </div>
    </section>
  );
}
