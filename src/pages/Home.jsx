import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import TextPlugin from "gsap/TextPlugin";

gsap.registerPlugin(TextPlugin);

/* ---------------- Animation variants (kept) ---------------- */

const heroContainer = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.15,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const sectionVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* ---------------------- Enhanced Home Page ---------------------- */

export default function Home() {
  const brandRef = useRef(null);
  const taglineRef = useRef(null);
  const shineRef = useRef(null);
  const orbPulseRef = useRef(null);
  const [surpriseCount, setSurpriseCount] = useState(0);

  // constellation state
  const [activeNode, setActiveNode] = useState(null);
  const [terminalText, setTerminalText] = useState("Booting insights...");
  const terminalRef = useRef(null);

  useEffect(() => {
    // original brand animation (kept, polished)
    if (brandRef.current) {
      gsap.fromTo(
        brandRef.current,
        { opacity: 0, letterSpacing: "0.45em", skewX: 14 },
        {
          opacity: 1,
          duration: 1,
          letterSpacing: "0.16em",
          skewX: 0,
          ease: "power3.out",
        }
      );
      gsap.to(brandRef.current, {
        letterSpacing: "0.22em",
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }

    // tagline typing (kept)
    if (taglineRef.current) {
      gsap.fromTo(
        taglineRef.current,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.6,
          ease: "power2.out",
        }
      );
      gsap.to(taglineRef.current, {
        duration: 3,
        delay: 0.7,
        text: "Practical Data, Cloud & AI Solutions.",
        ease: "power2.out",
      });
    }

    // shine effect (kept)
    if (shineRef.current) {
      gsap.fromTo(
        shineRef.current,
        { x: "-120%" },
        {
          x: "120%",
          duration: 2.7,
          delay: 0.9,
          repeat: -1,
          ease: "power2.inOut",
        }
      );
    }

    // terminal auto-typing (new)
    const sample = [
      "Loading dataset — 14.2M rows",
      "Training model — convergence: 98.7%",
      "Predicting — potential uplift: +12.8%",
      "Recommendation ready: Prioritise feature X",
    ];
    let idx = 0;
    const loop = () => {
      const target = sample[idx % sample.length];
      gsap.to(terminalRef.current, { duration: 1.2, text: target, ease: "power1.out" });
      setTerminalText(target);
      idx++;
      setTimeout(loop, 4200);
    };
    setTimeout(loop, 1400);
  }, []);

  // pulse orb on surprise
  useEffect(() => {
    if (!orbPulseRef.current) return;
    const el = orbPulseRef.current;
    gsap.fromTo(
      el,
      { scale: 1, boxShadow: "0 0 0 rgba(99,102,241,0.0)" },
      { scale: 1.12, boxShadow: "0 24px 80px rgba(99,102,241,0.18)", yoyo: true, repeat: 1, duration: 0.42 }
    );
  }, [surpriseCount]);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-indigo-50 via-white to-indigo-50 text-indigo-900">
      <BackgroundOrbits />
      <AzTech3DRotatingBackground />
      <ScrollProgressBar />

      {/* HERO */}
      <section className="relative">
        <div className="relative left-1/2 w-screen -translate-x-1/2 bg-gradient-to-br from-indigo-500 via-indigo-400 to-indigo-600 text-white shadow-xl">
          <div className="pointer-events-none absolute -left-40 -top-40 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-40 h-64 w-64 rounded-full bg-indigo-200/20 blur-3xl" />

          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 lg:px-8 md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-10 md:items-center"
          >
            {/* Left Hero Copy */}
            <motion.div variants={heroItem} className="flex h-full flex-col justify-center">
              <p className="inline-flex items-center gap-2 rounded-full bg-indigo-200/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-indigo-100">
                <span className="h-1.5 w-8 rounded-full bg-white/70" />
                Data • Cloud • AI outcomes
              </p>

              <div className="relative mt-5 inline-block">
                <span
                  ref={shineRef}
                  className="pointer-events-none absolute inset-y-1 -left-10 w-16 bg-gradient-to-r from-transparent via-white/70 to-transparent mix-blend-screen blur-sm"
                />
                <h1
                  ref={brandRef}
                  className="bg-gradient-to-r from-white via-indigo-100 to-white bg-clip-text font-black uppercase tracking-[0.26em] text-transparent drop-shadow-sm sm:text-4xl md:text-5xl lg:text-6xl"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  AZTechData
                </h1>
                <p ref={taglineRef} className="mt-3 max-w-xl font-sans text-[11px] uppercase tracking-[0.22em] text-indigo-100/90 sm:text-xs" />
              </div>

              <p className="mt-5 max-w-prose text-sm font-light text-indigo-50 md:text-base">
                We design reliable data platforms, perform low-risk migrations,
                and deliver predictive analytics that turn raw data into clear,
                measurable outcomes — with security and operational rigor built in.
              </p>

              <div className="mt-8 flex flex-wrap gap-4 items-center">
                <Link to="/services" className="group inline-flex">
                  <button
                    type="button"
                    className="relative inline-flex items-stretch overflow-hidden rounded-full border border-white/80 bg-gradient-to-r from-indigo-500 via-indigo-400 to-indigo-500 px-1 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-lg shadow-indigo-900/40 transition-transform duration-200 group-hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span className="absolute inset-0 bg-[radial-gradient(circle_at_0_0,rgba(255,255,255,0.65),transparent_50%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="relative flex items-center gap-2 rounded-full bg-indigo-600/70 px-4 py-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/70 text-[9px] font-bold">◇</span>
                      <span>Our Services</span>
                      <span className="ml-2 text-sm">→</span>
                    </span>
                  </button>
                </Link>

                <Link to="/industries" className="group inline-flex">
                  <button
                    type="button"
                    className="relative inline-flex items-center overflow-hidden rounded-full border border-indigo-100 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-50 shadow-md shadow-indigo-900/40 backdrop-blur-md transition-transform duration-200 group-hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.35),transparent_45%,rgba(199,210,254,0.3))] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="relative flex items-center gap-3">
                      <span className="h-4 w-4 rounded-full border border-indigo-100/70" />
                      <span>See Industries</span>
                      <span className="text-sm">›</span>
                    </span>
                  </button>
                </Link>

                {/* Surprise launcher */}
                <button
                  onClick={() => setSurpriseCount((c) => c + 1)}
                  className="ml-2 inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20 transition"
                  aria-label="Surprise me"
                >
                  ✨ Surprise
                </button>
              </div>

              <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.18em] text-indigo-100/90">
                BUILT ON SECURE, MAINTAINABLE PLATFORMS ACROSS CLOUDS AND ON-PREM.
              </p>
            </motion.div>

            {/* RIGHT SIDE — Interactive Orb + Constellation */}
            <motion.div variants={heroItem} className="relative flex h-full items-center justify-center pt-4 md:pt-0">
              <div className="relative w-full max-w-md">
                <div
                  ref={orbPulseRef}
                  className="relative rounded-3xl border border-indigo-100 bg-white/95 p-6 text-indigo-900 shadow-xl shadow-indigo-700/20 backdrop-blur"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-700">
                      VS
                    </div>
                    <div className="font-sans">
                      <p className="text-sm font-semibold tracking-wide text-indigo-900">Who we serve</p>
                      <p className="mt-1 text-xs leading-relaxed text-indigo-700">Data-mature enterprises and fast-moving SMEs that need trustworthy pipelines, stable cloud, and auditable models.</p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <SimpleCard title="Data Migration" desc="Controlled cut-overs with playbooks for every scenario." variant="data" />
                    <SimpleCard title="Cloud & Infra" desc="Cost-aware, resilient environments tuned for analytics." variant="cloud" />
                    <SimpleCard title="Analytics & AI" desc="Decision-first models, dashboards and monitoring." variant="analytics" />
                  </div>

                  {/* mini constellation canvas */}
                  <div className="mt-6">
                    <ConstellationMini activeNode={activeNode} onActivate={(i) => setActiveNode(i)} surprisePulse={surpriseCount} />
                  </div>

                  {/* clicking a node pops a tiny micro-panel */}
                  {activeNode !== null && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-lg border border-indigo-100 bg-white p-3 text-sm shadow">
                      <div className="font-semibold text-indigo-900">{microPanels[activeNode].title}</div>
                      <div className="text-xs text-indigo-700 mt-1">{microPanels[activeNode].blurb}</div>
                      <div className="mt-2 flex gap-2">
                        <button onClick={() => setActiveNode(null)} className="text-xs px-2 py-1 rounded-md border border-slate-100">Close</button>
                        <Link to="/contact" className="ml-auto text-xs px-2 py-1 rounded-md bg-indigo-600 text-white">Talk</Link>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* terminal playground below the card */}
                <div className="mt-4 rounded-lg bg-slate-900/95 text-slate-50 p-3 font-mono text-xs">
                  <div ref={terminalRef} aria-live="polite">{terminalText}</div>
                </div>

                {/* tiny caption */}
                <div className="mt-2 text-xs text-indigo-100">Click constellation nodes for short insights — keyboard accessible.</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* METRICS STRIP */}
        <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="mx-auto -mt-7 max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-indigo-100 bg-white/90 px-4 py-4 shadow-md shadow-indigo-300/40 backdrop-blur-sm sm:px-6 sm:py-5">
            <div className="grid gap-4 text-sm sm:grid-cols-3">
              <Metric symbol="▲" label="Platform uptime" value="99.9%+" detail="Measured across production data stacks." />
              <Metric symbol="◆" label="Critical support SLA" value="24×7" detail="Ops-grade runbooks and on-call coverage." />
              <Metric symbol="⏱" label="Time-to-insight" value="30–60% faster" detail="Average reduction after engagement." />
            </div>
          </div>
        </motion.section>
      </section>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-6xl space-y-16 px-4 pt-16 sm:px-6 lg:px-8">
        {/* CORE CAPABILITIES */}
        <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-sans text-xl font-semibold uppercase tracking-[0.18em] text-indigo-900">Core Capabilities</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-indigo-700">We design, migrate, secure and operationalise data solutions end-to-end — from raw ingestion to decision-ready analytics.</p>
            </div>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-3">
            <CapabilityCard accent="from-indigo-300/80 via-indigo-500/80 to-indigo-300/80" title="Data Migration" desc="ETL pipelines, schema evolution, quality checks and legacy extraction with deep observability." hoverType="tilt" symbol="▢" />
            <CapabilityCard accent="from-indigo-400/80 via-indigo-600/80 to-indigo-400/80" title="Data Architecture" desc="Warehouses, lakes and real-time streams designed for scale, lineage and governance." hoverType="lift" symbol="▴" />
            <CapabilityCard accent="from-indigo-200/90 via-indigo-500/80 to-indigo-200/90" title="AI & Analytics" desc="Forecasting, experimentation platforms and MLOps that keep models honest in production." hoverType="glow" symbol="◼" />
          </div>
        </motion.section>

        {/* INDUSTRIES */}
        <motion.section variants={sectionVariant} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-sans text-xl font-semibold uppercase tracking-[0.18em] text-indigo-900">Industries We Serve</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-indigo-700">Focused domain experience across key enterprise sectors — from routed fleets to streaming audiences.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <LinkCard to="/industries/retail" title="Retail" tag="Demand & Pricing" desc="Omnichannel demand, pricing and inventory intelligence." hoverVariant="border-glow" />
            <LinkCard to="/industries/shipping" title="Shipping" tag="Network & Routing" desc="Route optimisation and predictive maintenance." hoverVariant="translate" />
            <LinkCard to="/industries/media" title="Media & Entertainment" tag="Audience Signals" desc="Content, funnels, performance and growth analytics." hoverVariant="tilt" />
            <LinkCard to="/industries/logistics" title="Logistics" tag="Real-time Telemetry" desc="Visibility and ETA forecasting for supply chains." hoverVariant="shadow-deep" />
          </div>
        </motion.section>
      </div>
    </main>
  );
}

