import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Ensure Turbopack uses this project directory as the workspace root
    root: "/Users/n3ils/Sites/vip-store",
  } as any,
};

export default nextConfig;
