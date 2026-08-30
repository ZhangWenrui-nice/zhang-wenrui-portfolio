import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "张纹瑞｜个人简历与项目作品",
  description: "张纹瑞的教育经历、实习经历、项目成果与荣誉证书。",
};

const internships = [
  {
    time: "2026.03 — 2026.08",
    company: "上海同济工程咨询有限公司",
    role: "项目融资助理",
    points: [
      "围绕 W 市城市更新项目开展资产排摸、地块核实与居民需求调研，完成约 20 亿元投资、经营收入与现金流测算。",
      "对接国开行及商业银行迭代融资方案，推动项目通过评审并实现资金投放；参与 PPP 项目争议梳理与三轮谈判。",
    ],
  },
  {
    time: "2025.10 — 2026.01",
    company: "鸣熙资产管理有限公司",
    role: "市场管培生（百亿私募）",
    points: [
      "参与中证 1000 市场中性产品研究，拆解 Alpha 与 Beta，提炼低市场暴露、小盘 Alpha、控制回撤的产品定位。",
      "完成 20 份尽调材料，支持 10 场渠道路演，并办理 30 份客户录单与申赎业务，保持零差错。",
    ],
  },
  {
    time: "2024.10 — 2025.04",
    company: "国泰海通研究所",
    role: "医药产业实习生（新财富团队）",
    points: [
      "围绕 AI+CXO 搭建“技术演进—研发环节—产业链影响”研究框架，分析 AI 对药物发现及 CDMO 需求的影响。",
      "跟踪 10 余家 CXO 公司，整理 30 份中英文会议纪要，搭建盈利预测模型并支持首次覆盖报告撰写。",
    ],
  },
];

const projects = [
  {
    title: "无为环城河片区城市更新综合提升项目（一期）",
    time: "2026.03 — 2026.07",
    label: "项目融资 · 城市更新",
    description: "围绕环城河片区 3.58 平方公里更新范围，统筹老旧街区、公共服务、历史文化街区、生态修复与市政设施提升，参与建设内容设计、投资估算、经营收入及偿债方案测算。项目总投资约 21.74 亿元，拟银行融资 17.20 亿元。",
    result: "5 个子项目 · 投融资与现金流整体谋划",
  },
  {
    title: "滴滴平台的双边市场机制、竞争策略与反垄断分析",
    time: "2026.04 — 2026.06",
    label: "平台经济",
    description: "结合双边市场、平台定价与竞争政策框架，通过公开资料、案例和访谈分析有效供需密度、非对称多归属及动态定价机制。",
    result: "课程报告 A 评级（前 30%）",
  },
  {
    title: "大语言模型在招聘评价中的偏见识别与治理",
    time: "2026",
    label: "AI 治理",
    description: "选取 DeepSeek、千问和 ChatGPT，围绕三个岗位完成 36 组配对实验；未发现明显性别差异，但识别出突出的候选人顺序偏差。",
    result: "中欧美制度比较 · 全流程治理框架",
  },
  {
    title: "富滇银行信用风险评估及管理对策研究",
    time: "2024.06 — 2024.10",
    label: "金融风险",
    description: "基于 2014—2023 年财务及信贷数据和 42 家上市银行样本，构建 PFM、AHP 与 SEM 模型，测得预期违约率 3.548%，识别主要风险来源。",
    result: "专业初评第一 · 学院一等奖",
  },
  {
    title: "东北老旧工业厂房的改造路径探究",
    time: "2024",
    label: "城市更新",
    description: "融合 3,676 条网络评论、问卷与实地访谈，运用 LDA、岭回归、随机森林、K-means、CRITIC 与结构方程模型提出工业文创园改造与运营建议。",
    result: "多源数据调研与综合建模",
  },
  {
    title: "Watch out, the ball with momentum!",
    time: "2024.01 — 2024.02",
    label: "数学建模",
    description: "以网球比赛动量为主题，比较 LGBM、XGBoost、SVC、MLP 等模型，结合 Optuna、Logistic、SHAP 与 Sobol 指数完成胜率预测和稳健性检验。",
    result: "美国大学生数学建模竞赛 M 奖",
  },
];

const downloads = [
  { title: "无为环城河片区城市更新综合提升项目（一期）", type: "DOCX · 项目融资与城市更新", href: "/files/wuwei-urban-renewal.docx" },
  { title: "滴滴平台的双边市场机制、竞争策略与反垄断分析", type: "DOCX · 平台经济", href: "/files/didi-platform-economics.docx" },
  { title: "大语言模型在招聘评价中的偏见识别与治理", type: "PDF · AI 治理", href: "/files/llm-recruitment-bias.pdf" },
  { title: "富滇银行信用风险评估及管理对策研究", type: "DOCX · 金融风险", href: "/files/fudian-bank-credit-risk.docx" },
  { title: "东北老旧工业厂房的改造路径探究", type: "DOCX · 城市更新", href: "/files/industrial-heritage-renewal.docx" },
  { title: "Watch out, the ball with momentum!", type: "PDF · 数学建模（英文）", href: "/files/mcm-paper.pdf" },
];

const nationalAwards = [
  { title: "国家奖学金", note: "连续两年", image: "/awards/national-scholarship.webp" },
  { title: "CMAU 市场策划大赛国家二等奖", note: "国家级", image: "/awards/cmau-national-second.webp" },
  { title: "全国大学生数学竞赛二等奖", note: "国家级", image: "/awards/math-national-second.webp" },
  { title: "iCAN 大学生创新创业大赛国家三等奖", note: "国家级", image: "/awards/ican-national-third.webp" },
  { title: "正大杯市场调查大赛国家三等奖", note: "国家级", image: "/awards/zhengda-national-third.webp" },
  { title: "美国大学生数学建模竞赛 M 奖", note: "国际级", image: "/awards/mcm-meritorious.webp" },
];

