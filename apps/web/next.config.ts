import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Phone/LAN access in `next dev` — update if your Wi‑Fi IP changes (ipconfig)
  allowedDevOrigins: [
    "192.168.251.133",
    "192.168.1.11",
    "192.168.1.13",
    "10.172.54.133",
    "192.168.137.1",
  ],
  devIndicators: {
    position: "bottom-left",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
        pathname: "/images/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Keep HTML short-lived so Railway redeploys show up quickly
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=60, stale-while-revalidate=300",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
