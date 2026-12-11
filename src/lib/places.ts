/**
 * Where Jill's work can be bought in person: the co-op (every day), market
 * booths (by date) and the studio (by appointment). Used by /find-it.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type MarketDate = CollectionEntry<'marketDates'>;

/**
 * Checked against the co-op's own site, 2026-12-11. If they change hours or
 * phone, update here.
 */
export const CO_OP = {
  name: 'Atlantic Beach Arts Market',
  url: 'https://atlanticbeachartsmarket.com/',
  street: '1805 Mayport Road',
  town: 'Atlantic Beach, FL 32233',
  hours: 'Open every day, 10 AM to 5 PM',
  phone: '(904) 372-7442',
  phoneHref: 'tel:+19043727442',
};

/** Jill's local time zone. "Today" and market days are counted here. */
const TIME_ZONE = 'America/New_York';

/** "2027-01-10" for today in Jill's time zone. */
function todayKey(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(now);
}

/** "2027-01-10" for a market date. Dates are stored as midnight UTC. */
export const dateKey = (entry: MarketDate) => entry.data.date.toISOString().slice(0, 10);

/**
 * Market dates from today on, soonest first. The site is built ahead of time,
 * so a date drops off at the next build after it passes. A daily rebuild
 * (.github/workflows/daily-rebuild.yml) makes that happen every morning.
 */
export async function getUpcomingMarketDates(now = new Date()): Promise<MarketDate[]> {
  const today = todayKey(now);
  const dates = await getCollection('marketDates');
  return dates
    .filter((d) => dateKey(d) >= today)
    .sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
}

/** "Sat, Jan 10" */
export const shortDate = (entry: MarketDate) =>
  entry.data.date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

/** "Saturday, January 10" */
export const longDate = (entry: MarketDate) =>
  entry.data.date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

/** Opens the phone's map app (or Google Maps in a browser) with directions. */
export const directionsHref = (destination: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;

/** Downloadable calendar file for one market date. See pages/find-it/[id].ics.ts. */
export const calendarHref = (entry: MarketDate) => `/find-it/${entry.id}.ics`;
