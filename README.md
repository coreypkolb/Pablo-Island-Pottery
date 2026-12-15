# Pablo Island Pottery

The website for Pablo Island Pottery: sea-inspired porcelain, handmade by Jill Kolb in Neptune Beach, Florida.

The site helps local buyers find a piece they saw at a fair, the co-op or on social media, and then buy it in person. There is no online checkout.

Built with [Astro](https://astro.build), a tool that turns simple page files into a fast, static website.

## Run it on your Mac

You need Node.js 22.23 or newer. Check with:

```sh
node -v
```

If that fails or shows an older version, install Node from [nodejs.org](https://nodejs.org) (the LTS download), or with Homebrew: `brew install node`.

Then, in Terminal:

```sh
cd "/path/to/pablo-island-pottery"
npm install      # first time only: downloads Astro
npm run dev      # starts the site
```

Open <http://localhost:4321> in your browser. The page refreshes by itself when a file changes. Press `Control-C` in Terminal to stop.

To see the site at phone size, open your browser's developer tools (`Option-Command-I` in Chrome or Safari) and turn on the device toolbar or Responsive Design Mode. The layout is designed at 390px wide.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site locally at localhost:4321 |
| `npm run build` | Checks for type errors, then builds the final site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder, to check it before publishing |

## Where things are

```
src/
  styles/
    tokens.css       Design tokens: every color, size and space. Start here.
    global.css       Base styles for the whole site
  layouts/
    BaseLayout.astro The page shell: header with menu, content area
  content/
    pieces/          The gallery: one folder per piece. See its README to add one.
  content.config.ts  The gallery schema: which fields a piece has, and which are required
  components/
    SiteMenu.astro   The "Menu" button and its text links
    PieceCard.astro  One gallery entry: photo, name, details, status tag
    PieceGrid.astro  Two-column masonry that never crops photos
    PhotoViewer.astro Piece page photos with thumbnails
  pages/             One file per page. The file name is the URL.
    work/[...filter].astro  /work and its filters (/work/available-now, /work/vases, /work/mugs)
    work/[piece].astro      One page per piece, e.g. /work/urchin-vase
    tokens.astro     /tokens: swatches and contrast checks, for design review
  lib/
    pieces.ts        Gallery helpers: sorting, filters, detail lines, booking links
    contrast.ts      WCAG contrast math used by /tokens
public/              Files served as-is, like the favicon
```

## Design tokens

Colors live in `src/styles/tokens.css`, in three tiers:

1. **Brand.** The five colors from Jill's brand sheet. They match the Figma "Brand" variables (`var(--color-brand-charcoal)` and so on).
2. **Derived.** Tints and shades we needed for soft backgrounds and readable secondary text.
3. **Semantic.** What a color is for: `--color-text`, `--color-link`, `--color-accent`, `--color-surface`. **Pages use only these.**

Sky is the primary brand color. Bright sky is too light to read as text on white (2.1:1), so it's used as a fill with charcoal text on top, and links use a darker sky (`--color-sky-700`, 6.1:1).

Visit <http://localhost:4321/tokens> to see every swatch and a WCAG AA contrast check of each text pair the site uses. The checks read `tokens.css` directly, so they stay accurate when a color changes. When you add a new text and background combination, add it to `PAIRS` in `src/lib/contrast.ts`.

## Preview a pull request on your phone

Netlify is paused for now (free credits ran out), so pull requests no longer get a hosted preview link. Review a change on your Mac and your phone instead:

1. In Terminal, switch to the pull request's branch: `git fetch && git switch <branch-name>`
2. Run `npm install` (only needed if `package.json` changed), then `npm run dev -- --host`.
3. On your Mac, open <http://localhost:4321>. On your phone, on the same Wi-Fi, open the "Network" address Astro prints (something like `http://192.168.1.20:4321`).
4. When you're done, press `Control-C` and `git switch main`.

Each pull request also includes screenshots at phone and desktop sizes, so you can review the look without running anything.

The old live site, <https://pablo-island-pottery.netlify.app>, stays up but no longer updates. Build settings are kept in `netlify.toml` for when hosting comes back.

## Not built yet

- Real page content for Home, Where to find it, About and Book. Each is a placeholder pointing to its wireframe.
- Real photos and Jill's words for the gallery. Every piece is a placeholder for now.
- The booking calendar (Cal.com).
- Brand typography. The site uses the phone's system font for now.
