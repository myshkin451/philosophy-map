import type { Metadata } from "next";
import { FreedomJourney } from "@/components/labs/freedom-journey";

export const metadata: Metadata = {
  title: "论证实验室：被预测的人",
  description: "区分预测、决定、强迫与操纵，并重构休谟关于自由与必然的论证。",
};

export default function PredictedPersonLabPage() {
  return (
    <div className="journey-page">
      <FreedomJourney />
    </div>
  );
}
