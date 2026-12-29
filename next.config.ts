import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: { loadPaths: ["src/styles"] },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};

export default nextConfig;
