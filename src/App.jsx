import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Check, Github, Linkedin, Menu, MoveUpRight, Send, Sparkles, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ChatWidget from "./components/ChatWidget.jsx";

gsap.registerPlugin(ScrollTrigger);

const Scene = lazy(() => import("./components/Scene.jsx"));
const AboutScene = lazy(() => import("./components/Scene.jsx").then(({ AboutScene: Component }) => ({ default: Component })));

const skills = [
  { no: "01", name: "Frontend", tools: ["React.js", "JavaScript", "TypeScript", "Responsive UI"] },
  { no: "02", name: "Backend", tools: ["Node.js", "Express.js", "REST APIs", "Validation"] },
  { no: "03", name: "Data", tools: ["MongoDB", "Mongoose", "Data modeling", "Persistence"] },
  { no: "04", name: "AI integration", tools: ["LLM APIs", "Server-side calls", "Prompt design", "Human-first UX"] },
];

const projects = [
  {
    number: "01",
    type: "AI / KNOWLEDGE ASSISTANT",
    title: "A quieter kind\nof intelligence.",
    description: "Concept: a knowledge workspace exploring document search, grounded AI answers, and a calm interface.",
    tags: ["React", "Node.js", "LLM API"],
    visual: "project-visual-ai",
    symbol: "⌘",
    url: "#contact",
  },
  {
    number: "02",
    type: "COMMERCE / PRODUCT FLOW",
    title: "Objects with\nan afterlife.",
    description: "Concept: a considered shop flow with clear product details and a MongoDB-backed catalog model.",
    tags: ["TypeScript", "Express", "MongoDB"],
    visual: "project-visual-shop",
    symbol: "O.",
    url: "#contact",
  },
  {
    number: "03",
    type: "DATA / DASHBOARD",
    title: "Complexity,\nmade visible.",
    description: "Concept: an API-powered dashboard that turns operational data into readable trends and next steps.",
    tags: ["React", "REST API", "Motion"],
    visual: "project-visual-data",
    symbol: "↗",
    url: "#contact",
  },
];

const experience = [
  { period: "FOCUS", role: "Full-stack product building", context: "React · Node.js · Express · MongoDB", detail: "Connecting responsive React interfaces to clear REST APIs and persistent MongoDB data." },
  { period: "EXPLORING", role: "Useful AI integrations", context: "LLM APIs · Secure server-side requests", detail: "Designing AI features around a real user need, with provider credentials kept on the server." },
];

function Eyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}><span className="eyebrow-mark" />{children}</div>;
}

