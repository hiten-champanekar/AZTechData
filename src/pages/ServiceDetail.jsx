import React, { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

/**
 * ServiceDetail — animated checklist + micro-timeline
 * Based on your uploaded ServiceDetail.jsx; added interactive deliverables list,
 * copy-to-clipboard, and a little progress meter that animates in.
 *
 * Drop into src/pages/ServiceDetail.jsx
 */

const details = {
  "data-migration": {
    title: "Data Migration Solutions",
    desc: `We help clients move data between systems, platforms or storage with minimal downtime and strong validation. Typical engagements:
- Database migration (SQL Server, MySQL, Oracle → cloud DBs)
- On-premise to cloud migration
- Legacy system extraction and transformation
- ETL pipeline development
- Data format standardization
- Post-migration validation and reconciliation`,
  },
  "data-architecture": {
    title: "Data Architecture Solutions",
    desc: `We design scalable and secure data systems. Services include:
- Data warehouse design (Snowflake, Redshift, BigQuery)
- Data lake setup and optimization
- Real-time streaming (Kafka, Spark)
- Master Data Management (MDM)
- Data modeling (conceptual, logical, physical)
- Metadata management`,
  },
  clouding: {
    title: "Clouding Solutions",
    desc: `Cloud strategy and execution to maximize agility and cost efficiency:
- Cloud strategy & planning
- Infrastructure setup (AWS, Azure, GCP)
- Cloud DB management (BigQuery, DynamoDB, Cosmos DB)
- Serverless implementation (Lambda, Azure Functions)
- Cost optimization
- Security & compliance`,
  },
  declouding: {
    title: "De-Clouding Solutions",
    desc: `For regulatory, cost or latency needs we provide de-clouding and hybrid approaches:
- Cloud-to-on-prem migration
- Hybrid architecture development
- Local backup & disaster recovery
- De-clouding strategy consultations
- Network & security planning for on-prem`,
  },
  "analytics-reporting": {
    title: "Analytics & Reporting",
    desc: `Actionable insights via dashboards and reporting:
- BI dashboards (Power BI, Tableau, Looker)
- KPI & metric definitions
- Data storytelling for executives
- Real-time analytics setup
- Self-service analytics portals
- Scheduled and interactive reporting`,
  },
  "predictive-ai": {
    title: "Predictive AI Models",
    desc: `Applied ML and AI to drive better decisions:
- Forecasting (sales, demand, churn)
- Classification & clustering (segmentation, fraud)
- NLP for insights and summarization
- Computer Vision (where applicable)
- Model deployment (Streamlit, FastAPI, Flask)
- MLOps and monitoring`,
  },
};

const sectionVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const s =
    details[serviceId] || {
      title: "Service",
      desc: "Service not found.",
    };

  // Split description into intro + bullets
  const lines = s.desc.split("\n");
  const introLines = [];
  const bulletLines = [];

  lines.forEach((line) => {
    if (line.trim().startsWith("-")) {
      bulletLines.push(line.replace(/^-+\s*/, ""));
    } else if (line.trim().length > 0) {
      introLines.push(line.trim());
    }
  });

  // Interactive checklist state
  const [checked, setChecked] = useState(() => new Array(bulletLines.length).fill(false));
  const [copiedIndex, setCopiedIndex] = useState(null);
  const meterRef = useRef(null);

  useEffect(() => {
    // animate meter on mount
    if (meterRef.current) {
      meterRef.current.style.width = "0%";
      setTimeout(() => {
        const pct = Math.round((checked.filter(Boolean).length / Math.max(1, checked.length)) * 100);
        meterRef.current.style.transition = "width 900ms cubic-bezier(.2,.9,.3,1)";
        meterRef.current.style.width = `${Math.max(28, pct)}%`; // at least a visible sliver
      }, 180);
    }
  }, []); // run once

  // when a checkbox changes, animate meter
  useEffect(() => {
    if (meterRef.current) {
      const pct = Math.round((checked.filter(Boolean).length / Math.max(1, checked.length)) * 100);
      meterRef.current.style.width = `${Math.max(28, pct)}%`;
    }
  }, [checked, bulletLines.length]);

  function toggle(idx) {
    setChecked((prev) => {
      const copy = [...prev];
      copy[idx] = !copy[idx];
      return copy;
    });
  }

  async function copyBullet(idx) {
    try {
      await navigator.clipboard.writeText(bulletLines[idx]);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1600);
    } catch {
      // fallback: select and alert
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1600);
    }
  }

  return (
    <main className="relative pb-16">
      {/* soft background design */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-[-4rem] h-64 w-64 rounded-full bg-indigo-50 blur-3xl" />
        <div className="absolute -bottom-40 right-[-3rem] h-72 w-72 rounded-full bg-violet-50 blur-3xl" />
        <div className="absolute inset-x-0 top-20 h-px bg-gradient-to-r from-transparent via-slate-200/70 to-transparent" />
      </div>

      <section className="mx-auto max-w-5xl px-4 pt-4 pb-10 sm:px-6 lg:px-0">
        {/* Back link */}
        <motion.div variants={sectionVariant} initial="hidden" animate="visible" className="mb-4">
          <Link to="/services" className="inline-flex items-center text-xs font-medium text-slate-600 hover:text-vsBlue">
            <span className="mr-1 text-[13px]">←</span>
            Back to services
          </Link>
        </motion.div>

        {/* Header */}
        <motion.header variants={sectionVariant} initial="hidden" animate="visible" className="mb-6 space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-vsBlue">
            Service detail
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">{s.title}</h1>
          <p className="max-w-2xl text-sm text-slate-600">
            A focused engagement designed to move your organisation from today's state to a clearly defined, measurable outcome.
          </p>
        </motion.header>

        {/* Main card with special border effect */}
        <motion.section variants={sectionVariant} initial="hidden" animate="visible" className="service-detail-box sm:p-8 p-6">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            {/* Left: narrative + interactive bullets */}
            <div className="space-y-4">
              {introLines.map((p, idx) => (
                <p key={idx} className="text-sm text-slate-700">
                  {p}
                </p>
              ))}

              {bulletLines.length > 0 && (
                <div className="mt-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-slate-800">Typical deliverables</h4>
                    <div className="text-xs text-slate-500">Click to copy • Check to acknowledge</div>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {bulletLines.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 rounded-lg p-3 border border-slate-100 bg-white">
                        <button
                          onClick={() => toggle(idx)}
                          aria-pressed={checked[idx]}
                          className={`h-6 w-6 flex-shrink-0 rounded-md border flex items-center justify-center transition ${checked[idx] ? "bg-indigo-600 border-indigo-600 text-white" : "bg-white border-slate-200 text-slate-400"
                            }`}
                        >
                          {checked[idx] ? "✓" : ""}
                        </button>

                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <div className="text-sm text-slate-700">{item}</div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => copyBullet(idx)}
                                className="text-xs text-slate-500 hover:text-slate-700"
                                aria-label={`Copy deliverable ${idx + 1}`}
                              >
                                {copiedIndex === idx ? "Copied" : "Copy"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right: quick facts / highlights + little progress/timeline */}
            <aside className="space-y-4 rounded-2xl border border-indigo-50 bg-slate-50/80 p-4 text-xs text-slate-700 shadow-inner">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">Typical outcomes</p>
                <ul className="space-y-1.5 mt-2 text-sm text-slate-700">
                  <li>• Clear scope and phased roadmap.</li>
                  <li>• Production-ready implementation, not just slides.</li>
                  <li>• Knowledge transfer to your internal team.</li>
                </ul>
              </div>

              <div className="pt-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">Progress snapshot</p>
                <div className="mt-2 rounded-full bg-white/60 p-2 border border-slate-100">
                  <div className="text-[11px] text-slate-500 mb-2">What success looks like</div>
                  <div className="relative h-3 w-full rounded-full bg-slate-100">
                    <div ref={meterRef} className="absolute left-0 top-0 h-3 rounded-full bg-indigo-600" style={{ width: "0%" }} />
                  </div>
                  <div className="mt-2 text-xs text-slate-500">Phased delivery, checkpoints & measurable KPIs.</div>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">Next steps</p>
                <p className="mt-2 text-sm">
                  Share a short brief via the contact page or request a quote with expected timelines. We&apos;ll follow up with a proposed approach and engagement model.
                </p>
              </div>
            </aside>
          </div>
        </motion.section>
      </section>
    </main>
  );
}
