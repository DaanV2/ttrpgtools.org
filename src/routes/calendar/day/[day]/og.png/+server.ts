import { error } from '@sveltejs/kit';
import { days_in_year } from '$lib/calendar/month-functionts';
import { renderDayCard } from '$lib/server/calendar-card';
import type { EntryGenerator, RequestHandler } from './$types';

export const prerender = true;
export const trailingSlash = 'never';

export const entries: EntryGenerator = () =>
  Array.from({ length: days_in_year }, (_, i) => ({ day: `${i + 1}` }));

export const GET: RequestHandler = async ({ params }) => {
  const day = Number(params.day);
  if (!Number.isInteger(day) || day < 1 || day > days_in_year) error(404, 'Day not found');

  const png = await renderDayCard(day);
  return new Response(png as BodyInit, { headers: { 'content-type': 'image/png' } });
};
