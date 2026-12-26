import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Plain files, so the site can be served by any static host.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // Keep the dev server from adding generated files to the repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
