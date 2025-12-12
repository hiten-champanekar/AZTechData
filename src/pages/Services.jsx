import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Services — upgraded interactive preview panel + subtle polish
 * Based on your original Services.jsx (kept layout & accessibility).
 *
 * - Hover/keyboard to preview a service in the right-hand panel
 * - Cards still have tilt; now show spotlight + pulse on focus
 * - "Surprise me" launcher pulses a random service preview
 *
 * Tailwind required. Drop into src/pages/Services.jsx
 */

// --- services data (kept original icons + text)
const services = [
  {
    id: "data-migration",
    title: "Data Migration Solutions",
    brief: "Moving data securely between systems, platforms, and storage.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "data-architecture",
    title: "Data Architecture Solutions",
    brief: "Design of scalable, secure data systems and warehouses.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.4" rx="1.2" />
        <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.4" rx="1.2" />
        <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.4" rx="1.2" />
        <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.4" rx="1.2" />
      </svg>
    ),
  },
  {
    id: "clouding",
    title: "Clouding Solutions",
    brief: "Cloud strategy, setup and management on AWS/Azure/GCP.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 16.5A4.5 4.5 0 0 0 15.5 12c-.1 0-.2 0-.3 0A6 6 0 1 0 4 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "declouding",
    title: "De-Clouding Solutions",
    brief: "Cloud-to-on-prem migrations, hybrid architectures.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 5v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19 12H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "analytics-reporting",
    title: "Analytics & Reporting",
    brief: "BI dashboards, KPI definition, real-time analytics.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 21V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 21V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 21v-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "predictive-ai",
    title: "Predictive AI Models",
    brief: "Forecasting, classification, NLP, CV and model deployment.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M19.4 15a7.4 7.4 0 1 0-14.8 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

// small preview content for each service (used in the panel)
const previews = {
  "data-migration": {
    title: "Data Migration — quick preview",
    bullets: ["Zero-downtime strategy", "Validation & reconciliation", "Rollback safe cutover"],
    color: "from-indigo-50 to-indigo-200",
  },
  "data-architecture": {
    title: "Data Architecture — quick preview",
    bullets: ["Model-first design", "Lineage & governance", "Scale-ready patterns"],
    color: "from-sky-50 to-sky-100",
  },
  clouding: {
    title: "Clouding — quick preview",
    bullets: ["Cost-aware infra", "Cross-cloud patterns", "Secure landing zones"],
    color: "from-emerald-50 to-emerald-100",
  },
  declouding: {
    title: "De-Clouding — quick preview",
    bullets: ["Hybrid topologies", "Latency-first architectures", "On-prem playbooks"],
    color: "from-amber-50 to-amber-100",
  },
  "analytics-reporting": {
    title: "Analytics — quick preview",
    bullets: ["Actionable dashboards", "KPI definitions", "Alerting & monitoring"],
    color: "from-violet-50 to-violet-100",
  },
  "predictive-ai": {
    title: "Predictive AI — quick preview",
    bullets: ["Forecasting pipelines", "MLOps & monitoring", "Explainability"],
    color: "from-pink-50 to-pink-100",
  },
};

export default function Services() {
  const containerRef = useRef(null);
  const [previewId, setPreviewId] = useState(null);
  const [focusedCard, setFocusedCard] = useState(null);

  // keyboard support: Enter opens preview, Esc closes
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setPreviewId(null);
      if ((e.key === "Enter" || e.key === " ") && focusedCard) {
        setPreviewId((p) => (p === focusedCard ? null : focusedCard));
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusedCard]);

  // Surprise micro-launcher: pick a random service and open preview briefly
  function surprise() {
    const ids = services.map((s) => s.id);
    const rand = ids[Math.floor(Math.random() * ids.length)];
    setPreviewId(rand);
    // auto-close after 3.6s to show the micro-preview demo
    setTimeout(() => setPreviewId(null), 3600);
  }

  // mouse move tilt: applies CSS vars on the card element (kept from original)
  const handleMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const deltaX = (x - cx) / cx; // -1 .. 1
    const deltaY = (y - cy) / cy; // -1 .. 1
    const rotateY = deltaX * 8; // degrees
    const rotateX = -deltaY * 6; // degrees
    card.style.setProperty("--rx", `${rotateX}deg`);
    card.style.setProperty("--ry", `${rotateY}deg`);
    card.style.setProperty("--s", "1.03");
  };

  const handleLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty("--rx", `0deg`);
    card.style.setProperty("--ry", `0deg`);
    card.style.setProperty("--s", `1`);
  };

  return (
    <main className="relative bg-white/60 min-h-[70vh]">
      <div className="mx-auto max-w-6xl px-6 pt-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="mb-4 select-none text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              <span className="inline-block animate-gradient bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500">
                SERVICES
              </span>
            </h1>
            <p className="max-w-3xl text-sm text-slate-600">Explore our service lines — hover or tab any card to see a quick preview.</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={surprise}
              className="rounded-md bg-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow hover:bg-indigo-500"
              aria-label="Surprise me"
            >
              ✨ Surprise me
            </button>
          </div>
        </div>
      </div>

      <section ref={containerRef} className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* left: service cards */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {services.map((s) => (
                <div key={s.id} className="relative">
                  <Link
                    to={`/services/${s.id}`}
                    onMouseMove={handleMove}
                    onMouseLeave={handleLeave}
                    onFocus={() => setFocusedCard(s.id)}
                    onBlur={() => setFocusedCard(null)}
                    onMouseEnter={() => {
                      setPreviewId(s.id);
                      setFocusedCard(s.id);
                    }}
                    onMouseOut={() => {
                      setPreviewId((p) => (p === s.id ? null : p));
                      setFocusedCard(null);
                    }}
                    className="card-3d group relative block h-48 transform-gpu rounded-2xl bg-white p-6 shadow-md transition duration-300 ease-out will-change-transform focus:outline-none"
                    style={{
                      perspective: "900px",
                      WebkitPerspective: "900px",
                      transformStyle: "preserve-3d",
                      ["--rx"]: "0deg",
                      ["--ry"]: "0deg",
                      ["--s"]: "1",
                    }}
                    aria-label={s.title}
                  >
                    <div className="relative z-10 flex h-full w-full flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <div className="inline-flex items-center gap-3">
                          <div className="rounded-xl bg-indigo-50 p-2 text-indigo-600">{s.icon}</div>
                          <h3 className="text-lg font-semibold text-slate-900">{s.title}</h3>
                        </div>

                        <div className="opacity-0 transition-opacity group-hover:opacity-100">
                          <svg className="h-6 w-6 text-slate-300" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>

                      <p className="text-sm text-slate-600">{s.brief}</p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-indigo-600 group-hover:underline">View details →</span>
                        <span className="text-xs text-slate-400">Quick consult</span>
                      </div>
                    </div>

                    {/* subtle pulse + spotlight when focused/previewed */}
                    <motion.div
                      aria-hidden
                      animate={previewId === s.id ? { opacity: 1, scale: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.36 }}
                      className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-br from-indigo-50/30 to-indigo-100/20 blur-lg"
                    />
                    <style>{`
                      .card-3d {
                        transition: transform 300ms cubic-bezier(.2,.9,.2,1), box-shadow 300ms;
                        transform: translateZ(0) rotateX(var(--rx)) rotateY(var(--ry)) scale(var(--s));
                        box-shadow: 0 6px 18px rgba(15,23,42,0.06);
                      }
                      .card-3d:focus {
                        box-shadow: 0 10px 30px rgba(15,23,42,0.12);
                      }
                      .card-3d:hover {
                        box-shadow: 0 18px 40px rgba(15,23,42,0.12);
                        cursor: pointer;
                      }
                      @media (prefers-reduced-motion: reduce) {
                        .card-3d { transition: none !important; transform: none !important; }
                      }
                    `}</style>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* right: interactive preview panel */}
          <div>
            <div className="sticky top-28 rounded-2xl border border-indigo-50 bg-white p-6 shadow-lg">
              <AnimatePresence mode="wait">
                {previewId ? (
                  <motion.div
                    key={previewId}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{ duration: 0.36 }}
                  >
                    <Preview id={previewId} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-sm text-slate-600"
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Quick preview</div>
                    <div className="mt-3">Hover or tab a service card to see a short preview with typical deliverables.</div>
                    <div className="mt-4 text-xs text-slate-400">Tip: press Enter while a card is focused to open its detail page.</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes gradientShift {0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
        .animate-gradient{background-size:200% 200%; animation:gradientShift 6s ease infinite}
      `}</style>
    </main>
  );
}

function Preview({ id }) {
  const p = previews[id];
  if (!p) return null;
  return (
    <div className="space-y-3">
      <div className={`rounded-md px-3 py-2 text-sm font-semibold text-slate-900 bg-gradient-to-r ${p.color}`}>
        {p.title}
      </div>
      <ul className="mt-2 space-y-1 text-sm text-slate-700">
        {p.bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-600" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 text-xs text-slate-500">This is a micro-preview — click a card to read full details on the service page.</div>
    </div>
  );
}
