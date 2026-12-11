// Measures real characters per line of every paragraph on the site, at
// several screen widths, in a real browser with the real fonts.
//
// Why: the measure rule (body copy never over 85 characters a line) is easy
// to get wrong by assuming. This counts what actually renders.
//
// Usage: npm run build && npx astro preview --port 4321 &
//        node scripts/measure.mjs [baseUrl]
// Needs Playwright installed globally (npm i -g playwright).
// Prints, per page and width, the longest line found (characters, spaces
// included) and the paragraph it came from. Exits with an error if any line
// of body copy is over the limit.
import { createRequire } from 'node:module';

// Playwright isn't a project dependency (it's big, and only this check uses
// it). require() honors NODE_PATH, so a globally installed copy works.
const { chromium } = createRequire(import.meta.url)('playwright');

const LIMIT = 85;
const base = process.argv[2] ?? 'http://localhost:4321';
const widths = [390, 768, 1024, 1280, 1440, 1920];
const pages = ['/', '/work', '/work/sand-dollar-bowl', '/find-it', '/about', '/tokens'];
// Layout proposal: check every About option. Remove once Corey picks.
const options = ['f', 'g', 'h', 'i'];

/** Runs in the page: returns every line of every visible <p>, as text. */
function linesOfParagraphs() {
  const results = [];
  for (const p of document.querySelectorAll('main p, footer p')) {
    if (!p.offsetParent) continue; // hidden
    const lines = [];
    let current = null;
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent ?? '';
      for (let i = 0; i < text.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = [...range.getClientRects()].find((r) => r.width > 0 || r.height > 0);
        if (!rect) continue; // collapsed whitespace
        if (!current || rect.top > current.top + rect.height / 2) {
          current = { top: rect.top, text: '' };
          lines.push(current);
        }
        current.text += text[i];
      }
    }
    const texts = lines.map((l) => l.text.replace(/\s+/g, ' ').trim()).filter(Boolean);
    results.push({
      font: getComputedStyle(p).fontFamily.split(',')[0],
      fontSize: getComputedStyle(p).fontSize,
      ui: p.classList.contains('ui-text'),
      lines: texts,
    });
  }
  return results;
}

const browser = await chromium.launch();
let failed = false;
const report = [];
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.route(/cal\.com/, (route) => route.abort()); // booking embed isn't needed here
  for (const path of pages) {
   for (const option of path === '/about' ? options : ['a']) {
    await page.goto(`${base}${path}?option=${option}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const paras = await page.evaluate(linesOfParagraphs);
    let longest = { length: 0, line: '', fontSize: '', ui: false };
    let longestProse = { length: 0, line: '', fontSize: '' };
    for (const p of paras) {
      for (const line of p.lines) {
        if (line.length > longest.length) longest = { length: line.length, line, fontSize: p.fontSize, ui: p.ui };
        if (!p.ui && line.length > longestProse.length) longestProse = { length: line.length, line, fontSize: p.fontSize };
      }
    }
    if (longest.length > LIMIT) failed = true;
    report.push({ width, path: `${path} (${option.toUpperCase()})`, prose: longestProse.length, proseSize: longestProse.fontSize, any: longest.length, anyIsUi: longest.ui, line: longestProse.line });
   }
  }
  await page.close();
}
await browser.close();

console.log(`Longest line of body copy, in characters (limit ${LIMIT})\n`);
console.log('width  page                      prose (size)        any <p>');
for (const r of report) {
  console.log(
    `${String(r.width).padEnd(6)} ${r.path.padEnd(30)} ${String(r.prose).padStart(3)} (${r.proseSize.padEnd(8)})     ${String(r.any).padStart(3)}${r.anyIsUi ? ' ui-text' : ''}`,
  );
}
if (process.env.VERBOSE) for (const r of report) console.log(r.width, r.path, JSON.stringify(r.line));
if (failed) {
  console.error(`\nSome lines are over ${LIMIT} characters.`);
  process.exit(1);
}
