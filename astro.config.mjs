// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Fonts are self-hosted: the files come from Fontsource npm packages in
// node_modules and are copied into the build, so visitors' browsers never
// call Google Fonts or any other font CDN, and the build needs no network.
// We ship the Latin character set only (English, plus accents like é and ñ).
/** @param {string} pkg @param {string} file */
const fontsource = (pkg, file) => `./node_modules/@fontsource-variable/${pkg}/files/${file}`;

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Set once the site has a real domain (needed for sitemaps and canonical URLs).
  // site: 'https://www.pabloislandpottery.com',

  // Astro writes the @font-face rules and a metric-matched fallback font
  // (so text doesn't jump when the real font arrives). The type tokens in
  // src/styles/tokens.css point at these CSS variables.
  fonts: [
    {
      // UI and headings. A geometric sans that echoes Circular in the logo.
      // This file has the optical-size axis: big headings get tighter,
      // crisper letterforms and small labels get sturdier ones, automatically.
      provider: fontProviders.local(),
      name: 'DM Sans',
      cssVariable: '--font-dm-sans',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            src: [fontsource('dm-sans', 'dm-sans-latin-opsz-normal.woff2')],
            weight: '100 1000',
            style: 'normal',
          },
        ],
      },
    },
    {
      // Body copy (<p>) only. Italic is included for emphasis inside prose,
      // and only downloads on pages that use it.
      provider: fontProviders.local(),
      name: 'EB Garamond',
      cssVariable: '--font-eb-garamond',
      fallbacks: ['serif'],
      options: {
        variants: [
          {
            src: [fontsource('eb-garamond', 'eb-garamond-latin-wght-normal.woff2')],
            weight: '400 800',
            style: 'normal',
          },
          {
            src: [fontsource('eb-garamond', 'eb-garamond-latin-wght-italic.woff2')],
            weight: '400 800',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
