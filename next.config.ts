import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Plain files, so the site can be served by any static host.
  output: 'export',
  // Written into the code, so that the version not in use is left out of the build.
  env: { TRAFFIC_SECTION: process.env.TRAFFIC_SECTION ?? 'street' },
  trailingSlash: true,
  images: { unoptimized: true },
  // Keep the dev server from adding generated files to the repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
