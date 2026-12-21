"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Download } from "lucide-react";

// Mobile-only sticky Contact / Resume bar in the thumb zone. Hides when
// the contact section or footer is on screen so it never covers the form.
export default function MobileCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = [
      document.getElementById("contact"),
      document.querySelector("footer"),
    ] as (Element | null)[];
    const observed = targets.filter((el): el is Element => Boolean(el));
    if (!observed.length) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setHidden(visible.size > 0);
      },
      { rootMargin: "-10% 0px -10% 0px" }
    );
    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full border border-outline-variant bg-surface-container-lowest/95 p-2 shadow-lg backdrop-blur transition-all duration-300 md:hidden ${
        hidden ? "pointer-events-none translate-y-24 opacity-0" : ""
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href="/#contact"
        className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-on-surface px-4 text-sm font-semibold text-surface"
      >
        Contact
        <ArrowRight className="h-4 w-4" />
      </a>
      <a
        href="/Soban_Ahmad_Resume_Dec2026.pdf"
        download
        className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-outline px-4 text-sm font-medium text-on-surface"
      >
        Resume
        <Download className="h-4 w-4" />
      </a>
    </div>
  );
}
