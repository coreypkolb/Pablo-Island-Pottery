// Lets every component's <style> use the breakpoints defined once in
// tokens.css, e.g. `@media (--bp-desktop) { ... }`. postcss-global-data reads
// the @custom-media lines from tokens.css, and postcss-custom-media replaces
// each (--bp-…) with the real media query at build time.
import globalData from '@csstools/postcss-global-data';
import customMedia from 'postcss-custom-media';

export default {
  plugins: [globalData({ files: ['src/styles/tokens.css'] }), customMedia()],
};
