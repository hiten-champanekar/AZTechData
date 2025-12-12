// src/pages/Contact.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";


/* ---------------- Helpers (unchanged behavior) ---------------- */
function formatIST(date) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}
function suggestISTTimes() {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const dayAfter = new Date(now.getTime() + 48 * 60 * 60 * 1000);
  const withHour = (d, h, m = 0) => {
    const nd = new Date(d);
    nd.setHours(h, m, 0, 0);
    return nd;
  };
  return [withHour(tomorrow, 10), withHour(tomorrow, 15), withHour(dayAfter, 10)];
}

/* ---------------- Confetti-lite (unchanged) ---------------- */
function ConfettiCanvas({ trigger }) {
  const ref = useRef(null);
  const raf = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !trigger) return;
    const ctx = canvas.getContext("2d");
    const DPR = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * DPR;
    canvas.height = canvas.offsetHeight * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    const colors = ["#6366F1", "#8B5CF6", "#06B6D4", "#F59E0B", "#FB7185"];
    const parts = [];
    const count = 32;
    for (let i = 0; i < count; i++) {
      parts.push({
        x: canvas.offsetWidth / 2 + (Math.random() - 0.5) * 60,
        y: canvas.offsetHeight / 3,
        vx: (Math.random() - 0.5) * 6,
        vy: -2 - Math.random() * 6,
        r: 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
      });
    }

    let last = performance.now();
    function frame(now) {
      const dt = Math.min(40, now - last) / 1000;
      last = now;
      ctx.clearRect(0, 0, canvas.width / DPR, canvas.height / DPR);
      for (const p of parts) {
        p.vy += 12 * dt;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.spin;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r);
        ctx.restore();
      }
      raf.current = requestAnimationFrame(frame);
    }
    raf.current = requestAnimationFrame(frame);

    // stop after short time
    setTimeout(() => {
      if (raf.current) cancelAnimationFrame(raf.current);
    }, 1800);

    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [trigger]);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-50" />;
}

