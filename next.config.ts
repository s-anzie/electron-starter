import type { NextConfig } from "next";

const isExport = process.env.NEXT_PHASE === 'phase-export';

const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'out',
  images: {
    unoptimized: true,
  },
  basePath: '',
  assetPrefix: isExport ? './' : '',
  trailingSlash: true,
};

export default nextConfig;
