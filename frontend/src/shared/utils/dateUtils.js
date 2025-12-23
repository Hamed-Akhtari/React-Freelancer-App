export function toLocalDateShort(date) {
  return new Date(date).toLocaleDateString("fa-IR");
}

export function addDaysToDate(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result.toLocaleDateString("fa-IR");
}
