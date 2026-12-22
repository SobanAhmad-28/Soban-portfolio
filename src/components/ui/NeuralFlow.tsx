"use client";

import { useEffect, useRef } from "react";

// Motion-graphic band relevant to Soban's work: customer data points
// flow through a small neural network into a churn prediction.
// Pulses travel the connections; output node breathes red.
export default function NeuralFlow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;

    const layers = [5, 7, 7, 3, 1];
    const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999, s: 0, target: 0 };
    const R = 150;
    const field = (x: number, y: number) => {
      const dx = x - pointer.sx;
      const dy = y - pointer.sy;
      const d = Math.hypot(dx, dy) || 1;
      const wgt = d < R ? Math.pow(1 - d / R, 2) * pointer.s : 0;
      return { dx, dy, d, w: wgt };
    };
    const nodes: { x: number; y: number; layer: number }[] = [];

    const layout = () => {
      nodes.length = 0;
      layers.forEach((count, li) => {
        const x = w * (0.14 + li * 0.18);
        for (let i = 0; i < count; i++) {
          const y = h * (0.5 + (i - (count - 1) / 2) * 0.13);
          nodes.push({ x, y, layer: li });
        }
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout();
      if (reduced) draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const dark = document.documentElement.dataset.theme !== "light";
      const ink = dark ? "237,234,226" : "23,24,32";

      pointer.sx += (pointer.x - pointer.sx) * 0.18;
      pointer.sy += (pointer.y - pointer.sy) * 0.18;
      pointer.s += (pointer.target - pointer.s) * 0.1;
      const pos = nodes.map((n) => {
        const f = field(n.x, n.y);
        const push = n.layer === layers.length - 1 ? 0 : 14 * f.w;
        return { x: n.x + (f.dx / f.d) * push, y: n.y + (f.dy / f.d) * push, w: f.w };
      });
      let lit = -1;
      let litD = 90;
      nodes.forEach((n, i) => {
        const d = Math.hypot(n.x - pointer.sx, n.y - pointer.sy);
        if (pointer.s > 0.3 && d < litD) { litD = d; lit = i; }
      });
      // connections + travelling pulses
      nodes.forEach((a, ai) => {
        nodes.forEach((b, bi) => {
          if (b.layer !== a.layer + 1) return;
          const pa = pos[ai];
          const pb = pos[bi];
          const litPath = ai === lit;
          ctx.strokeStyle = litPath
            ? "rgba(255,77,61,0.85)"
            : `rgba(${ink},${0.1 + 0.4 * Math.max(pa.w, pb.w)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();
          const seed = (a.y * 3 + b.y * 7 + a.layer * 31) % 100;
          const t = ((time * 0.00012 + seed / 100) % 1 + 1) % 1;
          const px = pa.x + (pb.x - pa.x) * t;
          const py = pa.y + (pb.y - pa.y) * t;
          ctx.fillStyle = "rgba(255,77,61,0.85)";
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      // incoming data dots on the left
      for (let i = 0; i < 26; i++) {
        const seed = (i * 37) % 100;
        const t = ((time * 0.00009 + seed / 100) % 1 + 1) % 1;
        const x = w * 0.02 + t * w * 0.1;
        const y = h * (0.18 + ((i * 53) % 64) / 100);
        const f = field(x, y);
        const rx = x + (f.dx / f.d) * 34 * f.w;
        const ry = y + (f.dy / f.d) * 34 * f.w;
        ctx.fillStyle =
          f.w > 0.05
            ? `rgba(255,77,61,${0.3 + f.w * 0.7})`
            : `rgba(${ink},${0.15 + t * 0.4})`;
        ctx.beginPath();
        ctx.arc(rx, ry, 1.6 + f.w * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // nodes
      nodes.forEach((n, ni) => {
        const isOut = n.layer === layers.length - 1;
        const pp = pos[ni];
        const pulse = 1 + Math.sin(time * 0.003 + n.y * 0.05) * 0.15;
        ctx.fillStyle =
          isOut || ni === lit
            ? "rgba(255,77,61,0.95)"
            : `rgba(${ink},${0.75})`;
        ctx.beginPath();
        ctx.arc(pp.x, pp.y, (isOut ? 7 : ni === lit ? 5 : 3.4) * pulse, 0, Math.PI * 2);
        ctx.fill();
        if (isOut) {
          ctx.strokeStyle = "rgba(255,77,61,0.35)";
          ctx.beginPath();
          ctx.arc(pp.x, pp.y, 16 + Math.sin(time * 0.003) * 4 + pointer.s * 14, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const zoom = rect.width / canvas.clientWidth || 1;
      pointer.x = (e.clientX - rect.left) / zoom;
      pointer.y = (e.clientY - rect.top) / zoom;
      if (pointer.sx < -9000) { pointer.sx = pointer.x; pointer.sy = pointer.y; }
      pointer.target = pointer.y > -120 && pointer.y < canvas.clientHeight + 40 ? 1 : 0;
    };
    const leave = () => { pointer.target = 0; };
    resize();
    window.addEventListener("resize", resize);
    if (!reduced && window.matchMedia("(pointer: fine)").matches) {
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
    }
    if (!reduced) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative left-1/2 mt-10 h-[190px] w-screen -translate-x-1/2 overflow-hidden border-b border-outline-variant lg:h-[240px]"
    >
      <canvas ref={ref} className="h-full w-full" />
      <span className="absolute left-[4%] top-[10%] font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant opacity-70">
        7,043 customers
      </span>
      <span className="absolute left-[44%] top-[10%] hidden font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant opacity-70 lg:block">
        model · threshold 0.35
      </span>
      <span className="absolute right-[5%] top-[10%] text-right font-mono text-[10px] uppercase tracking-[0.16em] text-primary">
        churn risk → 77.64%
      </span>
      <span className="font-serif-accent absolute bottom-[8%] left-[5%] hidden text-sm text-on-surface-variant opacity-60 lg:block">
        data in, decision out
      </span>
    </div>
  );
}
