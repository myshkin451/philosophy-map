import type { Metadata } from "next";
import { PhilosophyAtlas } from "@/components/map/philosophy-atlas";
import { catalog } from "@/lib/content/catalog";

export const metadata: Metadata = {
  title: "探索思想地图",
  description: "以根本问题为透镜，查看哲学家之间有类型、有证据的继承、批评、重构与问题转换。",
};

export default async function MapPage({
  searchParams,
}: {
  searchParams: Promise<{ question?: string; view?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="map-page">
      <PhilosophyAtlas
        philosophers={catalog.philosophers}
        relations={catalog.relations}
        questions={catalog.questions}
        layout={catalog.layout}
        initialQuestion={params.question ?? "freedom"}
        initialMode={params.view === "list" ? "list" : "map"}
      />
    </div>
  );
}
