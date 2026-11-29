import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No Next.js dev badge in the corner of local previews (it never shows on the live site).
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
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
