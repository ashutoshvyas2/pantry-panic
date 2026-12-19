/** @type {import('next').NextConfig} */
const isGhPages = process.env.GITHUB_ACTIONS === 'true';

const nextConfig = {
  ...(isGhPages
    ? {
        output: 'export',
        basePath: '/pantry-panic',
      }
    : {}),
  images: {
    unoptimized: isGhPages,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
