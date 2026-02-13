import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d1okaosfjqp6sh.cloudfront.net",
      },
    ],
  },
};

export default nextConfig;
