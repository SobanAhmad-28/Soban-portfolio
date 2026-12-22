"use client";

import { useEffect, useRef, useState } from "react";
import { FONT, NAME } from "@/components/ui/dotFont";

// Starting effect researched from TrenTorch: full-screen flat overlay,
// dot-matrix name assembles dot by dot, holds, dissolves, counter
// 000 -> 100, then fades out. Once per session, click to skip.
export default function Intro() {
  const [show, setShow] = useState(false);
  const [count, setCount] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const startRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("soban-intro-shown")) return;
    sessionStorage.setItem("soban-intro-shown", "1");
    setShow(true);
    startRef.current = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = now - startRef.current;
      setCount(Math.min(100, Math.floor((t / 2200) * 100)));
      if (t > 2200) setOpacity(Math.max(0, 1 - (t - 2200) / 350));
      if (t < 2600) raf = requestAnimationFrame(tick);
      else setShow(false);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!show) return null;

  const rows = Array.from({ length: 7 }, (_, r) =>
    NAME.split("")
      .map((ch) => FONT[ch][r] + "0")
      .join("")
  );
  const cols = rows[0].length;
  const cell = 10;
  const t = count / 100;

  return (
    <div
      aria-hidden="true"
      onClick={() => setShow(false)}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-surface"
      style={{ opacity }}
    >
      <div className="w-[min(760px,86vw)]">
        <svg viewBox={`0 0 ${(cols + 1) * cell} ${7 * cell}`} className="h-auto w-full">
          {rows.map((row, y) =>
            row.split("").map((v, x) => {
              const threshold = ((x * 31 + y * 17) % 100) / 100;
              const assembled = t * 2 > threshold;
              const dissolved = t > 0.68 && (t - 0.68) * 3 > threshold;
              if (v !== "1") {
                return (
                  <circle
                    key={`${x}-${y}`}
                    cx={x * cell + 5}
                    cy={y * cell + 5}
                    r={1.3}
                    className="fill-on-surface opacity-15"
                  />
                );
              }
              const scale = assembled && !dissolved ? 1 : 0;
              return (
                <circle
                  key={`${x}-${y}`}
                  cx={x * cell + 5}
                  cy={y * cell + 5}
                  r={4 * scale}
                  className="fill-on-surface"
                  style={{ transition: "r 180ms ease-out" }}
                />
              );
            })
          )}
          <rect x={cols * cell + 1} y={61} width={8} height={8} fill="#e8473c" />
        </svg>
        <div className="mt-6 flex items-end justify-between font-mono text-xs uppercase tracking-[0.18em] text-on-surface-variant">
          <span>Machine Learning · Bhopal</span>
          <span className="tabular-nums">{String(count).padStart(3, "0")}</span>
        </div>
      </div>
    </div>
  );
}