/* -------------------- Micro panels for constellation nodes -------------------- */
const microPanels = [
  { title: "Retail ROI", blurb: "A/B testing + personalized offers lifted conversion by 11%." },
  { title: "Shipping ETA", blurb: "Predictive ETAs reduced delays by 22% across routes." },
  { title: "Media Personalization", blurb: "Recommendations increased watch time by 29%." },
];

/* -------------------- ConstellationMini: small interactive canvas -------------------- */
function ConstellationMini({ activeNode, onActivate, surprisePulse }) {
  const ref = useRef(null);
  const raf = useRef(null);
  const nodesRef = useRef([]);
  const ticks = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const DPR = window.devicePixelRatio || 1;
    function resize() {
      canvas.width = canvas.offsetWidth * DPR;
      canvas.height = canvas.offsetHeight * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    // initialize nodes
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    nodesRef.current = [
      { x: W * 0.3, y: H * 0.35, r: 8, color: [99, 102, 241], i: 0 },
      { x: W * 0.5, y: H * 0.6, r: 8, color: [16, 185, 129], i: 1 },
      { x: W * 0.78, y: H * 0.35, r: 8, color: [244, 63, 94], i: 2 },
    ];

    let last = performance.now();
    function frame(now) {
      const dt = Math.min(40, now - last) / 1000;
      last = now;
      ticks.current++;
      ctx.clearRect(0, 0, canvas.width / DPR, canvas.height / DPR);

      // subtle background
      ctx.fillStyle = "rgba(255,255,255,0.02)";
      ctx.fillRect(0, 0, canvas.width / DPR, canvas.height / DPR);

      // draw links
      ctx.lineWidth = 1;
      for (let i = 0; i < nodesRef.current.length - 1; i++) {
        const a = nodesRef.current[i];
        const b = nodesRef.current[i + 1];
        const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        g.addColorStop(0, `rgba(${a.color.join(",")},0.22)`);
        g.addColorStop(1, `rgba(${b.color.join(",")},0.12)`);
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 + Math.sin(ticks.current / 30) * 6, b.x, b.y);
        ctx.stroke();
      }

      // animate nodes (gentle bob)
      nodesRef.current.forEach((n, idx) => {
        const bob = Math.sin(now / 600 + idx) * 2;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${n.color.join(",")},1)`;
        ctx.arc(n.x, n.y + bob, n.r + (activeNode === n.i ? 4 : 0), 0, Math.PI * 2);
        ctx.fill();

        // glow
        const g2 = ctx.createRadialGradient(n.x, n.y + bob, 0, n.x, n.y + bob, (n.r + 12));
        g2.addColorStop(0, `rgba(${n.color.join(",")},0.12)`);
        g2.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.arc(n.x, n.y + bob, n.r + 12, 0, Math.PI * 2);
        ctx.fill();
      });

      raf.current = requestAnimationFrame(frame);
    }
    raf.current = requestAnimationFrame(frame);

    function onClick(e) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      let picked = null;
      for (const n of nodesRef.current) {
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < 18) { picked = n.i; break; }
      }
      if (picked != null && typeof onActivate === "function") onActivate(picked);
    }

    canvas.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf.current);
      canvas.removeEventListener("click", onClick);
      window.removeEventListener("resize", resize);
    };
  }, [activeNode, onActivate, surprisePulse]);

  return (
    <div className="w-full h-28">
      <canvas ref={ref} className="w-full h-full rounded-md" />
    </div>
  );
}

/* -------------------- Small Reusable Components (copied & kept) -------------------- */

function ScrollProgressBar() {
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    const updateProgress = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const total = scrollHeight - clientHeight;
      const value = total > 0 ? (scrollTop / total) * 100 : 0;
      setProgress(value);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress);
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent">
      <div className="h-full bg-indigo-500 transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
    </div>
  );
}

function SimpleCard({ title, desc, variant }) {
  const base = "group rounded-2xl border border-indigo-100 bg-indigo-50/60 p-3 text-[11px] leading-relaxed text-indigo-800 shadow-sm transition-transform transition-shadow duration-200";
  const variantClasses = {
    data: "hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-300/60 active:translate-y-0 active:shadow-sm",
    cloud: "hover:-translate-y-0.5 hover:-rotate-1 hover:shadow-md hover:shadow-indigo-300/70 active:translate-y-0 active:rotate-0",
    analytics: "hover:translate-y-0.5 hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-400/70 active:translate-y-0 active:scale-100",
  };
  const current = variant || "data";
  return (
    <motion.div whileTap={{ scale: 0.96 }} className={`${base} ${variantClasses[current]}`}>
      <div className="mb-2 flex items-center gap-2">
        <div className={`h-6 w-6 rounded-xl bg-gradient-to-tr from-indigo-300 via-white to-indigo-500 opacity-90`} />
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-700">{title}</div>
      </div>
      <div className="mt-1 text-[11px] text-indigo-700">{desc}</div>
    </motion.div>
  );
}

function CapabilityCard({ title, desc, accent, hoverType, symbol }) {
  const base = "group relative overflow-hidden rounded-2xl border border-indigo-100 bg-white/95 p-5 text-sm shadow-sm";
  const hoverVariants = { tilt: { y: -6, rotateX: 5, rotateY: -4 }, lift: { y: -8, scale: 1.02 }, glow: { y: -4, scale: 1.01 } };
  return (
    <motion.div whileHover={hoverVariants[hoverType]} whileTap={{ scale: 0.97, y: 0 }} transition={{ type: "spring", stiffness: 140, damping: 16 }} className={base} style={{ perspective: 1200 }}>
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent} opacity-90`} />
      <div className="relative flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-xs font-bold text-indigo-700">{symbol}</span>
        <h3 className="font-semibold tracking-wide text-indigo-900">{title}</h3>
      </div>
      <p className="relative mt-3 text-xs leading-relaxed text-indigo-700">{desc}</p>
    </motion.div>
  );
}

