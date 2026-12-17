export const MS_PER_MINUTE = 60 * 1000;
export const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Formats a Date as a local calendar day key ("YYYY-MM-DD").
 */
export function toLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Parses an ISO string, "YYYY-MM-DD" string, or timestamp into local midnight (00:00:00.000).
 * Returns null if the input is invalid.
 */
export function parseToLocalStartOfDay(
  dateInput: string | number,
): Date | null {
  if (typeof dateInput === "string") {
    const isoDateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateInput.trim());
    if (isoDateOnlyMatch) {
      const year = Number(isoDateOnlyMatch[1]);
      const month = Number(isoDateOnlyMatch[2]);
      const day = Number(isoDateOnlyMatch[3]);
      return new Date(year, month - 1, day, 0, 0, 0, 0);
    }
  }

  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return new Date(
    parsed.getFullYear(),
    parsed.getMonth(),
    parsed.getDate(),
    0,
    0,
    0,
    0,
  );
}

/**
 * Same as parseToLocalStartOfDay, but returns a Date for today if input is invalid.
 */
export function parseToLocalStartOfDayOrToday(
  dateInput: string | number,
): Date {
  const parsed = parseToLocalStartOfDay(dateInput);
  if (parsed) return parsed;

  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
}

/**
 * Returns a new Date shifted by `days` calendar days at local midnight.
 */
export function addDays(date: Date, days: number): Date {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + days,
    0,
    0,
    0,
    0,
  );
}

/**
 * Returns the whole number of calendar days between two dates (DST-safe via UTC).
 */
export function diffCalendarDays(startDay: Date, endDay: Date): number {
  const utcStart = Date.UTC(
    startDay.getFullYear(),
    startDay.getMonth(),
    startDay.getDate(),
  );
  const utcEnd = Date.UTC(
    endDay.getFullYear(),
    endDay.getMonth(),
    endDay.getDate(),
  );
  return Math.floor((utcEnd - utcStart) / MS_PER_DAY);
}

/**
 * Formats an ISO date string into e.g. "Dec 14, 2026".
 */
export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;

  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}