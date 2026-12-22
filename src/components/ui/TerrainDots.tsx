"use client";

import { useEffect, useRef } from "react";

// TrenTorch-style dotted terrain: rows of dots following layered sine
// hills along the hero bottom, a few red, slowly breathing. Canvas,
// reduced-motion static.
export default function TerrainDots() {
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

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
      const rows = 26;
      for (let row = 0; row < rows; row++) {
        const depth = row / rows;
        const baseY = h * 0.25 + depth * h * 0.75;
        const amp = 14 + depth * 46;
        for (let x = 0; x < w; x += 14) {
          const nx = x / w;
          const y =
            baseY +
            Math.sin(nx * 5.2 + depth * 3.1 + time * 0.00035) * amp * 0.55 +
            Math.sin(nx * 11.7 - depth * 5.4) * amp * 0.28 -
            Math.exp(-Math.pow(nx - 0.72, 2) / 0.012) * (1 - depth) * 90;
          if (y < 0 || y > h) continue;
          const isRed = (x * 7 + row * 13) % 89 < 3;
          const alpha = 0.12 + depth * 0.55;
          ctx.fillStyle = isRed
            ? `rgba(255, 77, 61, ${alpha + 0.25})`
            : dark
              ? `rgba(245, 242, 236, ${alpha * 0.5})`
              : `rgba(22, 21, 19, ${alpha * 0.45})`;
          ctx.beginPath();
          ctx.arc(x, y, 1 + depth * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduced) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[340px] overflow-hidden">
      <canvas ref={ref} className="h-full w-full" />
      <span className="font-serif-accent absolute right-[12%] top-[16%] hidden text-lg text-on-surface-variant opacity-70 lg:block">
        ŷ = σ(w·x + b)
      </span>
      <span className="font-serif-accent absolute left-[6%] top-[38%] hidden text-base text-on-surface-variant opacity-50 lg:block">
        L(θ) = −Σ y log ŷ
      </span>
    </div>
  );
}
