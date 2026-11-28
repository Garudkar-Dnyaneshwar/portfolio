import type { NextConfig } from 'next';

const pagesUrl = process.env.PORTFOLIO_PAGES_URL;
const basePath = pagesUrl ? new URL(pagesUrl).pathname.replace(/\/$/, '') : '';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  env: { NEXT_PUBLIC_PORTFOLIO_BASE_PATH: basePath },
  ...(pagesUrl && {
    basePath,
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
