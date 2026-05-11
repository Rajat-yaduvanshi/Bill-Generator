import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Hide the floating “N” dev indicator (bottom-left) in `next dev`. */
  devIndicators: false,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
  images: {
    /** Allow `next/image` for static files under `public/images/` (incl. `?v=` cache-bust). */
    localPatterns: [{ pathname: "/images/**" }],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
