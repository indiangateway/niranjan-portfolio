import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Some hosts (e.g. Hostinger build sandbox) block the loopback TCP socket Turbopack uses to talk
    // to PostCSS child processes (ECONNREFUSED 127.0.0.1). Worker threads avoid that connection.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
