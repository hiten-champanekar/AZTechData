import React, { useEffect, useRef, useState } from "react";

/**
 * About.jsx — Alignment-fixed version of the premium About page
 * - Keeps the 3D carousel, parallax info card, hero background
 * - Aligns carousel + info card centrally and prevents overflow
 *
 * Paste into src/pages/About.jsx (Tailwind CSS required)
 */

const SECTIONS = [
  {
    id: "mission",
    title: "Mission",
    subtitle: "Data-first decisions that deliver impact",
    content:
      "Enable data-driven decisions by building robust, maintainable data platforms and predictive models that deliver measurable business value. We focus on reliability, observability and production readiness.",
    tag: "Strategy · Systems",
  },
  {
    id: "values",
    title: "Values",
    subtitle: "Trust · Cost-aware · Simple",
    content:
      "Trust through validation, cost-aware engineering, and operational simplicity — we build solutions teams can run with confidence. We prioritise clear documentation and practical processes.",
    tag: "Integrity · Pragmatism",
  },
  {
    id: "expertise",
    title: "Expertise",
    subtitle: "Cloud, ML, BI & Pipelines",
    content:
      "Data migration, cloud architecture, ETL/ELT pipelines, BI, ML model development and production deployment. We turn prototypes into production-grade systems.",
    tag: "Cloud · ML · BI",
  },
];

