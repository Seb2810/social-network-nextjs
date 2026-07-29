import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/articles/:page/:sort/:order',
        destination: '/articles?page=:page&sort=:sort&order=:order',
      },
    ];
  },
};

export default nextConfig;
