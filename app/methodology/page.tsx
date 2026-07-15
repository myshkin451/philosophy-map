import type { Metadata } from "next";
import { ExternalLink, FileCheck2, GitBranch, LockKeyhole } from "lucide-react";
import { catalog } from "@/lib/content/catalog";

export const metadata: Metadata = {
  title: "来源、编辑与数据方法",
  description: "了解思想地形志如何区分原始文本、学术共识、争议解释、教学重构和当代推演。",
};

const evidenceLevels = [
  ["A", "原始文本明确支持", "具有标准卷、章、节、页码或通行学术编号；现代译本不因原著公版而自动成为公版。"],
  ["B", "文本与学术共识", "原始文本提供基础，多项可靠研究对其归属和系统位置形成相对稳定的解释。"],
  ["C", "有研究支持的解释", "具有可靠二手研究，但不能伪装成哲学家本人显式写出的命题。"],
  ["D", "重要的争议解释", "必须同时呈现替代读法、争论焦点和不确定性，地图中通常用虚线关系表示。"],
  ["E", "教学重构或当代推演", "为了帮助理解而重构论证，或把思想用于算法、制度等新情境；明确不归作哲学家原话。"],
];

export default function MethodologyPage() {
  return (
    <article className="methodology-page">
      <header>
        <p className="eyebrow">方法不是附录，而是可信度的一部分</p>
        <h1>我们怎样知道地图上的一条线成立？</h1>
        <p>哲学史不是自然生成的地形。节点的选择、概念的边界和人物之间的关系都包含编辑判断，因此必须能够被追问、被修订，并返回证据。</p>
      </header>

      <section className="method-overview">
        <article><FileCheck2 /><strong>{catalog.sources.length}</strong><span>个一手与学术来源</span><p>来源记录类型、权利状态和用途；文章只链接，不搬运百科。</p></article>
        <article><GitBranch /><strong>{catalog.relations.length}</strong><span>条关系断言</span><p>每条关系单独保存类型、范围、置信等级、解释和证据。</p></article>
        <article><LockKeyhole /><strong>本地</strong><span>个人思想档案</span><p>私人回答、确信程度和笔记默认不离开当前浏览器。</p></article>
      </section>

      <div className="methodology-layout">
        <nav aria-label="方法页目录">
          <a href="#evidence">证据等级</a>
          <a href="#relations">关系分类</a>
          <a href="#editorial">编辑边界</a>
          <a href="#copyright">版权策略</a>
          <a href="#privacy">个人数据</a>
        </nav>
        <div>
          <section id="evidence">
            <p className="eyebrow">证据等级 A–E</p>
            <h2>把“哲学家说过”和“我们这样重构”分开</h2>
            <div className="evidence-levels">
              {evidenceLevels.map(([level, title, body]) => (
                <article key={level}>
                  <span>{level}</span><div><h3>{title}</h3><p>{body}</p></div>
                </article>
              ))}
            </div>
          </section>

          <section id="relations">
            <p className="eyebrow">关系是一等实体</p>
            <h2>“影响”这个词远远不够</h2>
            <p>地图明确区分有文献的影响、继承、发展、批评、拒斥、重构、问题转换和后设比较。时间先后和概念相似不能自动变成历史影响；后人拿两位哲学家作比较，也不能倒写成他们真的互相回应过。</p>
            <div className="relation-taxonomy">
              {["documented-influence", "inherits", "develops", "criticizes", "rejects", "reframes", "question-shift", "parallel-comparison"].map((item) => <span key={item}>{item}</span>)}
            </div>
          </section>

          <section id="editorial">
            <p className="eyebrow">当前内容状态</p>
            <h2>“深度”必须说明是对什么而言</h2>
            <p>首版 12 位哲学家是围绕“自由、责任与共同世界”的主题深度条目，而不是声称已经覆盖其全部思想的百分之九十。每个页面都标注当前范围和修订号；未来扩展认识论、形而上学、伦理与政治维度时，仍沿用同一实体和证据系统。</p>
            <aside>专业内容在发布前必须通过：结构校验、来源存在性、关系端点、论证完整性、术语边界与人工审阅。未经人工审核的 AI 草稿不能标记为 published。</aside>
          </section>

          <section id="copyright">
            <p className="eyebrow">版权与引用</p>
            <h2>开放访问不等于可以复制</h2>
            <p>本项目采用原创中文释义。古典原著进入公版，并不意味着现代中文或英文译本也进入公版；因此一手材料优先保存标准定位和必要的短术语，而不是复刻长译文。</p>
            <ul>
              <li><a href="https://plato.stanford.edu/info.html" target="_blank" rel="noreferrer">SEP 编辑与使用信息 <ExternalLink size={13} /></a></li>
              <li><a href="https://iep.utm.edu/home/copyright/" target="_blank" rel="noreferrer">IEP 版权说明 <ExternalLink size={13} /></a></li>
              <li><a href="https://www.copyright.gov/circs/circ14.pdf" target="_blank" rel="noreferrer">美国版权局：翻译与衍生作品 <ExternalLink size={13} /></a></li>
            </ul>
          </section>

          <section id="privacy">
            <p className="eyebrow">本地优先</p>
            <h2>你的私人文字不是我们的内容原料</h2>
            <p>首版不要求注册。思想快照、理由、笔记、收藏与路径进度保存于当前浏览器的 IndexedDB；它们不会被发送到分析服务。你可以随时导出 JSON 档案、再次导入，或一键删除全部本地数据。</p>
            <p>浏览器数据并不是可靠云备份：清理网站数据、使用无痕窗口或更换设备都可能导致丢失。需要长期保存时，请主动导出。</p>
          </section>
        </div>
      </div>
    </article>
  );
}
