/**
 * "Add to calendar" for a market date: a small .ics file the phone's
 * calendar app opens. One per upcoming date, e.g. /find-it/2027-01-10-arts-in-the-park.ics
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { dateKey, getUpcomingMarketDates, type MarketDate } from '../../lib/places';

export const getStaticPaths = (async () => {
  const dates = await getUpcomingMarketDates();
  return dates.map((entry) => ({ params: { id: entry.id }, props: { entry } }));
}) satisfies GetStaticPaths;

/** Escape text for an .ics field. */
const esc = (s: string) => s.replace(/[\;,]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');

export const GET: APIRoute = ({ props }) => {
  const { entry } = props as { entry: MarketDate };
  const d = entry.data;
  const day = dateKey(entry).replaceAll('-', '');
  const next = new Date(d.date.getTime() + 24 * 60 * 60 * 1000);
  const dayAfter = next.toISOString().slice(0, 10).replaceAll('-', '');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const title = `Pablo Island Pottery at ${d.market}${d.booth ? `, booth ${d.booth}` : ''}`;
  const details = [d.hours, 'Handmade porcelain by Jill Kolb.'].filter(Boolean).join('. ');

  // All-day event: the hours go in the description, since they're plain words.
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pablo Island Pottery//Market dates//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${entry.id}@pabloislandpottery`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${day}`,
    `DTEND;VALUE=DATE:${dayAfter}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(`${d.place}, ${d.city}, FL`)}`,
    `DESCRIPTION:${esc(details)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
