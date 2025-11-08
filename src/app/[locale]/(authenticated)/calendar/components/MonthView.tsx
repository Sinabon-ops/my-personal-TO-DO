'use client';

import { useMemo } from 'react';
import { addDays, eachDayOfInterval, endOfMonth, format, startOfMonth, startOfWeek } from 'date-fns';
import type { Locale } from 'date-fns';
import { enUS, ru } from 'date-fns/locale';
import { useLocale } from 'next-intl';
import { CalendarEvent } from './EventBlock';

export default function MonthView({
  date,
  events,
  onSelectEvent
}: {
  date: Date;
  events: CalendarEvent[];
  onSelectEvent: (event: CalendarEvent) => void;
}) {
  const currentLocale = useLocale();
  const localeMap: Record<string, Locale> = {
    en: enUS,
    ru
  };
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const gridEnd = addDays(startOfWeek(monthEnd, { weekStartsOn: 1 }), 6);

  const days = useMemo(() => eachDayOfInterval({ start: gridStart, end: gridEnd }), [gridStart, gridEnd]);

  return (
    <div className="grid grid-cols-7 border border-border">
      {days.map((day) => {
        const dayEvents = events.filter((event) =>
          event.startAt.toDateString() === day.toDateString()
        );
        return (
          <div key={day.toISOString()} className="min-h-[120px] border-r border-b border-border p-2 text-xs">
            <div className="mb-2 font-semibold">{format(day, 'dd MMM', { locale: localeMap[currentLocale] ?? enUS })}</div>
            <div className="space-y-1">
              {dayEvents.slice(0, 3).map((event) => (
                <button
                  key={event.occurrenceId ?? event.id}
                  onClick={() => onSelectEvent(event)}
                  className="block w-full truncate rounded bg-primary/20 px-2 py-1 text-left"
                >
                  {event.title}
                </button>
              ))}
              {dayEvents.length > 3 && <div className="text-muted-foreground">+{dayEvents.length - 3} more</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
