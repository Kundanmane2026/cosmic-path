export function isRealDate(year, month, day) {
  if (![year, month, day].every(Number.isInteger) || year < 1900 || year > 2100) return false;
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
}
