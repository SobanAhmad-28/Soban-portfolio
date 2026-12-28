"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

interface NumberTickerProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  grouped?: boolean;
  className?: string;
}

// Animates a real metric from 0 to its value the first time it scrolls into
// view. With reduced motion it renders the final value with no animation.
export default function NumberTicker({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  grouped = false,
  className = "",
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 60, damping: 20 });
  const text = useTransform(spring, (v) => {
    const formatted = grouped
      ? v.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : v.toFixed(decimals);
    return `${prefix}${formatted}${suffix}`;
  });

  const startedRef = useRef(false);

  useEffect(() => {
    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      motionValue.set(value);
      // Safety net: if the spring stalls (throttled tab, missed frames),
      // settle exactly on the final value instead of staying near 0.
      window.setTimeout(() => spring.jump(value), 2500);
    };

    if (inView) {
      start();
      return;
    }

    // useInView only fires while the element intersects the viewport, so a
    // fast scroll or anchor jump past the metric would leave it stuck at 0.
    // Also start when the element has already been scrolled past.
    const checkPassed = () => {
      const el = ref.current;
      if (!el) return;
      if (el.getBoundingClientRect().top < window.innerHeight - 40) {
        start();
        window.removeEventListener("scroll", checkPassed);
      }
    };
    checkPassed();
    window.addEventListener("scroll", checkPassed, { passive: true });
    return () => window.removeEventListener("scroll", checkPassed);
  }, [inView, value, motionValue, spring]);

  if (reduceMotion) {
    const formatted = grouped
      ? value.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : value.toFixed(decimals);
    return (
      <span ref={ref} className={className}>
        {prefix}
        {formatted}
        {suffix}
      </span>
    );
  }

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}
