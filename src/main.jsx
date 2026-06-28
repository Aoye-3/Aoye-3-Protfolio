import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const email = "2178226837@qq.com";

const navItems = [
  { id: "hero", label: "首页" },
  { id: "experience", label: "经历" },
  { id: "projects", label: "项目" },
  { id: "honors", label: "荣誉" },
  { id: "capabilities", label: "能力" },
  { id: "contact", label: "联系" },
];

const stats = [
  { value: "7+", label: "年视觉与体验设计经验" },
  { value: "10+", label: "AI / UX 项目实践" },
  { value: "6", label: "国家级与省级奖项" },
  { value: "3", label: "核心 AI 工具原型" },
];

const projects = [
  {
    title: "抖音 AI 灵感助手",
    subtitle: "ByteDance AI Inspiration Assistant",
    image: "/media/ai-tool-thumb.png",
    description:
      "围绕创作者选题、脚本、文案等场景，设计自然语言对话与可视化编辑融合的 AI 辅助创作体验。",
    tags: ["AI Design", "UX Design", "Interaction"],
  },
  {
    title: "AIGC 提示词管理 Agent",
    subtitle: "Prompt System & Storyboard Canvas",
    image: "/media/ai-tool-thumb.png",
    description:
      "本地 HTML 功能原型与交互原型，探索视频生成提示词工程、低代码 Agent 设计与分镜资产管理。",
    tags: ["Agent", "Prompt Mgmt", "Storyboard"],
  },
  {
    title: "圣境花谷 3A 景区 IP 设计",
    subtitle: "Scenic IP Visual System",
    image: "/media/ip-thumb.png",
    description:
      "从亲子用户画像与花田视觉基底出发，产出 IP 形象、小程序原型、宣传视频与系列周边物料。",
    tags: ["IP Design", "Visual System", "Illustration"],
  },
];

const honors = [
  {
    year: "2023",
    title: "全国高校数字艺术设计大赛",
    result: "交互类全国一等奖",
    detail: "互动 · 创新 · 数字媒体设计",
    badge: "National First Prize",
  },
  {
    year: "2022",
    title: "米兰设计周中国高校设计学科师生优秀作品展",
    result: "全国决赛一等奖",
    detail: "视觉传达 · 文化创新",
    badge: "National First Prize",
  },
  {
    year: "2020",
    title: "中国大学生广告艺术节学院奖",
    result: "乐虎命题全国金奖 / 杰士邦命题全国银奖",
    detail: "平面广告 · 创意传播",
    badge: "Gold / Silver Award",
  },
  {
    year: "2026",
    title: "NHS X Goldsmith HealthTech",
    result: "HealthTech Hackathon 第二名",
    detail: "AI for Health · UX Research",
    badge: "Second Place",
  },
  {
    year: "2023",
    title: "湖北工业大学",
    result: "优秀毕业设计",
    detail: "设计实践 · 综合创新",
    badge: "Outstanding Graduation Design",
  },
];

const capabilityCards = [
  {
    id: "visual",
    label: "视觉设计",
    english: "Visual Design",
    description:
      "长期平面设计与视觉传达训练，覆盖 IP、包装、字体、品牌应用与作品集叙事表达。",
    artifacts: ["IP 视觉系统", "包装 / 物料", "品牌延展"],
  },
  {
    id: "ai",
    label: "AI 工具设计",
    english: "AI Tool Design",
    description:
      "关注生成式 AI 内容生成的可控性、协作流程与创作者工具体验，能把研究洞察转译成产品原型。",
    artifacts: ["灵感助手", "Agent 工作流", "AI 创作工具"],
  },
  {
    id: "research",
    label: "UX Research",
    english: "UX Research",
    description:
      "熟悉问卷、深访、焦点小组、用户画像、用户旅程图与竞品分析，用真实场景推导设计机会。",
    artifacts: ["用户画像", "旅程图", "竞品研究"],
  },
  {
    id: "prompt",
    label: "Prompt Engineering",
    english: "Prompt Engineering",
    description:
      "研究视频生成提示词系统、提示词管理与卡片式编排，让 AI 生成结果更可控、可复用、可评估。",
    artifacts: ["提示词系统", "分镜脚本", "Prompt Mgmt"],
  },
  {
    id: "ab",
    label: "A/B Test",
    english: "Experiment Design",
    description:
      "能组织实验方案、设计量表、定义验证指标，并输出原型功能评估报告，为体验优化提供依据。",
    artifacts: ["量表设计", "验证指标", "评估报告"],
  },
  {
    id: "vibe",
    label: "VibeCoding",
    english: "Prototype Build",
    description:
      "使用 AI coding 工具快速搭建可交互前端原型，从 IDEA 到 MVP 跑通，支持早期想法验证。",
    artifacts: ["HTML 原型", "MVP 验证", "前端界面"],
  },
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function App() {
  const [activeSection, setActiveSection] = useState("hero");

  const handleDockNavigate = (id) => {
    setActiveSection(id);
    scrollToSection(id);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.2, 0.5, 0.8] },
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <HonorsSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>
      <FixedDockNav activeSection={activeSection} onNavigate={handleDockNavigate} />
    </>
  );
}

