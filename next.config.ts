import type { NextConfig } from "next";

// GitHub Pages uses /portfolio before the custom domain is connected.
const config: NextConfig = process.env.PAGES_BASE_PATH === undefined
  ? {}
  : { output: "export", basePath: process.env.PAGES_BASE_PATH };

export default config;
