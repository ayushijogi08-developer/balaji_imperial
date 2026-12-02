import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["lenis"],
  devIndicators: false,
  allowedDevOrigins: ["localhost:3000", "localhost:3001", "127.0.0.1:3000", "127.0.0.1:3001"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "assets.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
