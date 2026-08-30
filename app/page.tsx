import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "张纹瑞｜研究、分析与项目作品集",
  description: "张纹瑞的个人履历、项目研究、行业报告与荣誉成果展示。",
};

const projects = [
  {
    index: "01",
    eyebrow: "信用风险 · 实证研究",
    title: "富滇银行信用风险评估及管理对策研究",
    summary:
      "针对非上市城商行市场数据不足的问题，构建“风险测度—来源识别—管理验证”一体化框架。",
    result: "3.548%",
    resultLabel: "测算预期违约率",
    facts: ["2014—2023 财务与信贷数据", "42 家上市银行对照样本", "PFM · AHP · SEM"],
    note: "专业初评第一 · 学院一等奖",
    href: "/files/fudian-bank-credit-risk.docx",
    color: "blue",
  },
  {
    index: "02",
    eyebrow: "平台经济 · 竞争策略",
    title: "滴滴平台的双边市场机制、竞争策略与反垄断分析",
    summary:
      "从有效供需密度、非对称多归属与算法匹配出发，解释平台竞争优势及动态定价的多目标权衡。",
    result: "A",
    resultLabel: "课程报告评级",
    facts: ["双边市场与联合定价", "司机访谈与案例研究", "竞争政策与算法治理"],
    note: "课程前 30%",
    href: "/files/didi-platform-economics.docx",
    color: "orange",
  },
  {
    index: "03",
    eyebrow: "权益研究 · 商用显示",
    title: "宸展光电深度研究报告",
    summary:
      "围绕商用智能显示基本盘与车载显示第二增长曲线，完成行业空间、竞争格局、盈利预测与估值分析。",
    result: "30+",
    resultLabel: "年行业积淀观察",
    facts: ["零售与餐饮应用场景", "车载显示成长空间", "2024—2026 盈利预测"],
    note: "研究所成果",
    href: "/files/cvte-equity-research.docx",
    color: "green",
  },
];

