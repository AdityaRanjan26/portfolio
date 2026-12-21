import type { NextConfig } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";

// When the resume PDF is present, /resume becomes a real HTTP redirect to it.
const resumeFile = "/Aditya-Ranjan-Resume.pdf";
const hasResume = existsSync(join(process.cwd(), "public", resumeFile));

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return hasResume ? [{ source: "/resume", destination: resumeFile, permanent: false }] : [];
  },
};

export default nextConfig;
