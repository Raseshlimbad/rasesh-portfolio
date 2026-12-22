import sitemap from '@astrojs/sitemap';
import { defineConfig, envField, fontProviders } from 'astro/config';
import { launchGuard } from './integrations/launch-guard';

const indexable = process.env.SITE_INDEXABLE === 'true';

export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  trailingSlash: 'always',
  // Keeps the space between a line break and an inline link.
  compressHTML: true,
  integrations: [sitemap(), launchGuard({ indexable })],
  env: {
    schema: {
      SITE_INDEXABLE: envField.boolean({ context: 'server', access: 'public', default: false }),
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Anek Latin',
      cssVariable: '--font-anek',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/anek-latin.woff2'],
            weight: '400 700',
            stretch: '80% 100%',
            style: 'normal',
          },
        ],
      },
    },
    {
      // Subset to the letters of one saying, so it weighs under 2 KB.
      provider: fontProviders.local(),
      name: 'Anek Gujarati',
      cssVariable: '--font-gujarati',
      fallbacks: ['sans-serif'],
      optimizedFallbacks: false,
      options: {
        variants: [
          { src: ['./src/assets/fonts/anek-gujarati-saying.woff2'], weight: 600, style: 'normal' },
        ],
      },
    },
  ],
});
