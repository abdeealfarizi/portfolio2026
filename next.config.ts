import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingIncludes: {
    "/*": ["content/**/*"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 85],
    localPatterns: [{ pathname: "/posts/**" }, { pathname: "/profile/**" }],
  },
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
