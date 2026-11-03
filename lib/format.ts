function parse(date: string): Date | null {
  const parsed = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/** "2026-07-15" → "15 de julho de 2026". */
export function formatLongDate(date: string): string {
  const parsed = parse(date);
  if (!parsed) return date;
  return parsed.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}

/** "2026-07-15" → "jul 2026", for the compact right column of a row. */
export function formatMonthYear(date: string): string {
  const parsed = parse(date);
  if (!parsed) return date;
  const month = parsed.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
  return `${month} ${parsed.getFullYear()}`;
}
