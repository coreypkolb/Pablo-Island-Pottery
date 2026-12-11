/**
 * Booking: studio visits and questions about a piece both go through a
 * Cal.com calendar that opens over the page, so visitors stay on Jill's site
 * (Corey, 2026-12-11). There's no /book page. The pop-up is our own dialog
 * (BookingPopup.astro) with Cal.com's calendar inside it.
 *
 * Jill doesn't have a Cal.com account yet. Until she does, CAL_LINK points at
 * the demo event Cal.com uses in its own docs, so the pop-up can be reviewed,
 * and CAL_IS_DEMO shows a "don't book" note on every page. When Jill has an
 * account: set CAL_LINK to "<username>/<event>" and CAL_IS_DEMO to false.
 */
export const CAL_LINK = 'rick/get-rick-rolled';
export const CAL_IS_DEMO = true;

/** Cal.com's embed script and the app it talks to. */
export const CAL_EMBED_SCRIPT = 'https://app.cal.com/embed/embed.js';
export const CAL_ORIGIN = 'https://app.cal.com';

/**
 * Attributes for a booking button. With JavaScript, clicking it opens the
 * booking dialog. (Not Cal.com's own data-cal-link: its pop-up let the page
 * show through on iPhone.) Without, the link opens the same booking page on cal.com.
 * `notes` prefills the booking form, e.g. which piece someone is asking about.
 */
export function bookingLink(notes?: string) {
  const page = new URL(`https://cal.com/${CAL_LINK}`);
  if (notes) page.searchParams.set('notes', notes);
  return {
    href: page.toString(),
    'data-booking-link': CAL_LINK,
    'data-booking-config': JSON.stringify({ layout: 'month_view', theme: 'light', ...(notes && { notes }) }),
  };
}
