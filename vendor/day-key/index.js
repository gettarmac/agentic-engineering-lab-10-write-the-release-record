// day-key 1.3.0 (ISC). Calendar days as "YYYY-MM-DD", counted in UTC so no clock moves them.

export function dayOf(localDateTime) {
  return localDateTime.slice(0, 10);
}

export function addDays(day, count) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}
