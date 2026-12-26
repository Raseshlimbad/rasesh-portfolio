/** Stops a production build while the figures on the page are not cleared for publishing. */
import { readFile } from 'node:fs/promises';

const page = await readFile('out/index.html', 'utf8');
const unapproved = /<main[^>]*\sdata-unapproved[\s=>]/.test(page);

if (process.env.SITE_INDEXABLE !== 'true') {
  console.log('Test build: search engines are told not to index it.');
  if (unapproved) console.log('The figures still need approval before a production build.');
} else if (!process.env.SITE_URL) {
  console.error('SITE_URL must be set for a production build.');
  process.exit(1);
} else if (unapproved) {
  console.error('Get the figures approved, then set figuresApproved in src/config/site.ts.');
  process.exit(1);
}
