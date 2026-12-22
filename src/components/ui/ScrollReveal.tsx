"use client";

import { useEffect } from "react";

// Scroll reveal: headings, cards and rows rise + fade in as they enter
// the viewport, once. Fail-open: elements start visible in HTML, JS
// adds the hidden state only for elements below the fold.
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main section h2, main section article, main section details, main section li, footer .dot-name"
      )
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
            el.classList.add("reveal-in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add("reveal");
        io.observe(el);
      }
    });
    return () => io.disconnect();
  }, []);
  return null;
}
