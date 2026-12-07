// Loading skeleton for route transitions: matches the hero layout (photo
// block + text lines at the same heights) so there is no layout shift, and
// stays on-brand — no full-screen spinner. The pulse is disabled under
// prefers-reduced-motion via motion-safe:.
export default function Loading() {
  return (
    <div className="mx-auto max-w-[1120px] px-4 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-20">
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 md:gap-14 items-start">
        <div className="rounded-t-full rounded-b-3xl bg-surface-container-low motion-safe:animate-pulse max-w-[300px] h-[380px]" />
        <div>
          <div className="h-12 sm:h-14 w-3/4 bg-surface-container-low motion-safe:animate-pulse rounded mb-4" />
          <div className="h-5 w-40 bg-surface-container-low motion-safe:animate-pulse rounded-full mb-4" />
          <div className="h-5 w-full max-w-[46ch] bg-surface-container-low motion-safe:animate-pulse rounded mb-2" />
          <div className="h-5 w-2/3 max-w-[46ch] bg-surface-container-low motion-safe:animate-pulse rounded mb-6" />
          <div className="flex gap-3">
            <div className="h-10 w-28 bg-surface-container-low motion-safe:animate-pulse rounded-lg" />
            <div className="h-10 w-24 bg-surface-container-low motion-safe:animate-pulse rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
}
