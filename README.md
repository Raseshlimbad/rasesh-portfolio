# Rasesh Limbad: portfolio

Source for my portfolio, a one-page site about SEO, content and social media. Built with [Next.js](https://nextjs.org/), React and TypeScript, exported as plain files.

The page behaves a little like a search result. In the opening, a visitor moves their own website up a search page, one job at a time. The small report at the top counts their clicks and improves their position as they scroll.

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
| `src/data` | Every figure, post, video, service and project on the page |
| `src/components/Hero` | The opening headline and the search page to climb |
| `src/components/Stretch` | Letters that widen near the pointer, using the width axis of the typeface |
| `src/components/Proof` | Results before and now, as circles drawn to scale |
| `src/components/Tune` | Daily search data as bars, and the tune made from it |
| `src/components/Moves` | Old addresses, where they forward to and what changed |
| `src/components/Pages` | Pages in and out of Google's index, day by day |
| `src/components/Stack` | Development projects pulled apart into layers |
| `src/lib` | Click effects and the visitor's report |
| `src/config` | Name, links, contact details, metadata and structured data |
| `scripts/check-export.mjs` | Blocks a production build until the figures are approved |

There is no animation or chart library. Drawings are SVG made at build time, and scroll motion is CSS. People who ask for less motion get a still version, and the text and figures are in the HTML without JavaScript. The visitor's report stays in the tab: nothing is stored or sent.

## Test and production builds

Every build tells search engines not to index it, unless `SITE_INDEXABLE=true` and `SITE_URL` are set. See `.env.example`.

## Fonts

Anek Latin is used under the SIL Open Font License. The licence is in `src/assets/fonts`.
