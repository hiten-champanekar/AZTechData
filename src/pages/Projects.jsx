// filepath: src/pages/Projects.jsx
import React from "react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, y: 16 },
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

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const floatTransition = {
  duration: 5,
  repeat: Infinity,
  repeatType: "reverse",
  ease: "easeInOut",
};

export default function Projects() {
  return (
    <motion.div
      className="relative space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Ambient gradient blobs (background website animation / liquid-ish motion) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-vsBlue/10 blur-3xl"
        animate={{ x: [-10, 20, -10], y: [0, 40, 0] }}
        transition={floatTransition}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl"
        animate={{ x: [0, -30, 0], y: [10, -20, 10] }}
        transition={floatTransition}
      />

      {/* Header with expressive typography + self-drawing line */}
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.25em] text-slate-500">
          <span className="h-1 w-1 rounded-full bg-vsBlue" />
          Motion-first portfolio
        </div>

        <h1 className="mt-3 bg-gradient-to-r from-slate-900 via-vsBlue to-indigo-500 bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
          Projects in motion
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-slate-600 md:text-base">
          Sample showcases with interactive dashboards, scrollytelling apps,
          and reproducible data &amp; AI pipelines — ready to swap in your live
          embeds.
        </p>

        {/* Self-drawing / line animation */}
        <motion.svg
          className="mt-4 h-6 w-full max-w-md"
          viewBox="0 0 420 24"
          fill="none"
        >
          <motion.path
            d="M4 12 H170 C190 4 230 4 250 12 H416"
            stroke="url(#grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
          />
          <defs>
            <linearGradient id="grad" x1="4" y1="12" x2="416" y2="12">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="45%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
        </motion.svg>
      </div>

      {/* Horizontal scroll on small screens (vertical/horizontal scroll FX) */}
      <div className="relative z-10 -mx-4 overflow-x-auto pb-2 pt-1 md:mx-0 md:overflow-visible md:pb-0">
        <div className="flex min-w-[640px] gap-6 px-4 md:grid md:min-w-0 md:grid-cols-3 md:px-0">
          {/* Power BI card */}
          <motion.article
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-[0_20px_45px_rgba(15,23,42,0.06)] backdrop-blur-sm transition-all hover:border-vsBlue/40 hover:shadow-[0_24px_55px_rgba(37,99,235,0.28)]"
            variants={cardVariants}
            whileHover={{
              y: -8,
              scale: 1.02,
              rotateX: 2,
              rotateY: -2,
            }}
            whileTap={{ scale: 0.98, rotateX: 0, rotateY: 0 }}
          >
            {/* Glass/neumorphic halo */}
            <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-white/60 via-white/10 to-white/0 opacity-0 mix-blend-screen blur-xl transition-opacity duration-500 group-hover:opacity-100" />

            {/* Animated icon / faux 3D */}
            <div className="relative inline-flex items-center gap-2 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500">
              <motion.span
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-vsBlue/10 text-[11px] font-semibold text-vsBlue"
                animate={{ rotate: [0, 4, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                BI
              </motion.span>
              <span>Real-time rendering dashboard</span>
            </div>

            <div className="relative mt-3 space-y-2">
              <h2 className="text-sm font-semibold text-slate-900 md:text-base">
                Power BI — Sales Forecast Dashboard
              </h2>
              <p className="text-xs text-slate-600 md:text-sm">
                Interactive sales forecasting experience with trend analysis,
                scenario planning and story-driven visuals.
              </p>
            </div>

            {/* Loading skeleton + embed placeholder (scrollytelling / micro-interactions) */}
            <div className="relative mt-4 flex-1">
              <div className="relative h-40 overflow-hidden rounded-xl border border-dashed border-slate-200 bg-slate-50/80">
                {/* Skeleton shimmer */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100" />
                {/* Chart “lines” */}
                <div className="relative z-10 flex h-full flex-col justify-between px-4 py-3 text-[11px] text-slate-400">
                  <div className="flex justify-between text-[10px] uppercase tracking-wide">
                    <span>Scenario A</span>
                    <span>Scenario B</span>
                    <span>Scenario C</span>
                  </div>
                  <div className="space-y-1.5">
                    <motion.div
                      className="h-[2px] w-11/12 rounded-full bg-gradient-to-r from-vsBlue/60 to-indigo-500/70"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.9, delay: 0.3 }}
                      style={{ originX: 0 }}
                    />
                    <motion.div
                      className="h-[2px] w-8/12 rounded-full bg-gradient-to-r from-slate-300 to-slate-500/80"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.9, delay: 0.45 }}
                      style={{ originX: 0 }}
                    />
                    <motion.div
                      className="h-[2px] w-9/12 rounded-full bg-gradient-to-r from-slate-200 to-vsBlue/60"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.9, delay: 0.6 }}
                      style={{ originX: 0 }}
                    />
                  </div>
                  <div className="mt-1 text-[10px]">
                    Power BI embed placeholder
                  </div>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-500">
                Embed example:{" "}
                <span className="font-mono text-[10px]">
                  https://app.powerbi.com/reportEmbed?reportId=...
                </span>
              </p>
            </div>
          </motion.article>

          {/* Streamlit card */}
          <motion.article
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-[0_20px_45px_rgba(15,23,42,0.06)] backdrop-blur-sm transition-all hover:border-vsBlue/40 hover:shadow-[0_24px_55px_rgba(37,99,235,0.28)]"
            variants={cardVariants}
            whileHover={{
              y: -8,
              scale: 1.02,
              rotateX: -2,
              rotateY: 2,
            }}
            whileTap={{ scale: 0.98, rotateX: 0, rotateY: 0 }}
          >
            <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-indigo-500/5 via-white/0 to-vsBlue/10 opacity-0 mix-blend-screen blur-xl transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative inline-flex items-center gap-2 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500">
              <motion.span
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500/10 text-[11px] font-semibold text-indigo-500"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                🧬
              </motion.span>
              <span>Scrollytelling cohorts</span>
            </div>

            <div className="relative mt-3 space-y-2">
              <h2 className="text-sm font-semibold text-slate-900 md:text-base">
                Streamlit — Customer Segmentation App
              </h2>
              <p className="text-xs text-slate-600 md:text-sm">
                Interactive clustering studio for exploring cohorts, journeys
                and real-time personalization experiments.
              </p>
            </div>

            <div className="relative mt-4 flex-1 space-y-3">
              {/* Mixed-media / faux 3D “personas” */}
              <div className="flex gap-2">
                {["Growth", "Churn-risk", "VIP"].map((label, i) => (
                  <motion.div
                    key={label}
                    className="flex-1 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-[11px] text-slate-600 shadow-[0_10px_25px_rgba(15,23,42,0.04)]"
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2 + i * 0.08,
                      ease: "easeOut",
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span>{label}</span>
                      <span className="text-[9px] uppercase tracking-wide text-slate-400">
                        Segment
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200">
                      <motion.div
                        className="h-full rounded-full bg-vsBlue"
                        initial={{ width: 0 }}
                        animate={{ width: `${70 - i * 12}%` }}
                        transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Hero CTA with hover microinteraction */}
              <motion.a
                href="https://share.streamlit.io/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-vsBlue px-4 py-2.5 text-sm font-medium text-white shadow-[0_14px_30px_rgba(37,99,235,0.45)] transition-all hover:shadow-[0_18px_40px_rgba(37,99,235,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vsBlue focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Open Streamlit Demo</span>
                <motion.span
                  aria-hidden="true"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  ➜
                </motion.span>
              </motion.a>

              <p className="text-[11px] text-slate-500">
                Example:{" "}
                <span className="font-mono text-[10px]">
                  https://share.streamlit.io/your-repo/app.py
                </span>
              </p>
            </div>
          </motion.article>

          {/* GitHub card */}
          <motion.article
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-[0_20px_45px_rgba(15,23,42,0.06)] backdrop-blur-sm transition-all hover:border-vsBlue/40 hover:shadow-[0_24px_55px_rgba(37,99,235,0.28)]"
            variants={cardVariants}
            whileHover={{
              y: -8,
              scale: 1.02,
              rotateX: 1.5,
              rotateY: 1.5,
            }}
            whileTap={{ scale: 0.98, rotateX: 0, rotateY: 0 }}
          >
            <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-tr from-slate-900/5 via-white/0 to-vsBlue/10 opacity-0 mix-blend-screen blur-xl transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative inline-flex items-center gap-2 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500">
              <motion.span
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/90 text-[11px] font-semibold text-white"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {/* Simple “cat” icon shape */}
                <span className="leading-none">🐱</span>
              </motion.span>
              <span>Reproducible pipelines repo</span>
            </div>

            <div className="relative mt-3 space-y-2">
              <h2 className="text-sm font-semibold text-slate-900 md:text-base">
                GitHub — Reproducible Pipelines
              </h2>
              <p className="text-xs text-slate-600 md:text-sm">
                Infrastructure-as-code blueprints, production ETL workflows, and
                CI/CD recipes for secure, maintainable data &amp; AI.
              </p>
            </div>

            <div className="relative mt-4 flex-1 space-y-3">
              {/* Animated timeline / pipeline (line + dots) */}
              <div className="relative h-20">
                <motion.div
                  className="absolute left-3 top-1 h-[2px] w-[86%] rounded-full bg-slate-200"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
                  style={{ originX: 0 }}
                />
                {["Extract", "Transform", "Deploy"].map((step, i) => (
                  <motion.div
                    key={step}
                    className="absolute top-0 flex flex-col items-center"
                    style={{ left: `${10 + i * 32}%` }}
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + i * 0.12,
                      ease: "easeOut",
                    }}
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md">
                      <div className="h-2.5 w-2.5 rounded-full bg-vsBlue" />
                    </div>
                    <span className="mt-1 text-[10px] text-slate-500">
                      {step}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-white shadow-[0_14px_30px_rgba(15,23,42,0.7)] transition-all hover:bg-slate-900 hover:shadow-[0_18px_40px_rgba(15,23,42,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>View Repository</span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: [0, -8, 0] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  ⤴
                </motion.span>
              </motion.a>

              <p className="text-[11px] text-slate-500">
                Example:{" "}
                <span className="font-mono text-[10px]">
                  https://github.com/your-org/your-repo
                </span>
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </motion.div>
  );
}
