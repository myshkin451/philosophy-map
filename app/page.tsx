import Link from "next/link";
import { ArrowRight, BookOpen, GitBranch, Scale } from "lucide-react";
import { HeroQuestion } from "@/components/home/hero-question";
import { catalog } from "@/lib/content/catalog";

export default function HomePage() {
  const deepCount = catalog.philosophers.filter(
    (item) => item.coverageLevel === "deep",
  ).length;

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">不是浏览哲学史，而是进入它</p>
          <h1>
            让思想成为一张
            <em>可以行走的地图</em>
          </h1>
          <p className="hero-lede">
            从一个真实困境出发，沿着概念、论证、反驳与思想史关系前进；最后留下的不是“你像哪位哲学家”，而是你为什么改变或坚持了自己的判断。
          </p>
          <div className="hero-secondary-actions">
            <Link href="/map">
              直接探索地图 <ArrowRight size={16} />
            </Link>
            <Link href="/methodology">查看我们的证据标准</Link>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>{deepCount}</dt>
              <dd>位主题深度哲学家</dd>
            </div>
            <div>
              <dt>{catalog.relations.length}</dt>
              <dd>条有来源关系</dd>
            </div>
            <div>
              <dt>{catalog.questions.length}</dt>
              <dd>个根本问题入口</dd>
            </div>
          </dl>
        </div>
        <HeroQuestion />
      </section>

      <section className="home-principles" aria-labelledby="principles-title">
        <div className="section-heading">
          <p className="eyebrow">一张地图，三种深度</p>
          <h2 id="principles-title">看见关系，也要承受论证</h2>
          <p>地图只是方向感。真正的学习发生在你能够复原一个论证、面对它的最强反例，并重新说明自己的理由时。</p>
        </div>
        <div className="principle-grid">
          <article>
            <GitBranch aria-hidden="true" />
            <span>01</span>
            <h3>有类型、有证据的关系</h3>
            <p>继承、反驳、重构和后世比较不会再混成一条含糊的“影响线”。每条边都能追溯解释与来源。</p>
          </article>
          <article>
            <Scale aria-hidden="true" />
            <span>02</span>
            <h3>可以被压力测试的立场</h3>
            <p>开放问题不伪装成标准答案。系统只检查概念边界、论证结构，以及你的承诺之间可能存在的张力。</p>
          </article>
          <article>
            <BookOpen aria-hidden="true" />
            <span>03</span>
            <h3>从释义返回原著</h3>
            <p>核心命题区分原始文本、学术共识、争议解释和项目推演；现代译本不会被偷偷当作公共素材搬运。</p>
          </article>
        </div>
      </section>

      <section className="home-path-preview">
        <div>
          <p className="eyebrow">首条完整思想路径</p>
          <h2>你能为自己负责吗？</h2>
          <p>
            从亚里士多德的行动起源、爱比克泰德的控制二分，到斯宾诺莎的必然性、休谟的相容论、康德的自治、尼采的罪责谱系、萨特的处境选择与阿伦特的公共自由。
          </p>
          <Link className="primary-link" href="/journeys/freedom-responsibility">
            进入路径 <ArrowRight size={17} />
          </Link>
        </div>
        <ol className="path-stations" aria-label="自由与责任路径站点">
          {["行动从哪里开始", "必然世界中的自由", "给自己立法", "谁发明了罪责", "处境中的选择", "自由成为公共事实"].map(
            (station, index) => (
              <li key={station}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {station}
              </li>
            ),
          )}
        </ol>
      </section>
    </div>
  );
}
