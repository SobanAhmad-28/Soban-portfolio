"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

// Small client leaf for the footer email row: copies the address to the
// clipboard and briefly confirms. Kept in its own file so the footer
// itself stays a Server Component and the client boundary stays small.
export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Email address copied" : "Copy email address"}
      className="inline-flex w-[100px] shrink-0 items-center justify-center gap-2 px-3 py-3 min-h-[44px] rounded-lg border border-outline-variant/60 text-on-surface-variant hover:text-primary hover:border-primary transition-[color,border-color,transform] duration-[160ms] active:scale-[0.98] text-sm font-medium"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