const provincialAwards = [
  { title: "统计建模大赛省一等奖", note: "省级", image: "/awards/statistics-provincial-first.webp" },
  { title: "“互联网+”大学生创新创业大赛省级金奖", note: "省级", image: "/awards/internet-plus-gold.webp" },
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="name-mark" href="#top">张纹瑞</a>
        <nav aria-label="主导航">
          <a href="#education">教育</a>
          <a href="#experience">实习</a>
          <a href="#projects">项目</a>
          <a href="#works">作品</a>
          <a href="#honors">荣誉</a>
        </nav>
        <a className="resume-link" href="/files/resume-zhang-wenrui.pdf" target="_blank">简历 PDF ↗</a>
      </header>

      <section className="intro" id="top">
        <div className="intro-copy">
          <p className="eyebrow">PERSONAL PORTFOLIO</p>
          <h1>张纹瑞</h1>
          <p className="intro-role">复旦大学经济学院 · 数字经济硕士在读</p>
          <p className="intro-text">具备金融、数据分析与经济研究背景，拥有项目融资、资产管理和证券研究实践经历。目前于上海学习与工作。</p>
          <div className="contact-list">
            <a href="mailto:25210680198@m.fudan.edu.cn">25210680198@m.fudan.edu.cn</a>
            <span>（+86）136 2764 8082</span>
            <span>中共党员</span>
          </div>
          <div className="intro-actions">
            <a className="primary-button" href="/files/resume-zhang-wenrui.pdf" target="_blank">查看完整简历</a>
            <a className="plain-link" href="#works">浏览项目作品 ↓</a>
          </div>
        </div>
        <figure className="portrait">
          <img src="/portrait.webp" alt="张纹瑞个人照片" />
        </figure>
      </section>

      <section className="section" id="education">
        <div className="section-label"><span>01</span><p>教育背景</p></div>
        <div className="section-body education-list">
          <article>
            <div><p className="date">2025.09 — 2027.06</p><h2>复旦大学</h2><p className="school">经济学院 · 数字经济 · 硕士</p></div>
            <div className="education-detail"><strong>3.8 / 4.0</strong><p>金融科技、机器学习与金融建模、数据分析与经济决策、网络与平台经济学、供应链金融</p></div>
          </article>
          <article>
            <div><p className="date">2021.09 — 2025.06</p><h2>大连理工大学</h2><p className="school">经济管理学院 · 金融学 · 学士</p></div>
            <div className="education-detail"><strong>专业排名 1 / 53</strong><p>学业成绩 4.1 / 5.0；辽宁省优秀本科毕业生；连续两年国家奖学金</p></div>
          </article>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-label"><span>02</span><p>实习经历</p></div>
        <div className="section-body experience-list">
          {internships.map((item) => (
            <article key={item.company}>
              <p className="date">{item.time}</p>
              <div className="experience-title"><h2>{item.company}</h2><p>{item.role}</p></div>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-label"><span>03</span><p>项目经历</p></div>
        <div className="section-body project-list">
          {projects.map((project, index) => (
            <article key={project.title}>
              <div className="project-index">{String(index + 1).padStart(2, "0")}</div>
              <div>
                <div className="project-meta"><span>{project.label}</span><span>{project.time}</span></div>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
                <strong>{project.result}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section works-section" id="works">
        <div className="section-label"><span>04</span><p>作品下载</p></div>
        <div className="section-body">
          <div className="works-intro"><h2>完整项目报告</h2><p>以下作品均可直接点击下载，适合进一步查看研究框架、分析过程与完整结论。</p></div>
          <div className="download-list">
            {downloads.map((work, index) => (
              <a href={work.href} download key={work.title}>
                <span className="download-no">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{work.title}</h3><p>{work.type}</p></div>
                <span className="download-action">下载 ↓</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="honors">
        <div className="section-label"><span>05</span><p>荣誉证书</p></div>
        <div className="section-body honors-body">
          <div className="honor-group">
            <div className="group-heading"><h2>国家级及以上</h2><span>{nationalAwards.length} 项</span></div>
            <div className="honor-grid">
              {nationalAwards.map((award) => (
                <a href={award.image} target="_blank" className="honor-card" key={award.title}>
                  <img src={award.image} alt={`${award.title}证书`} loading="lazy" />
                  <div><p>{award.note}</p><h3>{award.title}</h3></div>
                </a>
              ))}
            </div>
          </div>
          <div className="honor-group">
            <div className="group-heading"><h2>省级</h2><span>{provincialAwards.length} 项</span></div>
            <div className="honor-grid">
              {provincialAwards.map((award) => (
                <a href={award.image} target="_blank" className="honor-card" key={award.title}>
                  <img src={award.image} alt={`${award.title}证书`} loading="lazy" />
                  <div><p>{award.note}</p><h3>{award.title}</h3></div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <div className="section-label"><span>06</span><p>技能</p></div>
        <div className="section-body skill-columns">
          <div><h3>数据分析</h3><p>Python · SQL · R · Stata</p></div>
          <div><h3>金融与研究工具</h3><p>Wind · iFinD · Choice · CSMAR · Excel · PowerPoint</p></div>
          <div><h3>资格与语言</h3><p>初级会计 · 基金从业 · 银行业专业人员初级资格 · CET-6 604</p></div>
        </div>
      </section>

      <footer>
        <div><strong>张纹瑞</strong><p>个人简历与项目作品集</p></div>
        <div className="footer-links"><a href="mailto:25210680198@m.fudan.edu.cn">发送邮件</a><a href="/files/resume-zhang-wenrui.pdf" target="_blank">简历 PDF</a><a href="#top">返回顶部 ↑</a></div>
      </footer>
    </main>
  );
}
