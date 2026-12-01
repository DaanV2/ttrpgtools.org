import { error } from '@sveltejs/kit';
import { day_info, days_in_year } from '$lib/calendar/month-functionts';
import type { EntryGenerator, PageLoad } from './$types';

// Each day gets its own page so link previews can show that day, query parameters never reach a static host
export const entries: EntryGenerator = () =>
  Array.from({ length: days_in_year }, (_, i) => ({ day: `${i + 1}` }));

export const load: PageLoad = ({ params }) => {
  const day = Number(params.day);
  if (!Number.isInteger(day) || day < 1 || day > days_in_year) error(404, 'Day not found');

  return day_info(day);
};
