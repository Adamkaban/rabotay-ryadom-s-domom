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
  basePath: process.env.NODE_ENV === 'production' ? '/yandex-couriers-platform' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/yandex-couriers-platform/' : '',
};

module.exports = nextConfig;