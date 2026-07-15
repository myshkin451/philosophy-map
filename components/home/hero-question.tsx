"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { saveStanceSnapshot } from "@/lib/personal/repository";

const answers = [
  ["yes", "仍然自由"],
  ["no", "不再自由"],
  ["uncertain", "条件不足"],
  ["reject", "我拒绝这个设定"],
] as const;

export function HeroQuestion() {
  const [answer, setAnswer] = useState<string>("");
  const [reason, setReason] = useState("");
  const [confidence, setConfidence] = useState(3);
  const [saving, setSaving] = useState(false);

  async function begin() {
    if (!answer) return;
    setSaving(true);
    await saveStanceSnapshot({
      propositionId: "proposition:prediction-cancels-freedom",
      answer,
      reason: reason.trim(),
      confidence,
      context: "home-entry",
    });
    window.location.href = "/journeys/freedom-responsibility";
  }

  return (
    <div className="hero-question-card">
      <div className="scenario-label">
        <span>入口困境</span>
        <small>你的答案不会被判分</small>
      </div>
      <p className="scenario-copy">
        一个算法已经连续一年准确预测你的每次重大选择。明天，它预测你会为了晋升而违背一个承诺——而你果然这样做了。
      </p>
      <fieldset className="answer-grid">
        <legend>这次行动仍然是自由的吗？</legend>
        {answers.map(([value, label]) => (
          <label className={answer === value ? "selected" : ""} key={value}>
            <input
              type="radio"
              name="freedom-answer"
              value={value}
              checked={answer === value}
              onChange={() => setAnswer(value)}
            />
            <span>{label}</span>
            {answer === value ? <Check size={17} aria-hidden="true" /> : null}
          </label>
        ))}
      </fieldset>
      <label className="reason-field">
        <span>用一句话说明理由</span>
        <textarea
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          placeholder="例如：被预测不等于被迫，但我还不确定欲望是不是‘我的’……"
          rows={3}
        />
      </label>
      <label className="confidence-field">
        <span>我对这个判断的确信程度</span>
        <input
          type="range"
          min="1"
          max="5"
          value={confidence}
          onChange={(event) => setConfidence(Number(event.target.value))}
        />
        <output>{confidence} / 5</output>
      </label>
      <button className="primary-action" type="button" onClick={begin} disabled={!answer || saving}>
        {saving ? "正在保存思想快照" : "带着我的答案进入"}
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p className="privacy-note">你的回答只保存在当前浏览器，不会被发送到服务器。</p>
    </div>
  );
}
