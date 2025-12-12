import React, { useEffect, useRef, useState } from "react";


const INDUSTRIES = [
  {
    id: "retail",
    title: "Retail",
    short: "Customer analytics & forecasting",
    desc:
      "Customer analytics, personalization and demand forecasting to improve conversion and margins. We build recommender systems and demand forecasting pipelines to increase revenue and reduce waste.",
    url: "https://example.com/retail",
    color: [99, 102, 241], // indigo
  },
  {
    id: "shipping",
    title: "Shipping",
    short: "Route optimization & telematics",
    desc:
      "Route optimization, predictive maintenance and telematics analytics to reduce delays and costs. We integrate sensor telemetry for predictive alerts and scheduling.",
    url: "https://example.com/shipping",
    color: [16, 185, 129], // green
  },
  {
    id: "media",
    title: "Media & Entertainment",
    short: "Audience insights & recommendations",
    desc:
      "Audience insights, content performance and recommendation systems to boost engagement. We design A/B testing, personalization layers and content pipelines.",
    url: "https://example.com/media",
    color: [244, 63, 94], // pink
  },
  {
    id: "logistics",
    title: "Logistics",
    short: "Tracking & supply chain resiliency",
    desc:
      "Real-time tracking, inventory forecasting and supply chain analytics for resilience. We build end-to-end visibility and inventory intelligence.",
    url: "https://example.com/logistics",
    color: [250, 204, 21], // yellow
  },
];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/* ---------------- ParticleCanvas (unchanged) ---------------- */
function ParticleCanvas({ intensity = 0.6 }) {
  const ref = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const DPR = window.devicePixelRatio || 1;
    let width = (canvas.width = canvas.offsetWidth * DPR);
    let height = (canvas.height = canvas.offsetHeight * DPR);

    const PARTICLE_COUNT = Math.max(12, Math.floor(18 * intensity));
    const particles = Array.from({ length: PARTICLE_COUNT }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: (2 + Math.random() * 6) * DPR * (0.8 + intensity * 0.4),
      vx: (Math.random() - 0.5) * 0.2 * DPR,
      vy: (Math.random() - 0.5) * 0.2 * DPR,
      alpha: 0.06 + Math.random() * 0.12 * intensity,
    }));

    function resize() {
      width = canvas.width = canvas.offsetWidth * DPR;
      height = canvas.height = canvas.offsetHeight * DPR;
    }
    window.addEventListener("resize", resize);

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -p.r) p.x = width + p.r;
        if (p.x > width + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = height + p.r;
        if (p.y > height + p.r) p.y = -p.r;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grad.addColorStop(0, `rgba(99,102,241, ${Math.min(0.12, p.alpha * 1.2)})`);
        grad.addColorStop(0.6, `rgba(99,102,241, ${p.alpha * 0.4})`);
        grad.addColorStop(1, `rgba(99,102,241, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    }
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [intensity]);

  return <canvas ref={ref} className="w-full h-[420px] md:h-[520px] rounded-2xl" />;
}

/* ---------------- ConstellationCanvas: uses INDUSTRIES colors ---------------- */
function ConstellationCanvas({ nodesData = INDUSTRIES, onNodeHover }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, down: false });
  const rafRef = useRef(null);
  const sizeRef = useRef({ w: 960, h: 520 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rect = canvas.getBoundingClientRect();
    const DPR = window.devicePixelRatio || 1;

    function resize() {
      rect = canvas.getBoundingClientRect();
      sizeRef.current = { w: rect.width, h: rect.height };
      canvas.width = Math.round(rect.width * DPR);
      canvas.height = Math.round(rect.height * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    const center = { x: rect.width / 2, y: rect.height / 2 };
    particlesRef.current = nodesData.map((d, i) => {
      const angle = (i / nodesData.length) * Math.PI * 2;
      const radius = Math.min(rect.width, rect.height) * 0.26 + (i % 2) * 18;
      const x = center.x + Math.cos(angle) * radius + (Math.random() - 0.5) * 40;
      const y = center.y + Math.sin(angle) * radius + (Math.random() - 0.5) * 30;
      return {
        id: d.id,
        title: d.title,
        color: d.color,
        x,
        y,
        tx: x,
        ty: y,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        r: 12 + Math.random() * 6,
        baseR: 14,
        jitter: Math.random() * 0.6 + 0.2,
        index: i,
      };
    });

    const links = [];
    for (let i = 0; i < particlesRef.current.length; i++) {
      const a = particlesRef.current[i];
      const b = particlesRef.current[(i + 1) % particlesRef.current.length];
      links.push([a, b]);
      if (particlesRef.current.length > 3) {
        const c = particlesRef.current[(i + 2) % particlesRef.current.length];
        links.push([a, c]);
      }
    }

    let last = performance.now();
    function frame(now) {
      const dt = Math.min(40, now - last) / 1000;
      last = now;
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);

      // subtle background
      const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.08, w / 2, h / 2, Math.max(w, h) * 0.9);
      g.addColorStop(0, "rgba(255,255,255,0.98)");
      g.addColorStop(1, "rgba(250,250,252,1)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // mouse parallax center shift
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const centerShiftX = (mx - w / 2) * 0.02;
      const centerShiftY = (my - h / 2) * 0.02;

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];

        p.vx += (Math.sin((now / 800) * (i + 1) * 0.7) * 0.2 - p.vx) * 0.02;
        p.vy += (Math.cos((now / 900) * (i + 2) * 0.6) * 0.16 - p.vy) * 0.02;

        p.tx = (w / 2 + Math.cos((i / particlesRef.current.length) * Math.PI * 2) * (Math.min(w, h) * 0.26)) + centerShiftX * (0.5 + i * 0.08);
        p.ty = (h / 2 + Math.sin((i / particlesRef.current.length) * Math.PI * 2) * (Math.min(w, h) * 0.26)) + centerShiftY * (0.5 + i * 0.06);

        // drag pull
        if (mouseRef.current.down && Math.hypot(p.x - mx, p.y - my) < 140) {
          p.tx = mx;
          p.ty = my;
        }

        // repulsion near mouse
        const dx = p.x - mx;
        const dy = p.y - my;
        const d2 = Math.sqrt(dx * dx + dy * dy);
        if (d2 < 100) {
          const repel = (100 - d2) / 100;
          p.vx += (dx / (d2 + 0.1)) * 0.6 * repel;
          p.vy += (dy / (d2 + 0.1)) * 0.6 * repel;
        }

        p.vx += (p.tx - p.x) * (0.08 + p.jitter * 0.01);
        p.vy += (p.ty - p.y) * (0.08 + p.jitter * 0.01);
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.x += p.vx * (70 * dt);
        p.y += p.vy * (70 * dt);
        p.r = p.baseR + Math.sin(now / 400 + i) * (2 + p.jitter);
      }

      // links
      ctx.lineWidth = 1.2;
      for (let k = 0; k < links.length; k++) {
        const [a, b] = links[k];
        const d = dist(a, b);
        const alpha = clamp(1 - d / (Math.min(w, h) * 0.8), 0.05, 0.22);
        const g2 = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        const cA = `rgba(${a.color.join(",")},${alpha})`;
        const cB = `rgba(${b.color.join(",")},${alpha})`;
        g2.addColorStop(0, cA);
        g2.addColorStop(1, cB);
        ctx.strokeStyle = g2;
        ctx.beginPath();
        const mxp = (a.x + b.x) / 2 + (Math.sin((now / 1100) + k) * 12);
        const myp = (a.y + b.y) / 2 + (Math.cos((now / 900) + k) * 8);
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mxp, myp, b.x, b.y);
        ctx.stroke();
      }

      // nodes
      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];

        const colorStr = `rgba(${p.color.join(",")},`;
        const g3 = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        g3.addColorStop(0, `${colorStr}0.18)`);
        g3.addColorStop(0.6, `${colorStr}0.06)`);
        g3.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `${colorStr}1)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(6, p.r * 0.5), 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255,255,255,0.12)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.05, 0, Math.PI * 2);
        ctx.stroke();
      }

      // find closest to mouse for hover callback
      if (typeof onNodeHover === "function") {
        let best = null;
        let bestD = Infinity;
        for (let p of particlesRef.current) {
          const d0 = Math.hypot(p.x - mouseRef.current.x, p.y - mouseRef.current.y);
          if (d0 < bestD) {
            bestD = d0;
            best = p;
          }
        }
        if (best && bestD < 80) onNodeHover(best.index);
        else onNodeHover(null);
      }

      rafRef.current = requestAnimationFrame(frame);
    }

    rafRef.current = requestAnimationFrame(frame);

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - r.left;
      mouseRef.current.y = e.clientY - r.top;
    }
    function onDown() {
      mouseRef.current.down = true;
    }
    function onUp() {
      mouseRef.current.down = false;
    }
    function onLeave() {
      if (typeof onNodeHover === "function") onNodeHover(null);
    }

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    canvas.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [nodesData, onNodeHover]);

  return <canvas ref={canvasRef} className="w-full h-[420px] md:h-[520px] rounded-2xl" />;
}

