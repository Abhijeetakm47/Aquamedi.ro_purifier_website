/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.aquamedi.co.in',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'nexuswaterpurifier.com',
        pathname: '/**',
      },
    ],
    unoptimized: true,
  },
};

module.exports = nextConfig;
