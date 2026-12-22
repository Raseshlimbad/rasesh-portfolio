/**
 * Stops a production build while dummy content is still on a page,
 * so unfinished claims can't be published by accident.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const OUT = 'out';
/** Matches the attribute that every piece of placeholder content carries. */
const PLACEHOLDER = /<[a-z]+[^>]*\sdata-placeholder[\s=>]/;

const files = (await readdir(OUT, { recursive: true })).filter((file) => file.endsWith('.html'));
const unfinished = [];
for (const file of files) {
  if (PLACEHOLDER.test(await readFile(join(OUT, file), 'utf8'))) unfinished.push(file);
}

if (process.env.SITE_INDEXABLE !== 'true') {
  console.log('Test build: search engines are told not to index it.');
  console.log(`Pages with placeholders: ${unfinished.length} of ${files.length}.`);
} else if (!process.env.SITE_URL) {
  console.error('SITE_URL must be set for a production build.');
  process.exit(1);
} else if (unfinished.length > 0) {
  console.error(`Replace the placeholders first: ${unfinished.join(', ')}`);
  process.exit(1);
}
