# Rasesh Limbad: portfolio

Source for my personal portfolio site. Static pages built with [Next.js](https://nextjs.org/) and React, with CSS Modules and TypeScript.

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev        # local site with live reload
npm run typecheck  # type checks
npm run build      # static site in out/
npm run preview    # serve the build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/app` | One folder per page, plus the sitemap and robots.txt |
| `src/content/work` | Case studies: details in `index.ts`, stories in MDX |
| `src/data` | Services, projects, the sample page's faults and the fix log |
| `src/config` | Name, links, contact details, metadata and structured data |
| `src/components` | Page parts, including the noticing lens |
| `src/hooks` | Live measurements for the site report |
| `scripts/check-export.mjs` | Blocks a production build while placeholders remain |

Most components render at build time. Only the lens, the site report, the navigation links and the print button run code in the browser.

## Test and production builds

Every build tells search engines not to index it, unless `SITE_INDEXABLE=true` and `SITE_URL` are set. That production build fails if a page still has placeholder content. See `.env.example`.

The Anek typeface is used under the SIL Open Font License, in `src/assets/fonts/OFL.txt`.
