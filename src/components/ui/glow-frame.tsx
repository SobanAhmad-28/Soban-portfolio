"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Gradient ring frame with a cursor-tracking lime glow on the border,
 * matching the Magic Card effect used on the project cards.
 * Pointer position is written straight into CSS variables, so
 * mousemove never triggers a React re-render.
 */
export default function GlowFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    el.style.setProperty("--glow-o", "1");
  };

  const handleLeave = () => {
    ref.current?.style.setProperty("--glow-o", "0");
  };

  const style = {
    "--mx": "-999px",
    "--my": "-999px",
    "--glow-o": "0",
    background:
      "radial-gradient(200px circle at var(--mx) var(--my), rgba(191,255,0,calc(0.95 * var(--glow-o))), rgba(217,255,102,calc(0.8 * var(--glow-o))), transparent 100%), linear-gradient(160deg,#bfff00 0%,rgba(191,255,0,0.15) 45%,rgba(255,255,255,0.25) 100%)",
    transition: "box-shadow 0.4s ease",
  } as CSSProperties;

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={style}
      className={`rounded-3xl p-[3px] shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${className}`}
    >
      <div className="rounded-[21px] overflow-hidden">{children}</div>
    </div>
  );
}
