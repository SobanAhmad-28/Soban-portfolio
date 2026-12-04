import type { NextConfig } from "next";

// Static export for GitHub Pages (SobanAhmad-28.github.io).
// Enabled ONLY when NEXT_EXPORT=true, which is set by the GitHub
// Actions deploy workflow. Vercel never sets this variable, so the
// Vercel build keeps the current server + Cache Components setup
// exactly as before. In export mode Cache Components / PPR must be
// off (Next 16 errors: PPR cannot be enabled in export mode).
const isExport = process.env.NEXT_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(isExport
    ? {
        output: "export",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
