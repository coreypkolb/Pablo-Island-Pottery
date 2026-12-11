/**
 * Helpers for gallery pieces, shared by the gallery and piece pages.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { RESERVED_SLUGS } from '../content.config';
import { bookingLink } from './booking';
import { CO_OP } from './places';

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


/**
 * The one next step on a piece page, decided by where the piece is.
 * Corey's direction (2026-12-10): one primary button, nothing competing.
 */
export function nextStep(piece: Piece): { label: string; link: Record<string, string>; note: string } {
  switch (piece.data.availability) {
    case 'studio':
      return {
        label: 'Schedule studio visit',
        link: bookPiece(piece),
        note: 'No online checkout. Pick a time to see it and buy it in person at Jill’s studio in Neptune Beach.',
      };
    case 'co-op':
      return {
        label: `See at ${CO_OP.name}`,
        link: { href: '/find-it#co-op' },
        note: `No online checkout. It’s on the shelf at ${CO_OP.name}, open every day.`,
      };
    case 'example':
      // TODO: placeholder on purpose (Corey, 2026-12-11). Decide with Jill
      // what someone should do about a piece that isn't for sale.
      return {
        label: 'TODO make CTA',
        link: bookPiece(piece),
        note: '[TODO: decide with Jill what the next step is for a piece that isn’t for sale.]',
      };
  }
}

/**
 * Booking pop-up for a piece, with the piece filled into the booking notes
 * so Jill knows which one the visitor means.
 */
function bookPiece(piece: Piece) {
  return bookingLink(`Asking about: ${piece.data.name}`);
}
