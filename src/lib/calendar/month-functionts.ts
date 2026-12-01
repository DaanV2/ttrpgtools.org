export const days = ['Mani', 'Tyr', 'Wodan', 'Donar', 'Freya', 'Saturnus', 'Sunna'] as const;
export const months = [
  'Prima crescentis',
  'Secundus crescentis',
  'Tertium crescentis',
  'Quartus crescentis',
  'Prima summa',
  'Secundus summa',
  'Media summa',
  'Ultima secundi summa',
  'Ultima summa',
  'Prius decrescentes',
  'Secundus decrescentes',
  'Tertium decrescentes',
  'Quartus decrescentes'
];

export function calculate_day_of_year(
  week_index: number,
  day_index: number,
  start_day_index: number
): number {
  return calculate_day(week_index, day_index) + start_day_index;
}

export function day_name_at(day_of_year: number): string {
  return days[(day_of_year - 1) % days.length];
}

export function calculate_day_index_of_month(day_of_year: number): number {
  return (day_of_year - 1) % 28;
}

export function month_of_day(day_of_year: number): number {
  return Math.floor((day_of_year - 1) / 28);
}

export function calculate_day(week_index: number, day_index: number): number {
  return week_index * 7 + day_index + 1;
}

export function getId(name: string) {
  return name.slice(3).toLowerCase().replaceAll(' ', '_');
}

export const days_in_year = months.length * 28;

export function ordinal(n: number): string {
  const tens = n % 100;
  if (tens >= 11 && tens <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export interface DayInfo {
  day_of_year: number;
  day_of_month: number;
  day_name: string;
  month_name: string;
}

/** Collects everything shown about a day, from its 1-based index in the year */
export function day_info(day_of_year: number): DayInfo {
  return {
    day_of_year,
    day_of_month: calculate_day_index_of_month(day_of_year) + 1,
    day_name: day_name_at(day_of_year),
    month_name: months[month_of_day(day_of_year)]
  };
}