function LinkCard({ to, title, desc, tag, hoverVariant }) {
  const variants = {
    "border-glow": "hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-300/70",
    translate: "hover:-translate-y-1 hover:shadow-md hover:shadow-indigo-300",
    tilt: "hover:-translate-y-0.5 hover:-rotate-1 hover:shadow-md",
    "shadow-deep": "hover:-translate-y-1.5 hover:shadow-xl",
  };
  const base = "flex h-full flex-col rounded-2xl border border-indigo-100 bg-white/95 p-4 text-left text-xs shadow-sm transition duration-200";
  return (
    <motion.div className="h-full" whileHover={{ y: -4, scale: 1.01 }} whileTap={{ scale: 0.96, y: 0 }} transition={{ type: "spring", stiffness: 180, damping: 18 }}>
      <Link to={to} aria-label={title} className={`${base} ${variants[hoverVariant]}`}>
        {tag && <span className="inline-flex w-fit items-center gap-1 rounded-full bg-indigo-600 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white"><span className="h-1 w-3 rounded-full bg-white/80" />{tag}</span>}
        <span className="mt-2 text-sm font-semibold tracking-wide text-indigo-900">{title}</span>
        <span className="mt-2 flex-1 text-[11px] leading-relaxed text-indigo-700">{desc}</span>
      </Link>
    </motion.div>
  );
}

