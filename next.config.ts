import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const resolvedBasePath =
  process.env.NEXT_PUBLIC_BASE_PATH !== undefined
    ? process.env.NEXT_PUBLIC_BASE_PATH
    : isProd
      ? "/karan-portfolio"
      : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: resolvedBasePath || undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: resolvedBasePath,
  },
  images: {
    unoptimized: true,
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