const awards = [
  { title: "国家奖学金", meta: "连续两年", image: "/awards/national-scholarship.webp" },
  { title: "美国大学生数学建模竞赛 M 奖", meta: "国际级", image: "/awards/mcm-meritorious.webp" },
  { title: "CMAU 市场策划大赛国家二等奖", meta: "国家级", image: "/awards/cmau-national-second.webp" },
  { title: "iCAN 创新创业大赛国家三等奖", meta: "国家级", image: "/awards/ican-national-third.webp" },
  { title: "全国大学生数学竞赛二等奖", meta: "国家级", image: "/awards/math-national-second.webp" },
  { title: "统计建模大赛省一等奖", meta: "省级", image: "/awards/statistics-provincial-first.webp" },
  { title: "“互联网+”省级金奖", meta: "省级", image: "/awards/internet-plus-gold.webp" },
  { title: "正大杯市场调查大赛国家三等奖", meta: "国家级", image: "/awards/zhengda-national-third.webp" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="返回首页">WR<span>·</span></a>
        <nav aria-label="主导航">
          <a href="#work">项目</a>
          <a href="#experience">经历</a>
          <a href="#awards">荣誉</a>
          <a href="#about">关于</a>
        </nav>
        <a className="header-resume" href="/files/resume-zhang-wenrui.pdf" target="_blank">查看简历 <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker"><span className="status-dot" /> OPEN TO OPPORTUNITIES · 2027</div>
        <h1>把复杂问题，<br />变成<span>可验证的结论。</span></h1>
        <div className="hero-lower">
          <p className="hero-intro">你好，我是张纹瑞。复旦大学数字经济硕士在读，关注金融、产业与平台经济，用数据分析和结构化研究支持真实决策。</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">浏览精选项目 <span>↓</span></a>
            <a className="text-link" href="mailto:25210680198@m.fudan.edu.cn">与我联系 <span>↗</span></a>
          </div>
        </div>
        <div className="hero-metrics" aria-label="个人关键数据">
          <div><strong>1<span>/53</span></strong><p>本科专业排名</p></div>
          <div><strong>3.8<span>/4.0</span></strong><p>复旦学业成绩</p></div>
          <div><strong>20<span>亿元</span></strong><p>城市更新投资测算</p></div>
          <div><strong>2<span>次</span></strong><p>国家奖学金</p></div>
        </div>
      </section>

      <section className="section projects" id="work">
        <div className="section-heading">
          <div><span className="section-no">01</span><p>SELECTED WORK</p></div>
          <h2>精选研究与项目</h2>
          <p className="section-copy">从问题定义、数据建模到结论表达，展示我如何建立分析框架并完成可交付成果。</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className={`project-card ${project.color}`} key={project.title}>
              <div className="project-topline"><span>{project.index}</span><span>{project.eyebrow}</span></div>
              <div className="project-grid">
                <div className="project-main">
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul>{project.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
                </div>
                <div className="project-result">
                  <strong>{project.result}</strong>
                  <p>{project.resultLabel}</p>
                  <span>{project.note}</span>
                </div>
              </div>
              <a className="project-link" href={project.href} download>获取完整报告 <span>↘</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-heading light">
          <div><span className="section-no">02</span><p>EXPERIENCE</p></div>
          <h2>把研究带到真实业务里</h2>
          <p className="section-copy">横跨项目融资、资产管理与证券研究，以严谨分析支持融资、产品与投资判断。</p>
        </div>
        <div className="timeline">
          <article>
            <div className="timeline-time">2026.03 — 2026.08</div>
            <div><p className="company">上海同济工程咨询有限公司</p><h3>项目融资助理</h3></div>
            <p>完成约 20 亿元投资与现金流测算，协同政府部门及金融机构迭代城市更新融资方案，推动项目通过评审并实现资金投放。</p>
            <span className="impact">国开行省内学习标杆项目</span>
          </article>
          <article>
            <div className="timeline-time">2025.10 — 2026.01</div>
            <div><p className="company">鸣熙资产管理有限公司</p><h3>市场管培生</h3></div>
            <p>参与中证 1000 市场中性产品研究，拆解 Alpha 与 Beta；完成 20 份尽调材料、支持 10 场渠道路演及 30 份零差错录单。</p>
            <span className="impact">百亿私募 · 产品研究与募集运营</span>
          </article>
          <article>
            <div className="timeline-time">2024.10 — 2025.04</div>
            <div><p className="company">国泰海通研究所</p><h3>医药产业实习生</h3></div>
            <p>搭建“技术演进—研发环节—产业链影响”研究框架，跟踪 10 余家 CXO 公司，整理 30 份中英文会议纪要并支持首次覆盖报告。</p>
            <span className="impact">新财富团队 · 行业与公司研究</span>
          </article>
        </div>
      </section>

      <section className="section awards" id="awards">
        <div className="section-heading">
          <div><span className="section-no">03</span><p>RECOGNITION</p></div>
          <h2>荣誉不只是结果，<br />也是长期投入的证据。</h2>
          <p className="section-copy">精选学业、建模、创新创业与商业分析相关荣誉。点击证书可查看原图。</p>
        </div>
        <div className="award-grid">
          {awards.map((award, index) => (
            <a className="award-card" href={award.image} target="_blank" key={award.title}>
              <div className="award-image"><img src={award.image} alt={`${award.title}证书`} loading="lazy" /></div>
              <div><span>{String(index + 1).padStart(2, "0")} · {award.meta}</span><h3>{award.title}</h3></div>
            </a>
          ))}
        </div>
      </section>

      <section className="section about" id="about">
        <div className="about-title"><span>04 · ABOUT</span><h2>研究者的严谨，<br />行动者的速度。</h2></div>
        <div className="about-content">
          <p>我喜欢把模糊的问题拆解成清晰的假设、数据和行动方案。我的经历连接了金融研究、产业分析、平台经济和项目融资，也让我能够在不同语境下快速理解业务并形成可靠交付。</p>
          <div className="education">
            <div><span>2025 — 2027</span><strong>复旦大学</strong><p>经济学院 · 数字经济硕士</p></div>
            <div><span>2021 — 2025</span><strong>大连理工大学</strong><p>经济管理学院 · 金融学学士</p></div>
          </div>
          <div className="skills">
            <span>Python</span><span>SQL</span><span>R</span><span>Stata</span><span>Wind</span><span>iFinD</span><span>CSMAR</span><span>Excel</span>
          </div>
        </div>
      </section>

      <footer>
        <p className="footer-kicker">LET&apos;S CONNECT</p>
        <h2>期待与你讨论<br /><a href="mailto:25210680198@m.fudan.edu.cn">下一个有价值的问题。<span>↗</span></a></h2>
        <div className="footer-bottom">
          <p>张纹瑞 · Shanghai, China</p>
          <div><a href="mailto:25210680198@m.fudan.edu.cn">Email</a><a href="/files/resume-zhang-wenrui.pdf" target="_blank">简历 PDF</a><a href="#top">回到顶部 ↑</a></div>
        </div>
      </footer>
    </main>
  );
}
