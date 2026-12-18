import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/vocab", destination: "/luyen-tap/dich", permanent: false },
      { source: "/giao-tiep/cau", destination: "/giao-tiep", permanent: false },
      { source: "/luyen-nghe", destination: "/luyen-tap/nghe", permanent: true },
      { source: "/luyen-nghe/:id", destination: "/luyen-tap/nghe/:id", permanent: true },
    ];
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
