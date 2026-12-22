"use client";

import { useEffect, useRef, useState } from "react";

// Footer dot-matrix name, researched from TrenTorch footer style:
// 7-row grid filling container width, big letter dots over faint grid
// dots, each dot pulses ink -> red -> ink on a 4s staggered cycle,
// red square full stop. Own name, own glyphs.
const FONT: Record<string, string[]> = {
  S: ["0111", "1000", "1000", "0111", "0001", "0001", "1110"],
  O: ["0110", "1001", "1001", "1001", "1001", "1001", "0110"],
  B: ["1110", "1001", "1001", "1110", "1001", "1001", "1110"],
  A: ["0110", "1001", "1001", "1111", "1001", "1001", "1001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  H: ["1001", "1001", "1001", "1111", "1001", "1001", "1001"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  D: ["1110", "1001", "1001", "1001", "1001", "1001", "1110"],
  " ": ["000", "000", "000", "000", "000", "000", "000"],
};

const NAME = "SOBAN AHMAD";
const ROWS = Array.from({ length: 7 }, (_, r) =>
  NAME.split("")
    .map((ch) => FONT[ch][r] + "0")
    .join("")
);
const COLS = ROWS[0].length;

export default function DotName() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const heatRef = useRef(new Map<string, number>());
  const rafRef = useRef(0);

  const paint = () => {
    const svg = svgRef.current;
    if (!svg) return;
    let alive = false;
    heatRef.current.forEach((heat, key) => {
      const el = svg.querySelector<SVGCircleElement>(`[data-dot="${key}"]`);
      if (!el) return;
      const next = heat * 0.92;
      if (next > 0.03) {
        alive = true;
        heatRef.current.set(key, next);
        el.style.animation = "none";
        el.style.fill = `rgb(${237 + (232 - 237) * next},${234 + (71 - 234) * next},${226 + (60 - 226) * next})`;
        el.setAttribute("r", String(4 + 1.4 * next));
      } else {
        heatRef.current.delete(key);
        el.style.fill = "";
        el.style.animation = "";
        el.setAttribute("r", "4");
      }
    });
    if (alive) rafRef.current = requestAnimationFrame(paint);
  };

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const gx = ((e.clientX - rect.left) / rect.width) * (COLS + 1);
    const gy = ((e.clientY - rect.top) / rect.height) * 7;
    ROWS.forEach((row, y) =>
      row.split("").forEach((v, x) => {
        if (v !== "1") return;
        const d = Math.hypot(x + 0.5 - gx, y + 0.5 - gy);
        if (d < 1.35) {
          const heat = Math.min(1, (1.35 - d) / 1.0);
          const key = `${x}-${y}`;
          heatRef.current.set(key, Math.max(heatRef.current.get(key) ?? 0, heat));
        }
      })
    );
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(paint);
  };
  const cell = 10;
  const w = (COLS + 1) * cell;
  const h = 7 * cell;
  return (
    <div className="select-none" role="img" aria-label="Soban Ahmad.">
      <style>{`
        @keyframes dot-pulse {
          0% { fill: var(--dot-ink); transform: scale(1); }
          12% { fill: var(--dot-accent); transform: scale(1.25); }
          25%, 100% { fill: var(--dot-ink); transform: scale(1); }
        }
        .dot-name {
          --dot-ink: #edeae2;
          --dot-accent: #e8473c;
          --dot-faint: #343433;
        }
        [data-theme="light"] .dot-name {
          --dot-ink: #171820;
          --dot-accent: #d11f1f;
          --dot-faint: #d6d6d7;
        }
        .dot-letter {
          fill: var(--dot-ink);
          transform-box: fill-box;
          transform-origin: center;
          animation: dot-pulse 4s ease-in-out infinite;
        }
        .dot-faint { fill: var(--dot-faint); }
        @media (prefers-reduced-motion: reduce) {
          .dot-letter { animation: none; }
        }
      `}</style>
      <svg
        ref={svgRef}
        onPointerMove={onMove}
        viewBox={`0 0 ${w} ${h}`}
        className="dot-name h-auto w-full"
        aria-hidden="true"
      >
        {ROWS.map((row, y) =>
          row.split("").map((v, x) => {
            const cx = x * cell + cell / 2;
            const cy = y * cell + cell / 2;
            if (v !== "1") {
              return (
                <circle
                  key={`${x}-${y}`}
                  cx={cx}
                  cy={cy}
                  r={1.3}
                  className="dot-faint"
                />
              );
            }
            return (
              <circle
                key={`${x}-${y}`}
                cx={cx}
                cy={cy}
                r={4}
                className={revealed ? "dot-letter" : undefined} data-dot={`${x}-${y}`}
                style={{
                  animationDelay: `${(((x * 31 + y * 17) % 240) / 100).toFixed(2)}s`,
                  transform: revealed ? undefined : "scale(0)",
                  transition: `transform 450ms cubic-bezier(0.23,1,0.32,1) ${(((x * 31 + y * 17) % 100) * 9)}ms`,
                }}
              />
            );
          })
        )}
        <rect
          x={COLS * cell + 1}
          y={6 * cell + 1}
          width={8}
          height={8}
          fill="#e8473c"
        />
      </svg>
    </div>
  );
}
