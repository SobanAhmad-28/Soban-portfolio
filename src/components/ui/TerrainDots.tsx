"use client";

import { useEffect, useRef } from "react";

// Loss-landscape dotted terrain (style researched from TrenTorch,
// own implementation): layered sine ridges filled with square dot
// ticks, alpha decaying with depth, a red trajectory sweeping slowly,
// and a cursor lens that pushes dots into a red ring.
export default function TerrainDots() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let last = 0;
    const pointer = { x: -9999, y: -9999, sx: -9999, sy: -9999, strength: 0, target: 0 };

    const layers = [
      { base: 0.52, amp: 0.3, f: 1.15, alpha: 0.2, phase: 0.6 },
      { base: 0.66, amp: 0.24, f: 1.5, alpha: 0.3, phase: 2.4 },
      { base: 0.79, amp: 0.18, f: 1.9, alpha: 0.4, phase: 4.1 },
      { base: 0.9, amp: 0.12, f: 2.3, alpha: 0.55, phase: 1.2 },
    ];

    const crestY = (layer: (typeof layers)[number], u: number) =>
      h * layer.base -
      h *
        layer.amp *
        (0.55 * Math.sin(2 * Math.PI * layer.f * u + layer.phase) +
          0.3 * Math.sin(2 * Math.PI * 2.1 * layer.f * u + layer.phase * 1.7) +
          0.15 * Math.sin(2 * Math.PI * 3.7 * layer.f * u + layer.phase * 2.3));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const dark = document.documentElement.dataset.theme !== "light";
      const ink = dark ? "245,242,236" : "23,24,28";
      const colStep = w < 640 ? 9 : 7;
      const frontX = w * (0.5 + 0.55 * Math.sin((2 * Math.PI * time) / 110000));

      for (const layer of layers) {
        for (let x = 0; x < w; x += colStep) {
          const top = crestY(layer, x / w);
          const crestTint =
            0.55 * Math.exp(-Math.pow((x - frontX) / 260, 2));
          for (let y = top; y < h; y += 5.5) {
            const depth = y - top;
            const bottomFade = 0.12 + 0.88 * Math.min(1, (h - y) / 28);
            let alpha = layer.alpha * Math.exp(-depth / 70) * bottomFade;
            if (alpha < 0.015) continue;
            let px = x;
            let py = y;
            let redMix = depth < 21 ? crestTint * (1 - depth / 21) : 0;

            if (pointer.strength > 0.01) {
              const dx = x - pointer.sx;
              const dy = y - pointer.sy;
              const d = Math.hypot(dx, dy);
              if (d < 125 && d > 0.1) {
                const push = 34 * Math.sin((Math.PI * d) / 125) * pointer.strength;
                px += (dx / d) * push;
                py += (dy / d) * push;
                redMix = Math.max(
                  redMix,
                  0.75 * Math.exp(-(d * d) / (2 * 70 * 70)) * pointer.strength
                );
                alpha = Math.min(0.85, alpha + 0.3 * pointer.strength * (1 - d / 125));
              }
            }

            if (redMix > 0.04) {
              ctx.fillStyle = `rgba(255,77,61,${alpha * (0.4 + redMix)})`;
            } else {
              ctx.fillStyle = `rgba(${ink},${alpha})`;
            }
            ctx.fillRect(px, py, 1.4, 2.2);
          }
        }
      }

      // red trajectory: bezier-ish path of squares, red behind sweep
      const pts: [number, number][] = [
        [0, 0.42],
        [0.38, 0.86],
        [0.62, 0.82],
        [0.85, 0.55],
        [1, 0.68],
      ];
      for (let x = 0; x <= w; x += 21) {
        const u = x / w;
        let y = h * 0.68;
        for (let i = 0; i < pts.length - 1; i++) {
          if (u >= pts[i][0] && u <= pts[i + 1][0]) {
            const t = (u - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
            const smooth = t * t * (3 - 2 * t);
            y = h * (pts[i][1] + (pts[i + 1][1] - pts[i][1]) * smooth);
            break;
          }
        }
        ctx.fillStyle =
          x < frontX ? "rgba(255,77,61,0.9)" : `rgba(${ink},0.55)`;
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
      }

      // two red square markers with fading spikes
      for (const mx of [0.04, 0.815]) {
        const x = w * mx;
        const y = crestY(layers[1], mx);
        const grad = ctx.createLinearGradient(x, y - 64, x, y);
        grad.addColorStop(0, "rgba(255,77,61,0)");
        grad.addColorStop(1, "rgba(255,77,61,0.55)");
        ctx.fillStyle = grad;
        ctx.fillRect(x, y - 64, 1, 64);
        ctx.fillStyle = "rgba(255,77,61,0.95)";
        ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
      }
    };

    const loop = (time: number) => {
      if (time - last > 33) {
        last = time;
        pointer.sx += (pointer.x - pointer.sx) * 0.12;
        pointer.sy += (pointer.y - pointer.sy) * 0.12;
        pointer.strength += (pointer.target - pointer.strength) * 0.08;
        draw(time);
      }
      raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (pointer.sx < -9000) {
        pointer.sx = pointer.x;
        pointer.sy = pointer.y;
      }
      pointer.target =
        pointer.y > -160 && pointer.y < rect.height ? 1 : 0;
    };
    const leave = () => {
      pointer.target = 0;
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduced) {
      raf = requestAnimationFrame(loop);
      if (fine) {
        window.addEventListener("pointermove", move, { passive: true });
        document.documentElement.addEventListener("pointerleave", leave);
      }
    }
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
      className="pointer-events-none relative left-1/2 mt-10 h-[180px] w-screen -translate-x-1/2 overflow-hidden border-b border-outline-variant lg:h-[260px]"
    >
      <canvas ref={ref} className="h-full w-full" />
      <span className="absolute right-[8%] top-[6%] hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-on-surface-variant opacity-60 lg:flex">
        <span className="inline-block h-1 w-1 bg-primary" />
        loss landscape
      </span>
      <span className="font-serif-accent absolute right-[16%] top-[30%] hidden text-[13px] text-on-surface-variant opacity-50 lg:block">
        ŷ = σ(w·x + b)
      </span>
      {[12.5, 37.5, 62.5, 87.5].map((x) => (
        <span key={x} className="absolute top-0 h-full w-px bg-on-surface opacity-[0.06]" style={{ left: `${x}%` }} />
      ))}
      {[33, 66].map((y) => (
        <span key={y} className="absolute left-0 h-px w-full bg-on-surface opacity-[0.04]" style={{ top: `${y}%` }} />
      ))}
      <span className="font-serif-accent absolute left-[62%] top-[34%] hidden text-[13px] text-on-surface-variant opacity-60 lg:block">
        ∂L/∂θ
      </span>
      <span className="absolute bottom-[16%] left-[46%] hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-primary opacity-80 lg:flex">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
        θ* · min L
      </span>
      <span className="font-serif-accent absolute bottom-[10%] left-[5%] hidden items-center gap-2 text-sm text-on-surface-variant opacity-60 lg:flex">
        <span className="inline-block h-1 w-1 bg-primary" />
        L(θ) = −Σ y log ŷ
      </span>
    </div>
  );
}
