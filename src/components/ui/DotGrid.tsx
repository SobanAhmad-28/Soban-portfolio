"use client";

import { useEffect, useRef } from "react";

// Reactive dot-grid background. Dots near the cursor grow and warm
// towards the site red, easing back as it moves away. Canvas, one
// rAF loop, device-pixel-ratio capped; static under reduced motion
// and on touch (no pointer to follow).
export default function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SPACING = 26;
    const RADIUS = 150;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let base = "#262622";
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };
    const ripples: { x: number; y: number; start: number }[] = [];
    const smooth = { x: -9999, y: -9999 };

    const readBase = () => {
      base =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--dot-grid")
          .trim() || base;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readBase();
      if (reduced || !fine) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let x = SPACING / 2; x < width; x += SPACING) {
        for (let y = SPACING / 2; y < height; y += SPACING) {
          const dx = x - smooth.x;
          const dy = y - smooth.y;
          const dist = Math.hypot(dx, dy) || 1;
          const t = Math.max(0, 1 - dist / RADIUS);
          const ease = t * t * (3 - 2 * t);
          // dots lean away from the cursor, like a soft magnetic field
          const push = ease * 7;
          let px = x + (dx / dist) * push;
          let py = y + (dy / dist) * push;
          let rippleGlow = 0;
          const now = performance.now();
          for (const ripple of ripples) {
            const age = (now - ripple.start) / 900;
            if (age > 1) continue;
            const ring = age * 340;
            const rd = Math.hypot(x - ripple.x, y - ripple.y);
            const band = Math.max(0, 1 - Math.abs(rd - ring) / 46);
            rippleGlow = Math.max(rippleGlow, band * (1 - age));
          }
          const glow = Math.max(ease, rippleGlow);
          const r = 1 + glow * 2.6;
          if (glow > 0.02) {
            ctx.fillStyle = `rgba(255, 77, 61, ${0.25 + glow * 0.75})`;
          } else {
            ctx.fillStyle = base;
          }
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = () => {
      smooth.x += (mouse.x - smooth.x) * 0.12;
      smooth.y += (mouse.y - smooth.y) * 0.12;
      const now = performance.now();
      while (ripples.length && now - ripples[0].start > 950) ripples.shift();
      draw();
      raf = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (smooth.x < -9000) {
        smooth.x = e.clientX;
        smooth.y = e.clientY;
      }
    };
    const click = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, start: performance.now() });
      if (ripples.length > 5) ripples.shift();
    };
    const leave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);
    const themeObserver = new MutationObserver(() => {
      readBase();
      if (reduced || !fine) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    if (!reduced && fine) {
      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", click, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", click);
      document.documentElement.removeEventListener("pointerleave", leave);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
