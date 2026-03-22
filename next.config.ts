/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configured for static site output
  output: 'standalone',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
