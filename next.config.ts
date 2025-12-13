/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // ESLint errors ignor
  },
  typescript: {
    ignoreBuildErrors: true, // TypeScript errors ignore
  },
};

module.exports = nextConfig;
