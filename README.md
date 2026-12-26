# Rasesh Limbad: portfolio

Source for my portfolio, a one-page site about SEO, content, social media and email. Built with [Next.js](https://nextjs.org/), React and TypeScript, exported as plain files with one small handler for the contact form.

The page behaves a little like a search result. In the opening, a visitor moves their own website up a search page, one job at a time. The small report at the top counts their clicks and improves their position as they scroll.

## Run it

Needs Node.js 22.9 or newer.

```bash
npm install
npm run dev        # local site with live reload
npm run typecheck  # type checks
npm run build      # static site in out/
npm run preview    # serve the build, with a working contact form
npm test           # contact form tests, against a pretend mail server
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data` | Every figure, post, video, service and project on the page |
| `src/components/Hero` | The opening headline and the search page to climb |
| `src/components/Stretch` | Letters that widen near the pointer, using the width axis of the typeface |
| `src/components/Proof` | Results before and now, as circles drawn to scale |
| `src/components/Traffic` | Search views as a shopping street, and the switch to the version below |
| `src/components/Tune` | The same story as daily bars that play as a tune. Not in use now |
| `src/components/Moves` | Old addresses, where they forward to and what changed |
| `src/components/Pages` | Pages in and out of Google's index, day by day |
| `src/components/Questions` | Questions and answers, also used for the structured data and `llms.txt` |
| `src/components/Stack` | Development projects pulled apart into layers |
| `src/components/Contact` | The contact form and direct contact details |
| `src/lib` | Click effects, the light and dark theme, and the visitor's report |
| `server/contact.mjs` | Checks a message from the form and emails it through SMTP |
| `src/config` | Name, links, contact details, metadata and structured data |
| `scripts/check-export.mjs` | Blocks a production build until the figures are approved |

There is no animation or chart library. Drawings are SVG made at build time, and scroll motion is CSS. People who ask for less motion get a still version, and the text and figures are in the HTML without JavaScript. The visitor's report stays in the tab. The only thing kept on the visitor's device is their choice of light or dark, if they press the switch.

## Contact form

The form posts to `/api/contact`, which sends one email through an SMTP server and stores nothing. To make it work:

1. Copy `.env.example` to `.env.local`. Git ignores that file.
2. For Gmail, turn on 2-Step Verification, create an [app password](https://support.google.com/accounts/answer/185833) and put it after `SMTP_PASS=`.
3. Run `npm run build` and `npm run preview`, and send yourself a message.

`server/contact.mjs` takes a standard web `Request` and returns a `Response`, so it can run on any host that supports Node.js network connections. On the host, set the same variables as secrets.

## Two versions of the traffic section

The page shows the shopping street. To see the sound bars, set the variable for that build:

```bash
TRAFFIC_SECTION=tune npm run build
```

Only the chosen version is sent to visitors.

## Test and production builds

Every build tells search engines not to index it, unless `SITE_INDEXABLE=true` and `SITE_URL` are set. See `.env.example`.

## Fonts

Anek Latin is used under the SIL Open Font License. The licence is in `src/assets/fonts`.
