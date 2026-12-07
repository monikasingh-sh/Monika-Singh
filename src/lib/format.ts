const monthYear = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** "Nov 2022" */
export function formatMonth(date: Date): string {
  return monthYear.format(date);
}

/** Machine-readable value for <time datetime>, e.g. "2022-11". */
export function isoMonth(date: Date): string {
  return date.toISOString().slice(0, 7);
}