export default function About() {
  const [selected, setSelected] = useState(0);
  const [angle, setAngle] = useState(0); // carousel rotation angle

  // keyboard nav: arrows + 1-3
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") rotate(-1);
      if (e.key === "ArrowRight") rotate(1);
      if (e.key === "1") setSelected(0);
      if (e.key === "2") setSelected(1);
      if (e.key === "3") setSelected(2);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    // keep carousel angle synced with selected card so the active card centers
    setAngle(-(selected * 360) / SECTIONS.length);
  }, [selected]);

  function rotate(dir = 1) {
    setSelected((s) => (s + dir + SECTIONS.length) % SECTIONS.length);
  }

  return (
    <main className="min-h-screen bg-white relative overflow-hidden">
      {/* Full-bleed subtle hero background */}
      <div
        className="absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            "linear-gradient(180deg, rgba(99,102,241,0.06) 0%, rgba(255,255,255,1) 55%), radial-gradient(800px 400px at 10% 10%, rgba(99,102,241,0.05), transparent 18%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight drop-shadow-[0_8px_24px_rgba(2,6,23,0.06)]">
            About AZTechData
          </h1>
          <p className="mt-3 max-w-3xl mx-auto text-lg text-slate-600">
            We design, build and operate data systems that deliver measurable outcomes — fast, reliably, and at scale.
          </p>
        </header>

        {/* Main area: center contents vertically and horizontally */}
        <section className="flex flex-col lg:flex-row items-center justify-center gap-12">
          {/* Left: Carousel column */}
          <div className="flex flex-col items-center w-full lg:w-1/2">
            <div className="relative w-full max-w-[560px]">
              {/* Carousel centered container */}
              <div className="mx-auto flex items-center justify-center" style={{ width: "100%", height: "100%" }}>
                <Carousel3D
                  sections={SECTIONS}
                  angle={angle}
                  onSelect={(i) => setSelected(i)}
                  selected={selected}
                />
              </div>
            </div>

            {/* Carousel controls */}
            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={() => rotate(-1)}
                aria-label="Previous"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-100 bg-white shadow hover:bg-slate-50"
              >
                ←
              </button>

              <div className="flex gap-2">
                {SECTIONS.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => setSelected(i)}
                    aria-label={`Select ${s.title}`}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${i === selected ? "bg-indigo-600 scale-125" : "bg-slate-200"}`}
                  />
                ))}
              </div>

              <button
                onClick={() => rotate(1)}
                aria-label="Next"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-100 bg-white shadow hover:bg-slate-50"
              >
                →
              </button>
            </div>
          </div>

          {/* Right: Info panel column */}
          <div className="w-full lg:w-1/2 flex items-center justify-center">
            <ParallaxInfoCard section={SECTIONS[selected]} />
          </div>
        </section>
      </div>
    </main>
  );
}

/* ========== Carousel3D (alignment tuned) ========== */
function Carousel3D({ sections, angle, onSelect, selected }) {
  const count = sections.length;
  // tuned values for balanced alignment across breakpoints
  const radius = 200; // distance from center (reduced a bit)
  const cardW = 320;
  const cardH = 200;

  // wrapper size ensures enough room for 3D cards and avoids overflow
  return (
    <div className="w-full flex items-center justify-center">
      <div className="relative" style={{ width: Math.min(520, cardW + 40), height: Math.min(360, cardH + 40), perspective: 1400 }}>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: `${cardW}px`,
            height: `${cardH}px`,
            transformStyle: "preserve-3d",
            transform: `translateZ(-${radius}px) rotateY(${angle}deg)`,
            transition: "transform 700ms cubic-bezier(.2,.9,.3,1)",
            left: "50%",
            marginLeft: `-${cardW / 2}px`,
          }}
        >
          {sections.map((s, i) => {
            const theta = (360 / count) * i;
            const isActive = i === selected;
            const transform = `rotateY(${theta}deg) translateZ(${radius}px)`;
            return (
              <button
                key={s.id}
                onClick={() => onSelect(i)}
                className="face absolute top-0 left-0 w-[320px] h-[200px] rounded-2xl border border-slate-100 bg-white/85"
                style={{
                  transform,
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: 18,
                  zIndex: isActive ? 60 : 40,
                  boxShadow: isActive ? "0 26px 60px rgba(2,6,23,0.16)" : "0 12px 30px rgba(2,6,23,0.08)",
                  backdropFilter: "blur(8px)",
                }}
                aria-pressed={isActive}
                aria-label={s.title}
              >
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700">
                    {s.tag}
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold text-slate-900 leading-tight">{s.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{s.subtitle}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">Explore</div>
                  <div className={`text-sm font-medium ${isActive ? "text-indigo-600" : "text-slate-400"}`}>Click →</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* base shadow / reflection aligned center */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-2 rounded-full"
          style={{
            width: 220,
            height: 34,
            filter: "blur(16px)",
            background: "linear-gradient(90deg, rgba(15,23,42,0.08), rgba(99,102,241,0.04))",
            opacity: 0.64,
            transform: "translateZ(-380px)",
          }}
        />
      </div>
    </div>
  );
}

/* ========== ParallaxInfoCard (alignment + responsive tweaks) ========== */
function ParallaxInfoCard({ section }) {
  const ref = useRef(null);
  const [style, setStyle] = useState({});
  const raf = useRef(null);

  useEffect(() => {
    // entrance animation reset
    setStyle({ transform: "translateY(8px) scale(0.997)", opacity: 0 });
    const t = setTimeout(() => setStyle({ transform: "translateY(0) scale(1)", opacity: 1, transition: "all 480ms cubic-bezier(.2,.9,.3,1)" }), 30);
    return () => clearTimeout(t);
  }, [section]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function onMove(e) {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const nx = (x - 0.5) * 2;
      const ny = (y - 0.5) * 2;

      const rx = ny * 5; // rotateX
      const ry = nx * -6; // rotateY
      const tx = nx * -6;
      const ty = ny * -4;

      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        setStyle({
          transform: `translate3d(${tx}px, ${ty}px, 0px) rotateX(${rx}deg) rotateY(${ry}deg)`,
          transition: "transform 140ms linear",
          boxShadow: "0 30px 60px rgba(2,6,23,0.18)",
        });
      });
    }

    function onLeave() {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() =>
        setStyle({
          transform: "translate3d(0,0,0) rotateX(0deg) rotateY(0deg)",
          transition: "transform 480ms cubic-bezier(.2,.9,.3,1)",
          boxShadow: "0 18px 40px rgba(2,6,23,0.12)",
        })
      );
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("touchstart", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("touchstart", onLeave);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="w-full max-w-[720px] rounded-3xl bg-white/92 border border-slate-100 p-8 shadow-2xl"
      style={{
        ...style,
        willChange: "transform",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">{section.title}</h2>
          <p className="mt-2 text-sm text-slate-500">{section.subtitle}</p>
        </div>

        <div className="hidden md:flex items-center">
          <div className="text-xs px-3 py-1 rounded-md bg-indigo-50 text-indigo-700">{section.tag}</div>
        </div>
      </div>

      <p className="mt-6 text-slate-600 leading-relaxed text-base md:text-lg">{section.content}</p>

      <div className="mt-8 flex items-center gap-4">
        <a
          href="#contact"
          className="inline-flex items-center px-5 py-3 rounded-lg text-base font-medium bg-indigo-600 text-white shadow hover:bg-indigo-500/90"
        >
          Get in touch
        </a>

        <a
          href="#services"
          className="inline-flex items-center px-4 py-3 rounded-lg text-sm font-medium border border-slate-100 text-slate-700 hover:bg-slate-50"
        >
          Our services
        </a>

        <div className="ml-auto text-xs text-slate-400">Updated · {new Date().getFullYear()}</div>
      </div>
    </div>
  );
}