function AnimatedWord({ word, startIndex = 0 }) {
  return (
    <span className="hero-title-word" aria-hidden="true">
      {Array.from(word, (letter, index) => (
        <span className="hero-title-letter" style={{ "--letter-index": startIndex + index }} key={`${letter}-${index}`}>{letter}</span>
      ))}
    </span>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["About", "#about"], ["Work", "#work"], ["Capabilities", "#capabilities"], ["Process", "#workflow"], ["Contact", "#contact"]];
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Dinesh Prusty, back to top"><span className="wordmark-symbol">/</span><span>DINESH PRUSTY<span className="wordmark-dot">.</span></span></a>
      <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>
      <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>{menuOpen ? <X /> : <Menu />}</button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <Eyebrow>FULL-STACK DEVELOPER <span className="accent-text">×</span> AI ENTHUSIAST</Eyebrow>
          <div className="hero-nameplate"><span>HELLO, I’M</span><span>DP / 001</span></div>
          <h1 aria-label="Dinesh Prusty"><AnimatedWord word="Dinesh" /><br /><span className="hero-line-two"><AnimatedWord word="Prusty" startIndex={7} /><i>.</i></span></h1>
          <p className="hero-intro">I turn product needs into thoughtful React experiences, dependable Node APIs, and data models built to support them.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#work">Explore selected work <ArrowDownRight size={16} /></a>
            <a className="text-link" href="#about">A little about me <ArrowRight size={14} /></a>
          </div>
          <div className="hero-marquee" role="img" aria-label="Build with intention. Design for clarity. Make it move.">
            <div className="hero-marquee-track" aria-hidden="true">
              {[0, 1].map((group) => (
                <span className="hero-marquee-group" key={group}>
                  {["BUILD WITH INTENTION", "DESIGN FOR CLARITY", "MAKE IT MOVE", "USE AI THOUGHTFULLY"].map((phrase) => (
                    <span className="hero-marquee-item" key={phrase}>{phrase}<i>✳</i></span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
        <Suspense fallback={<div className="hero-visual scene-loading" aria-hidden="true"><div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" /></div>}>
          <Scene />
        </Suspense>
        <div className="hero-side-note">A PRACTICE IN<br />MAKING SENSE.</div>
        <div className="hero-footnote"><span>DESIGNING IN CODE · DINESH PRUSTY</span><span>OPEN TO A GOOD CONVERSATION <i className="status-dot" /></span></div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    </section>
  );
}

function About() {
  return (
    <section className="about section-wrap" id="about">
      <div className="section-topline"><Eyebrow>01 / THE PERSON BEHIND THE PIXELS</Eyebrow><span className="section-index">ABOUT</span></div>
      <div className="about-grid">
        <div className="about-title-column">
          <h2 className="section-title">Code is the craft.<br /><span>Clarity is the point.</span></h2>
          <Suspense fallback={<div className="about-visual scene-loading" aria-hidden="true" />}>
            <AboutScene />
          </Suspense>
        </div>
        <div className="about-copy">
          <p className="about-lead">I’m Dinesh Prusty, a MERN stack developer and AI enthusiast who enjoys taking a product idea from first sketch to working interface and API.</p>
          <p>My focus is on clear user journeys, maintainable React components, dependable Node and Express APIs, and data models that fit the product. I explore AI where it can make a real task easier—not just add another feature.</p>
          <a className="text-link" href="#contact">Have a good problem? <ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="about-quote"><Asterisk size={19} /><p>“Good technology should feel less like technology — and more like things falling into place.”</p><span>WORKING PRINCIPLE / 001</span></div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="capabilities section-wrap" id="capabilities">
      <div className="section-topline"><Eyebrow>02 / WHAT I BRING TO THE TABLE</Eyebrow><span className="section-index">CAPABILITIES</span></div>
      <div className="capabilities-heading"><h2 className="section-title">One stack.<br /><span>Many possibilities.</span></h2><p>Comfortable moving across the whole product surface — and connecting the pieces into something coherent.</p></div>
      <div className="skills-list">
        {skills.map((skill) => (
          <article className="skill-row" key={skill.no}>
            <span className="skill-no">{skill.no}</span><h3>{skill.name}</h3>
            <div className="skill-tags">{skill.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
            <ArrowUpRight size={17} className="skill-arrow" />
          </article>
        ))}
      </div>
      <div className="stack-note"><span className="status-dot" />FULL-STACK THINKING, FRONT TO BACK <span>REACT · NODE · EXPRESS · MONGO</span></div>
    </section>
  );
}

function ProjectCard({ project }) {
  const cardRef = useRef(null);
  function onMove(event) {
    const visual = cardRef.current.querySelector(".project-visual");
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.setProperty("--rotate-x", `${-y * 8}deg`);
    visual.style.setProperty("--rotate-y", `${x * 9}deg`);
  }
  function onLeave() {
    const visual = cardRef.current.querySelector(".project-visual");
    visual.style.setProperty("--rotate-x", "0deg");
    visual.style.setProperty("--rotate-y", "0deg");
  }
  return (
    <article className="project-card" ref={cardRef} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className={`project-visual ${project.visual}`}>
        <div className="visual-grain" />
        <div className="project-art">
          {project.visual === "project-visual-ai" && <><div className="ai-orbit orbit-1" /><div className="ai-orbit orbit-2" /><div className="ai-core">✳</div><span className="art-label">KNOWLEDGE / IN MOTION</span></>}
          {project.visual === "project-visual-shop" && <><div className="shop-object"><span>{project.symbol}</span></div><div className="shop-shadow" /><span className="art-label">LESS, BUT BETTER</span></>}
          {project.visual === "project-visual-data" && <><div className="data-grid">{[24, 42, 34, 62, 49, 77, 59, 92, 69, 84, 70, 100].map((n, i) => <i key={i} style={{ "--bar-height": `${n}%` }} />)}</div><span className="data-number">+28.4<small>%</small></span><span className="art-label">SIGNAL OVER NOISE</span></>}
        </div>
        <span className="project-counter">{project.number} / 03</span>
        <a className="project-external" href={project.url} aria-label={`Discuss ${project.title.replace("\n", " ")} with Dinesh`}><ArrowUpRight size={17} /></a>
      </div>
      <div className="project-meta"><span>{project.type}</span><span>CONCEPT / PROTOTYPE</span></div>
      <div className="project-title-row"><h3>{project.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3><span className="project-arrow"><MoveUpRight size={17} /></span></div>
      <p className="project-description">{project.description}</p>
      <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
    </article>
  );
}

function Work() {
  return (
    <section className="work section-wrap" id="work">
      <div className="section-topline"><Eyebrow light>03 / A FEW THINGS, IMAGINED</Eyebrow><span className="section-index">SELECTED WORK</span></div>
      <div className="work-heading"><h2 className="section-title">Ideas worth<br /><span>making real.</span></h2><p>Three clearly labeled concept directions—showing the kinds of product problems I like to solve, not claiming shipped client work.</p></div>
      <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
      <div className="work-foot"><span>CONCEPTS TODAY. BETTER PRODUCTS TOMORROW.</span><a href="#contact">Discuss an idea <ArrowUpRight size={15} /></a></div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience section-wrap">
      <div className="section-topline"><Eyebrow>04 / WHERE I’M PUTTING MY ENERGY</Eyebrow><span className="section-index">CURRENT FOCUS</span></div>
      <div className="experience-grid">
        <div><h2 className="section-title">Build with care.<br /><span>Keep learning.</span></h2><p className="experience-intro">I’m focused on building end-to-end MERN products and learning where thoughtful AI integration can improve the experience.</p></div>
        <div className="timeline">
          {experience.map((item) => <article className="timeline-item" key={item.period}><span className="timeline-period">{item.period}<i /></span><div><h3>{item.role}</h3><p className="timeline-context">{item.context}</p><p className="timeline-detail">{item.detail}</p></div></article>)}
          <div className="timeline-note"><Sparkles size={16} /><span>OPEN TO THOUGHTFUL COLLABORATION.</span></div>
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  const steps = [
    { number: "01", title: "Understand", copy: "Clarify the audience, the problem, and what a useful outcome looks like before choosing a solution." },
    { number: "02", title: "Shape", copy: "Map the key user journey, data, and API boundaries; keep the first version focused and feasible." },
    { number: "03", title: "Build", copy: "Create responsive React UI, implement Node and Express endpoints, and connect the right MongoDB model." },
    { number: "04", title: "Refine", copy: "Test the important paths, improve accessibility and performance, then iterate from real feedback." },
  ];
  return (
    <section className="principles section-wrap" id="workflow">
      <div className="section-topline"><Eyebrow>05 / FROM FIRST QUESTION TO FINISHED DETAIL</Eyebrow><span className="section-index">HOW I WORK</span></div>
      <h2 className="section-title">A clear process.<br /><span>Thoughtful outcomes.</span></h2>
      <div className="principles-grid">{steps.map((step) => <article key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState({ busy: false, error: "", success: false });
  async function submit(event) {
    event.preventDefault();
    setState({ busy: true, error: "", success: false });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your message couldn’t be sent.");
      setState({ busy: false, error: "", success: true });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setState({ busy: false, error: error.message, success: false });
    }
  }

  return (
    <section className="contact section-wrap" id="contact">
      <div className="section-topline"><Eyebrow light>06 / THE START OF SOMETHING</Eyebrow><span className="section-index">CONTACT</span></div>
      <div className="contact-grid">
        <div className="contact-copy"><h2>Let’s make<br />something <i>matter.</i></h2><p>Have a thoughtful product in mind, an interesting challenge, or simply want to say hello? My inbox is open.</p><a className="contact-email" href="mailto:prustydinesh33@gmail.com">prustydinesh33@gmail.com <ArrowUpRight size={17} /></a><div className="social-links"><a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a></div></div>
        <form className="contact-form" onSubmit={submit}>
          <label>Your name<input name="name" autoComplete="name" placeholder="How should I address you?" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required maxLength={100} /></label>
          <label>Your email<input name="email" type="email" autoComplete="email" placeholder="you@somewhere.com" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required maxLength={254} /></label>
          <label>A little about it<textarea name="message" rows="3" placeholder="The good, the ambitious, the unfinished…" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} required minLength={10} maxLength={5000} /></label>
          <button className="button button-light submit-button" disabled={state.busy}>{state.success ? <>Message received <Check size={16} /></> : <>Send a message <Send size={15} /></>}</button>
          {state.error && <p className="form-feedback error" role="alert">{state.error}</p>}
          {state.success && <p className="form-feedback" role="status">Thanks for reaching out. I’ll be in touch.</p>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark-symbol">/</span><span>DINESH PRUSTY<span className="wordmark-dot">.</span></span></a><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><a href="mailto:prustydinesh33@gmail.com">GET IN TOUCH</a><span>© {new Date().getFullYear()} · DINESH PRUSTY</span></footer>;
}

function App() {
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".hero-nameplate, .hero h1, .hero-intro, .hero-actions").forEach((item, index) => {
        gsap.fromTo(item, { y: 22, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.12 + index * 0.1,
          ease: "power3.out",
        });
      });
      gsap.utils.toArray(".hero-visual canvas").forEach((visual) => {
        gsap.to(visual, {
          yPercent: 9,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.7 },
        });
      });
      gsap.utils.toArray(".section-topline").forEach((topline) => {
        gsap.fromTo(topline, { y: 18, opacity: 0, filter: "blur(5px)" }, {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: topline, start: "top 92%", once: true },
        });
      });
      gsap.utils.toArray(".section-title").forEach((title) => {
        gsap.fromTo(title, { y: 24, opacity: 0.3, rotateX: -8, transformPerspective: 900, transformOrigin: "50% 100%" }, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: title, start: "top 88%", once: true },
        });
      });
      gsap.utils.toArray(".stack-note, .project-meta, .project-title-row, .project-description, .project-tags, .contact-email, .social-links a, .hero-side-note, .hero-footnote, .visual-coordinate, .visual-index").forEach((item, index) => {
        gsap.fromTo(item, { y: 20, opacity: 0, rotateX: -8, transformPerspective: 850, transformOrigin: "50% 100%" }, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.7,
          delay: (index % 4) * 0.05,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 94%", once: true },
        });
      });
      gsap.utils.toArray(".skill-row, .timeline-item, .principles-grid article, .project-card").forEach((item, index) => {
        gsap.fromTo(item, { y: 30, opacity: 0, rotateX: -7, scale: 0.98, transformPerspective: 1000 }, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          duration: 0.8,
          delay: (index % 4) * 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 92%", once: true },
        });
      });
      gsap.utils.toArray(".about-copy, .about-quote, .capabilities-heading > p, .work-heading > p, .work-foot, .experience-intro, .timeline-note, .contact-copy, .contact-form, .site-footer").forEach((item) => {
        gsap.fromTo(item, { y: 24, opacity: 0, rotateX: -3, transformPerspective: 900 }, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 91%", once: true },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <motion.main initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.6 }}>
      <Header />
      <Hero />
      <About />
      <Capabilities />
      <Work />
      <Experience />
      <Workflow />
      <Contact />
      <Footer />
      <ChatWidget />
    </motion.main>
  );
}

export default App;
