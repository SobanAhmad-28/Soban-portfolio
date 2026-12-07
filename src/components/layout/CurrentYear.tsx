"use client";

import { useSyncExternalStore } from "react";

// The footer year must resolve on the client: new Date() during prerender
// is an unstable value under Next 16 Cache Components and breaks the
// build. useSyncExternalStore reads the year from the client only; the
// server snapshot is a fixed 2026 so prerendering stays stable (React
// swaps in the client value after hydration — no mismatch warning).
function subscribe() {
  return () => {};
}

export default function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );
  return <>{year}</>;
}