/* ---------------- NodeOverlay: positions labels above nodes ---------------- */
function NodeOverlay({ nodes, focusedIndex, hoverIndex, onSelect, onFocus }) {
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    const el = document.querySelector("#industries .relative > canvas");
    const rect = el ? el.getBoundingClientRect() : { width: 960, height: 520 };
    const w = rect.width;
    const h = rect.height;
    const center = { x: w / 2, y: h / 2 };

    const newPos = nodes.map((n, i) => {
      const angle = (i / nodes.length) * Math.PI * 2;
      const radius = Math.min(w, h) * 0.26 + (i % 2) * 18;
      const x = center.x + Math.cos(angle) * radius;
      const y = center.y + Math.sin(angle) * radius;
      return { x, y };
    });
    setPositions(newPos);
  }, [nodes]);

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" aria-hidden>
      {/* connecting invisible interactive elements (buttons) */}
      {positions.map((p, i) => {
        const left = p.x;
        const top = p.y;
        const isFocused = i === focusedIndex;
        const isHover = i === hoverIndex;
        return (
          <g key={"n-" + i}>
            {/* clickable hotspot (transparent) */}
            <foreignObject
              x={left - 36}
              y={top - 36}
              width={72}
              height={72}
              style={{ overflow: "visible", pointerEvents: "auto" }}
            >
              <div className="flex items-center justify-center">
                <button
                  onClick={() => onSelect(i)}
                  onMouseEnter={() => onFocus(i)}
                  onFocus={() => onFocus(i)}
                  className="w-12 h-12 rounded-full flex items-center justify-center focus:ring-2 focus:ring-indigo-200 transition-transform"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    transform: `scale(${isFocused ? 1.12 : isHover ? 1.06 : 1})`,
                    pointerEvents: "auto",
                    border: "none",
                    boxShadow: "0 8px 20px rgba(2,6,23,0.06)",
                  }}
                  aria-label={`Open ${nodes[i].title}`}
                >
                  <span style={{ width: 12, height: 12, borderRadius: 6, background: `rgb(${nodes[i].color.join(",")})` }} />
                </button>
              </div>
            </foreignObject>

            {/* label above node (avoids overlap) */}
            <text
              x={left}
              y={top - 28}
              textAnchor="middle"
              className="select-none"
              style={{
                fontSize: 13,
                fill: isFocused ? "rgba(15,23,42,0.95)" : "rgba(99,102,241,0.88)",
                fontWeight: 600,
                pointerEvents: "none",
                transform: "translateY(-2px)",
              }}
            >
              {nodes[i].title}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------- Main Component ---------------- */
export default function Industries() {
  const [hoverIndex, setHoverIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(1);
  const [openIndex, setOpenIndex] = useState(null);
  const detailRef = useRef(null);
  const [ariaLive, setAriaLive] = useState("");

  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowLeft") setFocusedIndex((s) => (s - 1 + INDUSTRIES.length) % INDUSTRIES.length);
      if (e.key === "ArrowRight") setFocusedIndex((s) => (s + 1) % INDUSTRIES.length);
      if ((e.key === "Enter" || e.key === " ") && openIndex == null) setOpenIndex(focusedIndex);
      if (e.key === "Escape") setOpenIndex(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusedIndex, openIndex]);

  useEffect(() => {
    if (hoverIndex != null) setAriaLive(`${INDUSTRIES[hoverIndex].title} hovered`);
  }, [hoverIndex]);

  useEffect(() => {
    if (openIndex != null && detailRef.current) {
      detailRef.current.focus();
    }
  }, [openIndex]);

  return (
    <section id="industries" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">Industries Constellation Explorer</h1>
          <p className="text-slate-600 mt-1 max-w-2xl">
            Explore industry clusters hover to preview, click to lock focus and read details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: constellation */}
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-56 h-56 rounded-full border border-slate-100/30" />
              </div>

              <div className="relative rounded-2xl overflow-hidden" role="img" aria-label="Industry constellation map" tabIndex={0}>
                <div className="absolute inset-0 -z-10">
                  <ParticleCanvas intensity={0.75} />
                </div>

                <ConstellationCanvas nodesData={INDUSTRIES} onNodeHover={(i) => setHoverIndex(i)} />

                <NodeOverlay
                  nodes={INDUSTRIES}
                  focusedIndex={openIndex != null ? openIndex : focusedIndex}
                  hoverIndex={hoverIndex}
                  onSelect={(i) => {
                    setFocusedIndex(i);
                    setOpenIndex(i);
                  }}
                  onFocus={(i) => setFocusedIndex(i)}
                />
              </div>

              <div className="mt-6 flex items-center gap-3 justify-center">
                <button
                  onClick={() => setFocusedIndex((s) => (s - 1 + INDUSTRIES.length) % INDUSTRIES.length)}
                  className="w-10 h-10 rounded-md border border-slate-100 bg-white shadow hover:bg-slate-50"
                  aria-label="Previous"
                >
                  ←
                </button>

                <div className="flex gap-2">
                  {INDUSTRIES.map((_, i) => (
                    <button
                      key={"dot-" + i}
                      onClick={() => setFocusedIndex(i)}
                      className={`w-3 h-3 rounded-full ${i === focusedIndex ? "bg-indigo-600" : "bg-slate-200"}`}
                      aria-label={`Select ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setFocusedIndex((s) => (s + 1) % INDUSTRIES.length)}
                  className="w-10 h-10 rounded-md border border-slate-100 bg-white shadow hover:bg-slate-50"
                  aria-label="Next"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {/* Right: detail panel */}
          <div className="w-full">
            <div ref={detailRef} tabIndex={-1} className="sticky top-28">
              <div className="rounded-3xl bg-white/92 border border-slate-100 p-6 shadow-2xl backdrop-blur-md">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900">
                      {openIndex != null ? INDUSTRIES[openIndex].title : INDUSTRIES[focusedIndex].title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {openIndex != null ? INDUSTRIES[openIndex].short : INDUSTRIES[focusedIndex].short}
                    </p>
                  </div>

                  <div className="hidden md:flex items-center">
                    <div className="text-xs px-3 py-1 rounded-md bg-indigo-50 text-indigo-700">Interactive</div>
                  </div>
                </div>

                <p className="mt-4 text-slate-600 leading-relaxed">
                  {openIndex != null ? INDUSTRIES[openIndex].desc : INDUSTRIES[focusedIndex].desc}
                </p>

                <div className="mt-6 flex gap-3 items-center">
                  {/* removed Learn more and Open/Close buttons as requested */}
                  <div className="ml-auto text-xs text-slate-400">Explore nodes on the left</div>
                </div>
              </div>

              <div className="mt-3 text-xs text-slate-400">
                Tip: hover the map, click a node to lock focus, use ← / → to switch nodes.
              </div>
            </div>
          </div>
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true" />
      </div>

      <style>{`
        button:focus { box-shadow: 0 8px 24px rgba(99,102,241,0.12); border-radius: 8px; }
        @media (max-width: 1024px) { canvas { height: 360px !important; } }
      `}</style>
    </section>
  );
}
