/** @type {import('next').NextConfig} */
const nextConfig = {
  // Конфигурация для GitHub Pages
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  basePath: process.env.NODE_ENV === 'production' ? '/rabotay-ryadom-s-domom' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/rabotay-ryadom-s-domom/' : '',
};

module.exports = nextConfig;