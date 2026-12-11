/**
 * Booking for /book. Studio visits and questions about a piece both go
 * through one booking calendar (Corey, 2026-12-11).
 *
 * Jill doesn't have a Cal.com account yet, so CAL_LINK is null and the page
 * shows a placeholder where the calendar goes. Once she has one, set it to
 * her link without the domain, e.g. "<username>" for all her event types or
 * "<username>/<event>" for one. Nothing else needs to change.
 */
export const CAL_LINK: string | null = null;

/** Where Cal.com serves its embed script. */
export const CAL_EMBED_SCRIPT = 'https://app.cal.com/embed/embed.js';
