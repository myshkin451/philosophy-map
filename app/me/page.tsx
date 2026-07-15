import type { Metadata } from "next";
import { MyMap } from "@/components/personal/my-map";
import { catalog } from "@/lib/content/catalog";

export const metadata: Metadata = {
  title: "我的思想地图",
  description: "查看判断快照、理由修订、思想笔记和未解决问题，并导出本地个人档案。",
};

export default function MyMapPage() {
  return <MyMap philosophers={catalog.philosophers} />;
}
