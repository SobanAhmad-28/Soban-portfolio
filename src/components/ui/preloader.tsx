"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion } from "motion/react";

const STORAGE_KEY = "soban-preloader-shown";
const COUNT_DURATION = 1.1;

// Hand-built preloader: counter 0 -> 100, then a curtain lift into the hero.
// Shows once per session; skipped entirely on reduced motion or repeat
// visits. Dispatches a "preloader-done" window event so the hero reveal can
// start with no hard cut. Rendered only after mount, so visitors without JS
// never see a blocking overlay.
export default function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    setMounted(true);

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Storage unavailable — the preloader simply shows again next visit.
      }
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("preloader-done"));
      setGone(true);
    };

    let controls: ReturnType<typeof animate> | null = null;
    let liftTimer: ReturnType<typeof setTimeout> | null = null;
    let safetyTimer: ReturnType<typeof setTimeout> | null = null;

    let skip = false;
    try {
      skip =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      skip = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    if (skip) {
      finish();
      return;
    }

    document.body.style.overflow = "hidden";
    controls = animate(0, 100, {
      duration: COUNT_DURATION,
      ease: [0.22, 0.61, 0.36, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setLeaving(true);
        liftTimer = setTimeout(finish, 550);
      },
    });
    // Safety: never trap the visitor behind the overlay.
    safetyTimer = setTimeout(finish, 3500);

    return () => {
      controls?.stop();
      if (liftTimer) clearTimeout(liftTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!mounted || gone) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-surface"
      initial={{ y: "0%" }}
      animate={{ y: leaving ? "-100%" : "0%" }}
      transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
      aria-hidden="true"
    >
      <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-on-surface">
        Soban Ahmad
      </p>
      <p className="font-mono text-xs text-primary mt-3">
        Machine Learning · Data Science
      </p>
      <div className="w-48 h-px bg-outline-variant/40 mt-8 overflow-hidden">
        <div
          className="h-full bg-primary"
          style={{ width: `${count}%` }}
        />
      </div>
      <p className="font-mono text-xs text-on-surface-variant mt-3 tabular-nums">
        {count}%
      </p>
    </motion.div>
  );
}
