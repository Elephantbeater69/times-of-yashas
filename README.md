# The Times of Yashas

A vintage newspaper portfolio. React + Vite.

## Run it
```
npm install
npm run dev
```
Build for deployment with `npm run build` (output in `dist/`, works on Vercel as-is). Fonts are bundled, so it works offline.

## How it works
- Page 1 and page 10 show alone (and carry the masthead). Pages 2-3, 4-5, 6-7 and 8-9 are two-page spreads.
- Click the right page to turn forward, the left page to turn back. Arrow keys also work.
- Click or drag the magnifying glass in a page's top bar over the text to zoom. Esc or click the icon again to put it away.

## Edit it
- **Your details and stories:** `src/data/content.js`. Fill in any `value: ""` and it replaces the dotted placeholder everywhere it is used.
- **The 95 theses (page 9):** `src/data/theses.js`. The first 4 are yours, the rest are placeholder jokes. Keep exactly 95 lines.
- **Photos:** drop files in `public/photos/`, then set the filename in the `photos` object in `content.js`. They turn greyscale automatically.
- **Page order:** `src/pages/index.jsx`. Each page's layout (columns, headlines, boxes) is its own file in `src/pages/`.
- **Page turn and magnifier logic:** `src/components/Newspaper.jsx`.
- **Look, fonts and animation timing:** `src/styles/newspaper.css`. Everything scales with the page height (`--H`).
