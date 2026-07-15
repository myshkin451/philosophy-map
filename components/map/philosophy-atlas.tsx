"use client";

import {
  Background,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { ArrowRight, BookOpen, List, Map as MapIcon, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { memo, useMemo, useState } from "react";
import type {
  MapLayout,
  Philosopher,
  Question,
  Relation,
} from "@/lib/domain/schema";

type AtlasNodeData = {
  philosopher: Philosopher;
  active: boolean;
};

type AtlasNode = Node<AtlasNodeData, "thinker">;

const relationLabels: Record<Relation["kind"], string> = {
  "documented-influence": "有文献的影响",
  inherits: "继承",
  criticizes: "批评",
  develops: "发展",
  reframes: "重构",
  rejects: "拒斥",
  "parallel-comparison": "后设比较",
  "question-shift": "问题转换",
};

const relationColors: Record<Relation["kind"], string> = {
  "documented-influence": "#496b68",
  inherits: "#496b68",
  criticizes: "#8b5b61",
  develops: "#3f6d86",
  reframes: "#75608a",
  rejects: "#8b5b61",
  "parallel-comparison": "#9a8c78",
  "question-shift": "#ad6c3e",
};

const PhilosopherMapNode = memo(function PhilosopherMapNode({
  data,
  selected,
}: NodeProps<AtlasNode>) {
  const { philosopher, active } = data;
  return (
    <div
      className={`atlas-node ${active ? "active" : "muted"} ${selected ? "selected" : ""}`}
      aria-label={`${philosopher.nameZh}，${philosopher.life.display}。${philosopher.oneSentence}`}
    >
      <Handle type="target" position={Position.Left} className="map-handle" />
      <span className="node-era">{philosopher.life.display}</span>
      <strong>{philosopher.nameZh}</strong>
      <small>{philosopher.nameEn}</small>
      <p>{philosopher.oneSentence}</p>
      <Handle type="source" position={Position.Right} className="map-handle" />
    </div>
  );
});

const nodeTypes = { thinker: PhilosopherMapNode };

function AtlasCanvas({
  philosophers,
  relations,
  questions,
  layout,
  initialQuestion,
  initialMode,
}: {
  philosophers: Philosopher[];
  relations: Relation[];
  questions: Question[];
  layout: MapLayout[];
  initialQuestion: string;
  initialMode: "map" | "list";
}) {
  const initialQuestionId =
    questions.find((question) => question.slug === initialQuestion)?.id ??
    "question:freedom";
  const [questionId, setQuestionId] = useState(initialQuestionId);
  const [selectedId, setSelectedId] = useState("philosopher:kant");
  const [mode, setMode] = useState<"map" | "list">(initialMode);

  const visibleRelations = useMemo(
    () =>
      relations.filter((relation) => relation.questionIds.includes(questionId)),
    [questionId, relations],
  );

  const relatedIds = useMemo(
    () =>
      new Set(
        visibleRelations.flatMap((relation) => [
          relation.sourceId,
          relation.targetId,
        ]),
      ),
    [visibleRelations],
  );

  const nodes = useMemo<AtlasNode[]>(() => {
    const positionById = new Map(layout.map((item) => [item.entityId, item]));
    return philosophers.map((philosopher) => {
      const position = positionById.get(philosopher.id) ?? { x: 0, y: 0 };
      return {
        id: philosopher.id,
        type: "thinker",
        position: { x: position.x, y: position.y },
        data: {
          philosopher,
          active: relatedIds.has(philosopher.id),
        },
        draggable: false,
        selectable: true,
        focusable: true,
        ariaLabel: `${philosopher.nameZh}，${philosopher.oneSentence}`,
      };
    });
  }, [layout, philosophers, relatedIds]);

  const edges = useMemo<Edge[]>(
    () =>
      visibleRelations.map((relation) => ({
        id: relation.id,
        source: relation.sourceId,
        target: relation.targetId,
        label: relationLabels[relation.kind],
        markerEnd: { type: MarkerType.ArrowClosed, width: 14, height: 14 },
        style: {
          stroke: relationColors[relation.kind],
          strokeWidth: selectedId &&
            (relation.sourceId === selectedId || relation.targetId === selectedId)
            ? 2.6
            : 1.25,
          strokeDasharray:
            relation.certainty === "contested" ||
            relation.kind === "parallel-comparison"
              ? "7 6"
              : undefined,
          opacity:
            selectedId &&
            relation.sourceId !== selectedId &&
            relation.targetId !== selectedId
              ? 0.22
              : 0.82,
        },
        labelStyle: { fill: "#625a4f", fontSize: 10, fontWeight: 600 },
        labelBgStyle: { fill: "#f3efe6", fillOpacity: 0.88 },
      })),
    [selectedId, visibleRelations],
  );

  const selected = philosophers.find((item) => item.id === selectedId);
  const selectedRelations = visibleRelations.filter(
    (item) => item.sourceId === selectedId || item.targetId === selectedId,
  );
  const activeQuestion = questions.find((item) => item.id === questionId);

  return (
    <div className="atlas-workspace">
      <aside className="atlas-toolbar" aria-label="地图透镜与视图">
        <div className="toolbar-title">
          <SlidersHorizontal size={16} aria-hidden="true" />
          <span>问题透镜</span>
        </div>
        <div className="question-lens-list">
          {questions.map((question) => (
            <button
              type="button"
              className={question.id === questionId ? "active" : ""}
              style={{ "--lens-color": question.color } as React.CSSProperties}
              key={question.id}
              onClick={() => setQuestionId(question.id)}
            >
              <span aria-hidden="true" />
              {question.shortTitle}
              <small>{relations.filter((relation) => relation.questionIds.includes(question.id)).length}</small>
            </button>
          ))}
        </div>
        <div className="view-switch" aria-label="地图显示方式">
          <button
            type="button"
            className={mode === "map" ? "active" : ""}
            onClick={() => setMode("map")}
          >
            <MapIcon size={15} /> 地图
          </button>
          <button
            type="button"
            className={mode === "list" ? "active" : ""}
            onClick={() => setMode("list")}
          >
            <List size={15} /> 大纲
          </button>
        </div>
        <div className="relation-key">
          <p>关系不是同一种线</p>
          <span><i className="line solid" /> 直接证据或学术共识</span>
          <span><i className="line dashed" /> 后设比较或争议解释</span>
        </div>
      </aside>

      <section className="atlas-stage" aria-label={`${activeQuestion?.title}的哲学地图`}>
        <header className="atlas-stage-header">
          <div>
            <p className="eyebrow">当前问题</p>
            <h2>{activeQuestion?.title}</h2>
          </div>
          <p>{activeQuestion?.stakes}</p>
        </header>
        {!visibleRelations.length ? (
          <div className="atlas-empty-state">
            <span aria-hidden="true">∅</span>
            <h3>当前纵切面还没有可负责地画出的关系</h3>
            <p>“{activeQuestion?.shortTitle}”被保留为根本问题入口，但首版主题内容不足以支持人物之间的历史或解释关系。我们选择公开缺口，而不是用时间先后与词语相似性制造连线。</p>
            <Link href="/methodology#relations">为什么一条关系需要证据 →</Link>
          </div>
        ) : mode === "map" ? (
          <div className="react-flow-wrap">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              onNodeClick={(_, node) => setSelectedId(node.id)}
              fitView
              fitViewOptions={{ padding: 0.15, maxZoom: 0.9 }}
              minZoom={0.28}
              maxZoom={1.5}
              nodesDraggable={false}
              nodesConnectable={false}
              elementsSelectable
              proOptions={{ hideAttribution: true }}
              aria-label="可缩放的哲学思想关系地图"
            >
              <Background color="#cfc5b4" gap={24} size={1} />
              <Controls showInteractive={false} />
            </ReactFlow>
          </div>
        ) : (
          <div className="atlas-outline">
            {philosophers
              .filter((item) => relatedIds.has(item.id))
              .map((philosopher) => {
                const outgoing = visibleRelations.filter(
                  (relation) => relation.sourceId === philosopher.id,
                );
                return (
                  <article key={philosopher.id}>
                    <button type="button" onClick={() => setSelectedId(philosopher.id)}>
                      <span>{philosopher.life.display}</span>
                      <strong>{philosopher.nameZh}</strong>
                      <small>{philosopher.oneSentence}</small>
                    </button>
                    {outgoing.length ? (
                      <ul>
                        {outgoing.map((relation) => (
                          <li key={relation.id}>
                            <b>{relationLabels[relation.kind]}</b>
                            {philosophers.find((item) => item.id === relation.targetId)?.nameZh}
                            <span>{relation.summary}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                );
              })}
          </div>
        )}
      </section>

      <aside className="atlas-inspector" aria-live="polite">
        {selected ? (
          <>
            <div className="inspector-kicker">
              <span>{selected.life.display}</span>
              <span>{selected.traditions[0]}</span>
            </div>
            <h2>{selected.nameZh}</h2>
            <p className="inspector-original">{selected.nameEn}</p>
            <p className="inspector-thesis">{selected.oneSentence}</p>
            <div className="inspector-question">
              <span>他真正面对的困难</span>
              <p>{selected.coreQuestion}</p>
            </div>
            <div className="inspector-concepts">
              {selected.concepts.slice(0, 3).map((concept) => (
                <span key={concept.id}>{concept.labelZh}</span>
              ))}
            </div>
            <div className="inspector-relations">
              <h3>当前透镜中的关系</h3>
              {selectedRelations.length ? (
                selectedRelations.map((relation) => (
                  <details key={relation.id}>
                    <summary>{relationLabels[relation.kind]}</summary>
                    <p>{relation.summary}</p>
                    <small>
                      证据等级：{relation.certainty} · {relation.evidence[0]?.locator}
                    </small>
                  </details>
                ))
              ) : (
                <p className="muted-copy">切换问题透镜，查看他在其他争论中的位置。</p>
              )}
            </div>
            <Link className="inspector-link" href={`/philosophers/${selected.slug}`}>
              <BookOpen size={16} /> 进入完整思想世界 <ArrowRight size={15} />
            </Link>
          </>
        ) : null}
      </aside>
    </div>
  );
}

export function PhilosophyAtlas(props: Parameters<typeof AtlasCanvas>[0]) {
  return (
    <ReactFlowProvider>
      <AtlasCanvas {...props} />
    </ReactFlowProvider>
  );
}
