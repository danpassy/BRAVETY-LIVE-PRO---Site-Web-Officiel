import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const configDir = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: ["192.168.1.30"],
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: configDir,
  },
};

export default nextConfig;
