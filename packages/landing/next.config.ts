import type { NextConfig } from 'next';

const NODE_ENV = process.env.NODE_ENV ?? 'development';

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
      },
    },
  },

  output: 'export',
  trailingSlash: true,
  // GitHub Pages project site lives under /foundational.brain.model/
  basePath: NODE_ENV === 'production' ? '/foundational.brain.model' : '',
  assetPrefix:
    NODE_ENV === 'production' ? '/foundational.brain.model' : '',
  images: { unoptimized: true },
};

export default nextConfig;
