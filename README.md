# Rasesh Limbad: portfolio

Source for my personal portfolio site. Static pages built with [Astro](https://astro.build/), plain CSS and a little TypeScript.

## Run it

Needs Node.js 22.23 or newer.

```bash
npm install
npm run dev      # local site with live reload
npm run check    # type checks
npm run build    # static site in dist/
npm run preview  # serve the build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/pages` | One file per page |
| `src/content/work` | Case studies in Markdown |
| `src/data` | Services, projects, the sample page's faults and the fix log |
| `src/config/site.ts` | Name, links and contact details |
| `src/components` | Page parts |
| `src/scripts` | The noticing lens and the live site report |
| `integrations/launch-guard.ts` | Blocks a production build while placeholders remain |

## Test and production builds

Every build tells search engines not to index it, unless `SITE_INDEXABLE=true` and `SITE_URL` are set. That production build fails if a page still has placeholder content. See `.env.example`.

The Anek typeface is used under the SIL Open Font License, in `src/assets/fonts/OFL.txt`.
