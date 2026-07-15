import type { Metadata } from "next";
import { FreedomJourney } from "@/components/labs/freedom-journey";

export const metadata: Metadata = {
  title: "你能为自己负责吗？",
  description: "一条从直觉、概念区分、论证重构到立场修订的自由与责任互动路径。",
};

export default function FreedomJourneyPage() {
  return (
    <div className="journey-page">
      <FreedomJourney />
    </div>
  );
}