/* ---------------- AnimatedHeading component (surprise effects) ----------------
   - letter pop stagger
   - gradient shimmer sweep
   - svg underline draw
   - sparkle burst when animation completes
   - respects prefers-reduced-motion
-------------------------------------------------------------------------- */
function AnimatedHeading({ text = "Say hi — in a letter", className = "" }) {
  const headingRef = useRef(null);
  const particlesRef = useRef(null);
  const prefersReduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (prefersReduced) return;

    const el = headingRef.current;
    if (!el) return;

    const letters = Array.from(el.querySelectorAll(".ah-letter"));
    // add 'enter' class staggered
    letters.forEach((span, i) => {
      span.style.animationDelay = `${i * 40}ms`;
      span.classList.add("ah-enter");
    });

    // after last letter animation completes, trigger sparkle and underline drawing
    const totalDelay = letters.length * 40 + 420; // stagger + duration
    const timeout = setTimeout(() => {
      // trigger shimmer by toggling class
      el.classList.add("ah-shimmer");
      // draw underline by adding class
      const svgLine = el.querySelector(".ah-underline path");
      if (svgLine) {
        svgLine.style.transition = "stroke-dashoffset 520ms cubic-bezier(.2,.9,.25,1)";
        svgLine.style.strokeDashoffset = "0";
      }
      // sparkle burst
      createSparkles(el);
    }, totalDelay);

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced, text]);

  function createSparkles(container) {
    // create small SVG and append briefly
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "ah-sparkles");
    svg.setAttribute("width", "200");
    svg.setAttribute("height", "36");
    svg.setAttribute("viewBox", "0 0 200 36");
    svg.style.position = "absolute";
    svg.style.left = "50%";
    svg.style.top = "100%";
    svg.style.transform = "translate(-50%, -10px)";
    svg.style.pointerEvents = "none";
    const colors = ["#F59E0B", "#8B5CF6", "#06B6D4", "#FB7185", "#6366F1"];
    for (let i = 0; i < 8; i++) {
      const c = document.createElementNS(ns, "circle");
      const x = 40 + Math.random() * 120;
      const y = 6 + Math.random() * 18;
      const r = 1 + Math.random() * 3;
      c.setAttribute("cx", String(x));
      c.setAttribute("cy", String(y));
      c.setAttribute("r", String(r));
      c.setAttribute("fill", colors[Math.floor(Math.random() * colors.length)]);
      c.setAttribute("opacity", "0");
      svg.appendChild(c);
      // animate via CSS classes
    }
    container.appendChild(svg);
    // force reflow then animate circles with JS
    requestAnimationFrame(() => {
      const circles = svg.querySelectorAll("circle");
      circles.forEach((c, i) => {
        const dx = (Math.random() - 0.5) * 30;
        const dy = -6 - Math.random() * 18;
        c.animate(
          [
            { transform: "translate(0px,0px)", opacity: 0 },
            { transform: `translate(${dx}px, ${dy}px)`, opacity: 1 },
            { transform: `translate(${dx * 1.8}px, ${dy * 2.2}px)`, opacity: 0 },
          ],
          { duration: 900 + Math.random() * 300, easing: "cubic-bezier(.2,.9,.25,1)", delay: i * 40 }
        );
      });
    });
    setTimeout(() => {
      svg.remove();
    }, 1400);
  }

  // build letter spans
  const letters = String(text).split("").map((ch, i) => {
    // preserve spaces but still keep span for consistent layout
    return (
      <span key={i} aria-hidden="true" className="ah-letter inline-block">
        {ch === " " ? "\u00A0" : ch}
      </span>
    );
  });

  return (
    <div className={`relative inline-block ${className}`} ref={headingRef} style={{ lineHeight: 1 }}>
      {/* heading text (letter spans) */}
      <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
        {letters}
        {/* animated underline SVG */}
        <svg className="ah-underline absolute left-0 -bottom-2 w-full h-3" viewBox="0 0 200 6" preserveAspectRatio="none" aria-hidden>
          <path
            d="M6 3 C48 8 152 -2 194 3"
            fill="none"
            stroke="#6366F1"
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              strokeDasharray: 1000,
              strokeDashoffset: 1000,
            }}
          />
        </svg>
      </h1>

      {/* shimmer styles + letter animation styles */}
      <style>{`
        /* reduce for motion-sensitive users */
        @media (prefers-reduced-motion: reduce) {
          .ah-letter { opacity: 1 !important; transform: none !important; animation: none !important; }
          .ah-underline path { transition: none !important; stroke-dashoffset: 0 !important; }
        }

        /* letter enter animation */
        .ah-letter { opacity: 0; transform: translateY(8px) scale(.98); display:inline-block; }
        .ah-letter.ah-enter {
          animation: ahPop 420ms cubic-bezier(.2,.9,.25,1) forwards;
        }
        @keyframes ahPop {
          0% { opacity: 0; transform: translateY(8px) scale(.98); }
          60% { opacity: 1; transform: translateY(-4px) scale(1.03); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* shimmer sweep across full text (subtle) */
        .ah-shimmer {
          background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 45%, rgba(255,255,255,0) 80%);
          -webkit-background-clip: text;
          background-clip: text;
          animation: ahShimmer 1500ms ease 0s 1;
        }
        @keyframes ahShimmer {
          0% { background-position: -120% 0; }
          100% { background-position: 220% 0; }
        }

        /* underline is drawn by reducing dashoffset to 0 (JS toggles) */
        .ah-underline path { transition: stroke-dashoffset 520ms cubic-bezier(.2,.9,.25,1); }

        /* sparkle svg container */
        .ah-sparkles { pointer-events: none; mix-blend-mode: screen; }
      `}</style>
    </div>
  );
}

