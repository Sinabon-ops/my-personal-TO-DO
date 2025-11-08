import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';
import { zonedTimeToUtc, utcToZonedTime } from 'date-fns-tz';
import { DEFAULT_TIMEZONE } from '@/lib/timezone';

export const DATE_FORMAT = 'yyyy-MM-dd';

export function toZonedDate(date: Date | string, timezone = DEFAULT_TIMEZONE) {
  const instance = typeof date === 'string' ? new Date(date) : date;
  return utcToZonedTime(instance, timezone);
}

export function toUtc(date: Date | string, timezone = DEFAULT_TIMEZONE) {
  const instance = typeof date === 'string' ? new Date(date) : date;
  return zonedTimeToUtc(instance, timezone);
}

export function getWeekRange(date: Date, localeStart = 1) {
  return {
    start: startOfWeek(date, { weekStartsOn: localeStart }),
    end: endOfWeek(date, { weekStartsOn: localeStart })
  };
}

export function getMonthRange(date: Date, localeStart = 1) {
  return {
    start: startOfMonth(date),
    end: endOfMonth(date)
  };
}

export function formatDate(date: Date, pattern = 'dd MMM yyyy', timezone = DEFAULT_TIMEZONE) {
  return format(toZonedDate(date, timezone), pattern);
}
