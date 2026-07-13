import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    domains: ['images.unsplash.com', 'i.pinimg.com', "drive.google.com"],
    qualities: [40, 50, 60, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "openweathermap.org",
      },
    ]
  },
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
