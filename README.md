# Rasesh Limbad: portfolio

Source for my portfolio, a one-page site about SEO, content and social media. Built with [Next.js](https://nextjs.org/), React and TypeScript, exported as plain files.

The idea comes from a Gujarati saying, _bole tena bor vechay_: the seller who calls out sells the berries. In the opening cart, one berry is 100 times shown on Google.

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
| `src/components/Stall` | The cart: drawing, berry simulation and month dial |
| `src/components/VoiceNote` | Daily search data as bars, and the tune made from it |
| `src/components/Shutters` | Indexed pages as a street of shops |
| `src/components/Moves.tsx` | Old addresses and where they forward to |
| `src/config` | Name, links, contact details, metadata and structured data |
| `scripts/check-export.mjs` | Blocks a production build until the figures are approved |

There is no animation or chart library. Drawings are SVG made at build time, scroll motion is CSS, and the berries are a small simulation on a canvas. Only the cart, the player and the street run code in the browser. All of it has a still version for people who ask for less motion, and the figures are in the HTML without JavaScript.

## Test and production builds

Every build tells search engines not to index it, unless `SITE_INDEXABLE=true` and `SITE_URL` are set. See `.env.example`.

## Fonts

Mogra and Anek are used under the SIL Open Font License. The licences are in `src/assets/fonts`.
