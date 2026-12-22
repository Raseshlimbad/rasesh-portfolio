import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Plain files, so the site can be served by any static host.
  output: 'export',
  trailingSlash: true,
  // Keep the dev server from adding generated files to the repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default createMDX()(nextConfig);
