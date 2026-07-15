import type { Metadata } from "next";
import { CompareWorkbench } from "@/components/compare/compare-workbench";
import { catalog } from "@/lib/content/catalog";

export const metadata: Metadata = {
  title: "比较思想系统",
  description: "围绕共享问题、术语定义、分歧前提、解释力与理论代价比较两位哲学家。",
};

export default function ComparePage() {
  return (
    <CompareWorkbench
      philosophers={catalog.philosophers}
      questions={catalog.questions}
    />
  );
}
