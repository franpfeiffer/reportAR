import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // Short link for people and the press; the municipal panel stays at /admin.
    return [{ source: "/app", destination: "https://apps.apple.com/ar/app/reportar/id6832008088", permanent: false }];
  },
};

export default nextConfig;
