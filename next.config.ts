import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "microphone=(self), camera=()" },
        ],
      },
    ];
  },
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
