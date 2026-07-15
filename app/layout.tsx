import type { Metadata } from "next";
import { AppShell } from "@/components/shell/app-shell";
import "@xyflow/react/dist/style.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "思想地形志 · Atlas of Arguments",
    template: "%s · 思想地形志",
  },
  description:
    "一张以问题、论证与证据为道路的互动西方哲学地图；在比较与反驳中记录自己的思想变化。",
  applicationName: "思想地形志",
  keywords: ["哲学地图", "西方哲学", "知识图谱", "思想实验", "论证图"],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "思想地形志 · Atlas of Arguments",
    title: "思想地形志 · Atlas of Arguments",
    description: "沿着问题、论证、分歧与证据行走的互动西方哲学地图。",
    images: [
      {
        url: "/og.png",
        width: 1792,
        height: 1024,
        alt: "思想地形志的抽象思想地图：不同颜色的节点通过实线和虚线在纸张地形上形成分叉路径",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "思想地形志 · Atlas of Arguments",
    description: "沿着问题、论证、分歧与证据行走的互动西方哲学地图。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
