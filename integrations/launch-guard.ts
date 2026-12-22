import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

/** Matches the attribute that every piece of placeholder content carries. */
const PLACEHOLDER = /\sdata-placeholder[\s=>]/;

/**
 * Stops a production build while dummy content is still on a page,
 * so unfinished claims can't be published by accident.
 */
export function launchGuard({ indexable }: { indexable: boolean }): AstroIntegration {
  return {
    name: 'launch-guard',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = await readdir(root, { recursive: true });
        const unfinished: string[] = [];

        for (const file of files.filter((name) => name.endsWith('.html'))) {
          if (PLACEHOLDER.test(await readFile(join(root, file), 'utf8'))) unfinished.push(file);
        }

        if (!indexable) {
          logger.info(`Test build: search engines are told not to index it.`);
          if (unfinished.length) logger.warn(`Placeholders on ${unfinished.length} pages.`);
          return;
        }
        if (!process.env.SITE_URL) {
          throw new Error('SITE_URL must be set for a production build.');
        }
        if (unfinished.length) {
          throw new Error(`Replace the placeholders first: ${unfinished.join(', ')}`);
        }
      },
    },
  };
}
