/**
 * Helpers for gallery pieces, shared by the gallery and piece pages.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { RESERVED_SLUGS } from '../content.config';

export type Piece = CollectionEntry<'pieces'>;

/** All pieces, newest first. Fails the build if a folder name is reserved. */
export async function getPieces(): Promise<Piece[]> {
  const pieces = await getCollection('pieces');
  for (const piece of pieces) {
    if (RESERVED_SLUGS.includes(piece.id)) {
      throw new Error(
        `The piece folder "${piece.id}" uses a name the gallery filters need. Rename the folder.`,
      );
    }
  }
  return pieces.sort((a, b) => b.data.added.getTime() - a.data.added.getTime());
}

/**
 * Gallery filters. Each is its own page (/work, /work/available-now, ...),
 * so a filtered view works without JavaScript and can be shared as a link.
 */
export interface GalleryFilter {
  /** undefined = /work */
  slug: string | undefined;
  label: string;
  /** Heading for the page when this filter is on. */
  heading: string;
  matches: (piece: Piece) => boolean;
}

export const FILTERS: GalleryFilter[] = [
  { slug: undefined, label: 'All', heading: 'The work', matches: () => true },
  {
    slug: 'available-now',
    label: 'Available now',
    heading: 'Available now',
    matches: isAvailable,
  },
  { slug: 'vases', label: 'Vases', heading: 'Vases', matches: (p) => p.data.category === 'vase' },
  { slug: 'mugs', label: 'Mugs', heading: 'Mugs', matches: (p) => p.data.category === 'mug' },
];

export const filterHref = (filter: GalleryFilter) =>
  filter.slug ? `/work/${filter.slug}` : '/work';

export const pieceHref = (piece: Piece) => `/work/${piece.id}`;

/** The filter page that lists more of the same kind, if there is one. */
export function categoryFilter(piece: Piece): GalleryFilter | undefined {
  return FILTERS.find((f) => f.slug && f.slug !== 'available-now' && f.matches(piece));
}

export const formatPrice = (price: number) => `$${price}`;

/**
 * Short line under the name. Pieces: glaze · size · price.
 * In-use shots: what's in the photo.
 */
export function metaLine(piece: Piece, { withMaterial = false } = {}): string {
  const d = piece.data;
  if (d.inUse) return d.shows ?? '';
  return [
    d.glaze && (withMaterial ? `${d.glaze} glaze` : d.glaze),
    withMaterial && d.material,
    d.size,
    d.price !== undefined && formatPrice(d.price),
  ]
    .filter(Boolean)
    .join(' · ');
}

export type Availability = Piece['data']['availability'];

export function isAvailable(piece: Piece): boolean {
  return piece.data.availability !== 'example';
}

/** Tag wording. Always says where, so a visitor knows before they tap. */
export const AVAILABILITY_LABEL: Record<Availability, string> = {
  studio: 'Available in the studio',
  'co-op': 'Available at the co-op',
  example: 'Example of my work',
};

export const CO_OP = {
  name: 'Atlantic Beach Arts Market',
  url: 'https://atlanticbeachartsmarket.com/',
};

/**
 * The one next step on a piece page, decided by where the piece is.
 * Corey's direction (2026-12-10): one primary button, nothing competing.
 */
export function nextStep(piece: Piece): { label: string; href: string; note: string } {
  switch (piece.data.availability) {
    case 'studio':
      return {
        label: 'Schedule studio visit',
        href: bookHref(piece),
        note: 'No online checkout. Pick a time to see it and buy it in person at Jill’s studio in Neptune Beach.',
      };
    case 'co-op':
      return {
        label: `See at ${CO_OP.name}`,
        href: '/find-it#co-op',
        note: `No online checkout. It’s on the shelf at ${CO_OP.name}, open [daily].`,
      };
    case 'example':
      return {
        label: 'Ask about one like this',
        href: bookHref(piece),
        note: 'This one isn’t for sale, but Jill may have or make something like it.',
      };
  }
}

/**
 * Link to the booking page that carries the piece along, so Jill knows
 * which piece the visitor means.
 */
export function bookHref(piece: Piece): string {
  return `/book?piece=${encodeURIComponent(piece.id)}`;
}
