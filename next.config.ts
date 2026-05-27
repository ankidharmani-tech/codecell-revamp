import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow local network IP for WebSockets / HMR
  serverExternalPackages: [],
};

// @ts-ignore
nextConfig.allowedDevOrigins = ["192.168.29.143", "localhost", "127.0.0.1"];

export default nextConfig;