function HeroSection() {
  return (
    <section className="hero section" id="hero">
      <div className="hero__media" aria-hidden="true">
        <img src="/media/hero-bg.png" alt="" />
        <div className="hero__scan" />
      </div>
      <header className="topbar">
        <button className="brand" type="button" onClick={() => scrollToSection("hero")}>
          杨雯捷
        </button>
        <nav className="topnav" aria-label="Primary navigation">
          {navItems.slice(1, 5).map((item) => (
            <button key={item.id} type="button" onClick={() => scrollToSection(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
        <a className="ghostButton" href={`mailto:${email}`}>
          Contact
        </a>
      </header>

      <div className="hero__content shell">
        <div>
          <h1>杨雯捷</h1>
          <p className="hero__role">Visual Designer / AI Tool Designer / UX Designer</p>
          <p className="hero__summary">
            用设计与 AI 连接灵感与体验，构建更智能的创作工具与更动人的产品叙事。
          </p>
        </div>
        <aside className="hero__keywords" aria-label="Focus areas">
          {["AI-Assisted Creative Tools", "UX Research & Design", "Prompt Agents", "Storyboard Canvas", "A/B Testing"].map(
            (keyword) => (
              <span key={keyword}>{keyword}</span>
            ),
          )}
        </aside>
      </div>

      <button className="scrollCue" type="button" onClick={() => scrollToSection("experience")}>
        <span />
        Scroll to explore
      </button>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className="section experience" id="experience">
      <div className="shell experience__grid">
        <div className="portraitPanel">
          <div className="portraitPanel__image" />
          <div className="portraitPanel__line" />
        </div>
        <div className="sectionIntro">
          <p className="sectionIndex">01 / Experience</p>
          <h2>Experience</h2>
          <p>
            7+ 年视觉与体验设计经验，专注于 AI 工具与创意产品的设计探索。从 0 到 1 主导产品设计，
            擅长将复杂能力转化为清晰、优雅、可落地的体验。
          </p>

          <div className="experience__columns">
            <div>
              <h3>Contact</h3>
              <a href={`mailto:${email}`}>{email}</a>
              <span>London / China</span>
              <span>Portfolio-ready for AI & UX teams</span>
            </div>
            <div>
              <h3>Focus</h3>
              <div className="chipGrid">
                {["AI 工具设计", "UX 设计", "视觉设计", "交互设计", "用户研究", "A/B 测试"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="timelineBrief">
            <article>
              <span>2026</span>
              <strong>字节跳动 智能创作研发部</strong>
              <p>AI 灵感助手与脚本助手编辑器，覆盖洞察、流程、原型与验证方案。</p>
            </article>
            <article>
              <span>2026</span>
              <strong>Goldsmiths IICL-lab</strong>
              <p>研究生成式 AI 辅助设计，聚焦提示词工程、Agent 与 A/B Test。</p>
            </article>
            <article>
              <span>2021 - 2024</span>
              <strong>镜迁工作室</strong>
              <p>自媒体运营与平面设计合作，长期服务婚庆视觉物料与包装设计。</p>
            </article>
          </div>
        </div>
      </div>

      <div className="shell statsGrid" aria-label="Project data">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section projects" id="projects">
      <div className="shell sectionHeader">
        <div>
          <p className="sectionIndex">02 / Selected Work</p>
          <h2>Selected Work</h2>
        </div>
        <p>用大图呈现从 AI 创作工具、Agent 原型到景区 IP 视觉系统的跨域设计实践。</p>
      </div>

      <div className="shell projectGrid">
        {projects.map((project, index) => (
          <article className={`projectCard projectCard--${index}`} key={project.title}>
            <img src={project.image} alt="" />
            <div className="projectCard__content">
              <p>{project.subtitle}</p>
              <h3>{project.title}</h3>
              <span>{project.description}</span>
              <div className="tags">
                {project.tags.map((tag) => (
                  <small key={tag}>{tag}</small>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function HonorsSection() {
  return (
    <section className="section honors" id="honors">
      <div className="honors__rail" aria-hidden="true">
        <span>Honors</span>
      </div>
      <div className="shell honors__grid">
        <div className="honors__left">
          <div className="honors__intro">
            <h2>荣誉展示</h2>
            <p className="englishTitle">Honors & Featured Work</p>
            <p>
              在设计探索与创作实践的路上，始终保持好奇与热爱，荣誉是阶段性的认可，也是继续前行的动力。
            </p>
          </div>

          <div className="honorTimeline">
            {honors.map((honor) => (
              <article className="honorItem" key={`${honor.year}-${honor.result}`}>
                <span className="honorItem__year">{honor.year}</span>
                <div className="honorItem__dot" />
                <div className="honorItem__content">
                  <p>{honor.title}</p>
                  <h3>{honor.result}</h3>
                  <span>{honor.detail}</span>
                </div>
                <div
                  className="honorItem__plate"
                  data-mark={
                    honor.result.includes("第二")
                      ? "2"
                      : honor.result.includes("优秀")
                        ? "●"
                        : "1"
                  }
                >
                  <strong>
                    {honor.result.includes("第二")
                      ? "2"
                      : honor.result.includes("优秀")
                        ? "●"
                        : "1"}
                  </strong>
                  <span>{honor.badge}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="featuredWork">
          <div className="featuredWork__heading">
            <span>热门作品</span>
            <strong>Featured Work</strong>
          </div>

          <article className="featuredCard featuredCard--hero">
            <img src={projects[2].image} alt="" />
            <div>
              <h3>{projects[2].title}</h3>
              <p>从 IP 形象到视觉系统，构建景区文化体验与传播。</p>
              <div className="tags">
                {projects[2].tags.map((tag) => (
                  <small key={tag}>{tag}</small>
                ))}
              </div>
            </div>
          </article>

          <article className="featuredCard featuredCard--side">
            <div>
              <span>圣境花谷</span>
              <p>IP Visual System</p>
            </div>
          </article>

          <article className="featuredCard featuredCard--ai">
            <img src={projects[0].image} alt="" />
            <div>
              <h3>{projects[0].title}</h3>
              <p>AI 辅助脚本与灵感生成，提升创作效率。</p>
              <div className="tags">
                {projects[0].tags.map((tag) => (
                  <small key={tag}>{tag}</small>
                ))}
              </div>
            </div>
          </article>

          <article className="featuredCard featuredCard--prompt">
            <img src={projects[1].image} alt="" />
            <div>
              <h3>{projects[1].title}</h3>
              <p>沉淀创作资产，提升团队协作效率。</p>
              <div className="tags">
                {projects[1].tags.map((tag) => (
                  <small key={tag}>{tag}</small>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section className="section capabilities" id="capabilities">
      <div className="shell sectionHeader">
        <div>
          <p className="sectionIndex">04 / Capabilities</p>
          <h2>Capabilities</h2>
        </div>
        <p>保持简单、横向浏览的能力卡片，快速呈现视觉设计、AI 工具、研究验证与原型落地能力。</p>
      </div>

      <div className="shell capabilityRail" aria-label="Capabilities">
        {capabilityCards.map((card, index) => (
          <article className="capabilityCard" key={card.id}>
            <span className="capabilityCard__number">0{index + 1}</span>
            <p>{card.english}</p>
            <h3>{card.label}</h3>
            <span>{card.description}</span>
            <div className="tags">
              {card.artifacts.map((artifact) => (
                <small key={artifact}>{artifact}</small>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="shell capabilityHint">
        <span>Horizontal scroll</span>
        <span>Design / AI / Research / Prototype</span>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="section contact" id="contact">
      <div className="contact__scene" aria-hidden="true" />
      <div className="shell contact__content">
        <p className="sectionIndex">05 / Contact</p>
        <h2>Contact</h2>
        <p>期待与优秀的团队一起，探索 AI 与设计的更多可能。</p>
        <a className="contactButton" href={`mailto:${email}`}>
          Let's connect
          <span>→</span>
        </a>
        <a className="contact__email" href={`mailto:${email}`}>
          {email}
        </a>
      </div>
    </section>
  );
}

function FixedDockNav({ activeSection, onNavigate }) {
  return (
    <nav className="dock" aria-label="Section navigation">
      <button className="dock__brand" type="button" onClick={() => onNavigate("hero")}>
        Y.
      </button>
      <div className="dock__items">
        {navItems.slice(0, -1).map((item) => (
          <button
            className={activeSection === item.id ? "is-active" : ""}
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <button className="dock__cta" type="button" onClick={() => onNavigate("contact")}>
        联系
      </button>
    </nav>
  );
}

createRoot(document.getElementById("root")).render(<App />);