function Metric({ label, value, detail, symbol }) {
  return (
    <motion.div whileHover={{ y: -4, scale: 1.01 }} whileTap={{ scale: 0.97, y: 0 }} className="flex items-start gap-3 text-xs transition-transform">
      <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 text-[10px] font-semibold text-indigo-700">{symbol}</div>
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-600">{label}</div>
        <div className="mt-1 text-base font-semibold text-indigo-900">{value}</div>
        <div className="mt-1 text-[11px] text-indigo-700">{detail}</div>
      </div>
    </motion.div>
  );
}

/* -------------------- Background Effects (kept) -------------------- */

function BackgroundOrbits() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0_0,#e0e7ff_0,transparent_55%),radial-gradient(circle_at_100%_0,#c7d2fe_0,transparent_55%)] opacity-80" />
      <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full border border-indigo-100/70" />
      <div className="absolute left-10 top-1/3 h-96 w-96 rounded-full border border-indigo-100/40" />
      <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full border border-indigo-100/50" />
      <div className="absolute left-1/3 top-0 h-full w-px bg-gradient-to-b from-transparent via-indigo-200/60 to-transparent" />
      <div className="absolute right-1/4 top-0 h-full w-px bg-gradient-to-b from-transparent via-indigo-200/40 to-transparent" />
    </div>
  );
}

function AzTech3DRotatingBackground() {
  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[5] flex items-center justify-center" style={{ perspective: 1600 }} animate={{ rotateX: [18, -18, 18], rotateY: [-14, 14, -14] }} transition={{ duration: 22, ease: "linear", repeat: Infinity }}>
      <div className="select-none text-center text-[60px] font-black uppercase tracking-[0.4em] text-indigo-200/10 sm:text-[90px] md:text-[130px] lg:text-[180px]">AZTechData</div>
    </motion.div>
  );
}