/* ---------------- Assistant avatar component (unchanged) ---------------- */
function AssistantAvatar({ open = false, small = false }) {
  return (
    <div className={`flex items-center ${small ? "w-10 h-10" : "w-12 h-12"}`}>
      <div
        className={`rounded-full ${small ? "w-10 h-10" : "w-12 h-12"} flex items-center justify-center shadow-sm`}
        style={{ background: "linear-gradient(180deg,#eef2ff,#fff)" }}
      >
        <svg width={small ? 28 : 36} height={small ? 28 : 36} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="8" r="3" fill="#6366F1" />
          <path d="M4 20c0-3.2 3.6-5 8-5s8 1.8 8 5" stroke="#6366F1" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

/* ---------------- Main Contact component (preserves your original logic) ---------------- */
export default function ContactOrigami() {
  const [open, setOpen] = useState(false); // envelope unfolded
  const [paperOut, setPaperOut] = useState(false); // paper slid out
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [hint, setHint] = useState("Tap the envelope to open a letter ✉️");
  const suggestions = useMemo(() => suggestISTTimes(), []);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const liveRef = useRef(null);

  useEffect(() => {
    // sequence: open -> paper slides out
    if (open) {
      setHint("Nice! Here's a paper — tell us about your project.");
      const t = setTimeout(() => setPaperOut(true), 420);
      return () => clearTimeout(t);
    } else {
      setPaperOut(false);
      setHint("Tap the envelope to open a letter ✉️");
    }
  }, [open]);

  useEffect(() => {
    if (sent && liveRef.current) {
      liveRef.current.textContent = "Message sent. We'll reply soon.";
    }
  }, [sent]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function insertSuggestion(d) {
    const s = `Preferred meeting time (IST): ${formatIST(d)}`;
    setForm((p) => ({ ...p, message: p.message ? p.message + "\n\n" + s : s }));
    setHint("Inserted time into your message — you can edit it.");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    // simple validation
    if (!form.name || !form.email || !form.message) {
      setHint("Please fill name, email and message.");
      setTimeout(() => setBusy(false), 800);
      return;
    }
    // simulate sending
    setTimeout(() => {
      setSent(true);
      setBusy(false);
      setHint("Thanks — message received! 🎉");
      setConfettiTrigger((c) => c + 1);
      setForm({ name: "", email: "", message: "" });
      // after a while, fold envelope back
      setTimeout(() => {
        setPaperOut(false);
        setTimeout(() => setOpen(false), 260);
      }, 1400);
      setTimeout(() => setSent(false), 4200);
    }, 900);
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <header className="text-center mb-8 relative">
          {/* Animated heading (surprise effects) */}
          <div className="inline-block">
            <AnimatedHeading text="Say hi  in a letter" />
          </div>

          <p className="mt-2 text-slate-600">
            A playful contact experience open the envelope, write on the paper, and we'll reply. Tips from our little assistant.
          </p>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: envelope area */}
          <div className="lg:col-span-2 flex flex-col items-center">
            <div className="relative">
              {/* envelope container */}
              <div
                className="relative w-[360px] h-[260px] md:w-[420px] md:h-[300px]"
                aria-hidden
                style={{ perspective: 1200 }}
              >
                {/* back panel (shadow) */}
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    boxShadow: "0 40px 80px rgba(2,6,23,0.08)",
                    transform: "translateZ(-10px)",
                    zIndex: 0,
                  }}
                />

                {/* envelope body */}
                <button
                  onClick={() => setOpen((o) => !o)}
                  aria-expanded={open}
                  aria-label={open ? "Close envelope" : "Open envelope"}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[220px] md:w-[380px] md:h-[260px] bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden focus:outline-none"
                  style={{
                    transformStyle: "preserve-3d",
                    transition: "transform 420ms cubic-bezier(.2,.9,.3,1)",
                  }}
                >
                  {/* top flap - folds */}
                  <div
                    className="absolute inset-x-0 top-0 h-2/4 origin-top-center bg-gradient-to-b from-indigo-50 to-white"
                    style={{
                      transformOrigin: "center top",
                      transform: open ? "rotateX(-180deg) translateY(-2px)" : "rotateX(0deg)",
                      transition: "transform 520ms cubic-bezier(.2,.9,.3,1)",
                      borderBottom: "1px solid rgba(226,230,240,0.8)",
                      zIndex: 3,
                    }}
                  />

                  {/* inside paper (visible when open) */}
                  <div
                    className="absolute inset-6 rounded-lg bg-white p-4 shadow-inner"
                    style={{
                      transform: open ? "translateY(-6px) scale(1.01)" : "translateY(0px)",
                      transition: "transform 420ms cubic-bezier(.2,.9,.3,1)",
                      zIndex: 2,
                    }}
                  >
                    {/* little stamp / badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-semibold">AZ</div>
                        <div>
                          <div className="text-xs font-semibold text-slate-900">AZTechData</div>
                          <div className="text-[11px] text-slate-500">Contact letter</div>
                        </div>
                      </div>

                      <div className="text-xs text-slate-400">Asia / Kolkata (IST)</div>
                    </div>

                    <div className="mt-3 text-sm text-slate-600">
                      {open ? "Write your message on the paper below." : "Tap to open and write us a note."}
                    </div>
                  </div>

                  {/* bottom flap */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-2/5 origin-bottom-center bg-gradient-to-t from-indigo-25 to-white"
                    style={{
                      transformOrigin: "center bottom",
                      transform: open ? "rotateX(0deg) translateY(6px)" : "rotateX(10deg)",
                      transition: "transform 560ms cubic-bezier(.2,.9,.3,1)",
                      borderTop: "1px solid rgba(226,230,240,0.6)",
                      zIndex: 1,
                    }}
                  />
                </button>

                {/* Paper sliding out (form) */}
                <div
                  className={`absolute left-1/2 top-[6%] -translate-x-1/2 w-[300px] md:w-[360px] bg-white rounded-2xl p-5 shadow-2xl border border-slate-100 transform transition-all duration-600 ease-[cubic-bezier(.2,.9,.3,1)] ${paperOut ? "translate-y-2 opacity-100 scale-100 z-40" : "translate-y-28 opacity-0 scale-98 z-10 pointer-events-none"
                    }`}
                  style={{ willChange: "transform, opacity" }}
                >
                  {/* Assistant + quick header */}
                  <div className="flex items-start gap-3">
                    <AssistantAvatar open={paperOut} />
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-slate-900">Hello I’m DATAMAN</div>
                      <div className="text-xs text-slate-500">I’ll help you craft a short brief.</div>
                    </div>
                  </div>

                  {/* embedded form (compact) */}
                  <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        className="rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
                      />
                      <input
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Work email"
                        className="rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200"
                      />
                    </div>

                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us what you want to build..."
                      rows={5}
                      className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200 resize-none"
                    />

                    {/* suggestion chips */}
                    <div className="flex flex-wrap gap-2">
                      {suggestions.map((s, i) => (
                        <button
                          type="button"
                          key={i}
                          onClick={() => insertSuggestion(s)}
                          className="text-xs px-3 py-1 rounded-full border border-slate-200 bg-white hover:bg-indigo-500/80 hover:text-white transition"
                        >
                          {formatIST(s)}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="submit"
                        disabled={busy}
                        className="relative inline-flex items-center gap-2 rounded-md px-4 py-2 bg-indigo-600 text-white text-sm font-medium shadow hover:bg-indigo-500/90 disabled:opacity-60"
                      >
                        {busy ? "Sending…" : sent ? "Sent ✓" : "Send letter"}
                      </button>

                      <div className="text-xs text-slate-400">We typically reply within one business day.</div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* hint / microcopy */}
            <div className="mt-6 text-xs text-slate-500">{hint}</div>
          </div>

          {/* Right: larger friendly panel with assistant conversation and live updates */}
          <aside className="flex flex-col gap-4">
            <div className="rounded-2xl bg-white/90 border border-slate-100 p-4 shadow">
              <div className="flex items-start gap-3">
                <AssistantAvatar small />
                <div>
                  <div className="text-sm font-semibold text-slate-900">DATAMAN</div>
                  <div className="text-xs text-slate-500">Pro tips as you write</div>
                </div>
              </div>

              <div className="mt-3 text-sm space-y-2">
                <div className="text-slate-600">• Be specific: stack, current pain, desired outcome</div>
                <div className="text-slate-600">• Mention constraints like budget & timelines</div>
                <div className="text-slate-600">• Click a suggested IST time to include it in your message</div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/90 border border-slate-100 p-4 shadow space-y-2">
              <div className="text-sm font-semibold text-slate-900">Status</div>
              <div className="text-xs text-slate-600">
                {sent ? "Message sent — we’ll reply soon!" : busy ? "Sending…" : "Ready to send"}
              </div>

              <div className="mt-2">
                <div className="text-xs text-slate-500">Quick actions</div>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => {
                      setOpen(true);
                      setTimeout(() => setPaperOut(true), 480);
                    }}
                    className="text-xs px-3 py-1 rounded-md border border-slate-200 hover:bg-indigo-50"
                  >
                    Open letter
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      setPaperOut(false);
                    }}
                    className="text-xs px-3 py-1 rounded-md border border-slate-200 hover:bg-indigo-50"
                  >
                    Fold back
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/90 border border-slate-100 p-4 shadow">
              <div className="text-sm font-semibold text-slate-900">Accessibility</div>
              <div className="text-xs text-slate-600 mt-1">All interactions are keyboard-friendly. Use Enter to open/fold and Tab to navigate fields.</div>
            </div>
          </aside>
        </section>
      </div>

      {/* confetti canvas */}
      <ConfettiCanvas trigger={confettiTrigger} />

      {/* ARIA live region */}
      <div ref={liveRef} className="sr-only" aria-live="polite" />

      {/* small styles for envelope geometry */}
      <style>{`
        /* make the "flap" feel like origami by tweaking transform origins */
        button[aria-expanded="true"] { /* open state accessible */
        }
        /* Tiny responsive tweaks */
        @media (max-width: 768px) {
          .md\\:w-\\[420px\\] { width: 360px; }
        }
      `}</style>
    </main>
  );
}
