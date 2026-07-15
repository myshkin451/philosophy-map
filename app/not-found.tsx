import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <span aria-hidden="true">404</span>
      <p className="eyebrow">这条思想路径暂时没有铺设</p>
      <h1>你走到了地图之外</h1>
      <p>页面可能已经移动，也可能是尚未收录的哲学家或问题。地图仍然可以带你回到有证据的道路。</p>
      <div>
        <Link className="primary-link" href="/map">返回思想地图</Link>
        <Link href="/">回到首页</Link>
      </div>
    </main>
  );
}
