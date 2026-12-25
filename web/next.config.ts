import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Trace files from this app only, so parent-repo weights and Python code
  // are not pulled into the Vercel server bundle.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
