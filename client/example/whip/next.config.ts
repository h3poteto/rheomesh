import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
