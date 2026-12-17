/**
 * Reads color tokens from tokens.css and checks text pairs against WCAG 2.2.
 * Used by the /tokens page at build time, so the page can never drift from
 * the real values.
 */

/** Parse `--name: value;` declarations and resolve var(--other) references to hex. */
export function parseColorTokens(css: string): Map<string, string> {
  const raw = new Map<string, string>();
  const declaration = /(--color-[\w-]+)\s*:\s*([^;]+);/g;
  for (const match of css.matchAll(declaration)) {
    raw.set(match[1]!, match[2]!.trim());
  }

  const resolve = (name: string, seen = new Set<string>()): string | undefined => {
    const value = raw.get(name);
    if (!value || seen.has(name)) return undefined;
    seen.add(name);
    const reference = value.match(/^var\((--[\w-]+)\)$/);
    return reference ? resolve(reference[1]!, seen) : value.toLowerCase();
  };

  const resolved = new Map<string, string>();
  for (const name of raw.keys()) {
    const value = resolve(name);
    if (value && /^#[0-9a-f]{6}$/.test(value)) resolved.set(name, value);
  }
  return resolved;
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [light, dark] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x) as [
    number,
    number,
  ];
  return (light + 0.05) / (dark + 0.05);
}

/** What a pair is used for decides which WCAG AA threshold applies. */
export type PairUse = 'body text' | 'large text' | 'non-text';

export const AA_THRESHOLD: Record<PairUse, number> = {
  'body text': 4.5, // WCAG 1.4.3
  'large text': 3, // 24px, or 18.66px bold, and up
  'non-text': 3, // WCAG 1.4.11: icons, focus rings, input borders
};

export interface TokenPair {
  foreground: string;
  background: string;
  use: PairUse;
  note: string;
}

/** The pairs the site actually uses. Add a row whenever a new combination appears. */
export const PAIRS: TokenPair[] = [
  { foreground: '--color-text', background: '--color-background', use: 'body text', note: 'Default text' },
  { foreground: '--color-text', background: '--color-surface', use: 'body text', note: 'Text on cards' },
  { foreground: '--color-text', background: '--color-selected', use: 'body text', note: 'Current menu item, selected chip, "Available" tag' },
  { foreground: '--color-text-muted', background: '--color-background', use: 'body text', note: 'Captions, metadata' },
  { foreground: '--color-text-muted', background: '--color-surface', use: 'body text', note: 'Metadata on cards' },
  { foreground: '--color-link', background: '--color-background', use: 'body text', note: 'Links' },
  { foreground: '--color-link', background: '--color-surface', use: 'body text', note: 'Links on cards' },
  { foreground: '--color-text-on-accent', background: '--color-accent', use: 'body text', note: 'Primary button label (charcoal on sky)' },
  { foreground: '--color-text-on-inverse', background: '--color-surface-inverse', use: 'body text', note: 'Dark band' },
  { foreground: '--color-text-on-footer', background: '--color-footer', use: 'body text', note: 'Footer text and links (white on periwinkle)' },
  { foreground: '--color-text-on-footer', background: '--color-footer', use: 'non-text', note: 'Footer logo mark and focus ring' },
  { foreground: '--color-text-muted', background: '--color-background', use: 'non-text', note: 'Filter chip and "Example" tag outline' },
  { foreground: '--color-link', background: '--color-selected', use: 'non-text', note: 'Selected filter chip border' },
  { foreground: '--color-link', background: '--color-background', use: 'non-text', note: 'Secondary button outline, current thumbnail frame' },
  { foreground: '--color-focus', background: '--color-background', use: 'non-text', note: 'Keyboard focus ring' },
  { foreground: '--color-text', background: '--color-background', use: 'non-text', note: 'Menu button icon' },
];

/** Raw brand-on-brand and brand-on-white pairs, to show which combinations are off-limits for text. */
export const BRAND_TOKENS = [
  '--color-brand-charcoal',
  '--color-brand-periwinkle',
  '--color-brand-sky',
  '--color-brand-slate',
  '--color-brand-sand',
  '--color-white',
];
