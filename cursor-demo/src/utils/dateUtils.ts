/**
 * @deprecated Use `Intl.DateTimeFormat` instead. Kept only for the demo
 * "replace the deprecated helper" task. This hand-rolled formatter is brittle
 * and does not localize correctly.
 */
export function formatLegacyDate(date: Date): string {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const month = months[date.getMonth()];
  return `${month} ${date.getDate()}, ${date.getFullYear()}`;
}
