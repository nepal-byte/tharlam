// Calendar dates must be generated in the viewer's local timezone.
// Using toISOString() here shifts "today" by a day for Nepal (UTC+5:45)
// during the first hours of the day.
export function toLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
