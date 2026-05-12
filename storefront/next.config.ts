import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "localhost" },
      { hostname: "*.amazonaws.com" },
    ],
  },
}

export default nextConfig
