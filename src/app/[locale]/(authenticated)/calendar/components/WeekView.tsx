'use client';

import { useMemo } from 'react';
import { useDraggable } from '@dnd-kit/core';
import {
  addDays,
  differenceInMinutes,
  differenceInCalendarDays,
  format,
  startOfWeek
} from 'date-fns';
import type { Locale } from 'date-fns';
import { enUS, ru } from 'date-fns/locale';
import { useLocale } from 'next-intl';
import EventBlock, { CalendarEvent } from './EventBlock';
import NowIndicator from './NowIndicator';
import { SLOT_HEIGHT } from './DayView';

export default function WeekView({
  date,
  events,
  onEventResize,
  onSelectEvent,
  selectedEventId,
  setContainer
}: {
  date: Date;
  events: CalendarEvent[];
  onEventResize: (event: CalendarEvent, deltaMinutes: number) => void;
  onSelectEvent: (event: CalendarEvent) => void;
  selectedEventId?: string;
  setContainer?: (node: HTMLDivElement | null) => void;
}) {
  const currentLocale = useLocale();
  const localeMap: Record<string, Locale> = {
    en: enUS,
    ru
  };
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  const days = useMemo(() => Array.from({ length: 7 }, (_, index) => addDays(weekStart, index)), [weekStart]);

  const positioned = useMemo(() => {
    return events.map((event) => {
      const dayIndex = Math.max(0, Math.min(6, differenceInCalendarDays(event.startAt, weekStart)));
      const dayStart = addDays(weekStart, dayIndex);
      dayStart.setHours(0, 0, 0, 0);
      const startMinutes = differenceInMinutes(event.startAt, dayStart);
      const duration = differenceInMinutes(event.endAt, event.startAt) || 60;
      return {
        event,
        dayIndex,
        top: Math.max(0, (startMinutes / 60) * SLOT_HEIGHT),
        height: Math.max(SLOT_HEIGHT / 2, (duration / 60) * SLOT_HEIGHT)
      };
    });
  }, [events, weekStart]);

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-7 gap-2 text-center text-sm text-muted-foreground">
        {days.map((day) => (
          <div key={day.toISOString()}>
            {format(day, 'EEE dd', { locale: localeMap[currentLocale] ?? enUS })}
          </div>
        ))}
      </div>
      <div ref={setContainer} className="relative h-[1440px] border border-border bg-background">
        <NowIndicator />
        {days.map((day, index) => (
          <div
            key={day.toISOString()}
            className="absolute top-0 bottom-0 border-r border-border"
            style={{ left: `${(index / 7) * 100}%`, width: `${100 / 7}%` }}
          />
        ))}
        {positioned.map(({ event, dayIndex, top, height }) => {
          const { attributes, listeners, setNodeRef, transform } = useDraggable({
            id: `${event.occurrenceId ?? event.id}-${dayIndex}`,
            data: { event, dayIndex }
          });
          return (
            <EventBlock
              key={`${event.occurrenceId ?? event.id}-${dayIndex}`}
              event={event}
              setNodeRef={setNodeRef}
              attributes={attributes}
              listeners={listeners}
              transform={transform}
              top={top}
              height={height}
              left={`${(dayIndex / 7) * 100}%`}
              width={`${100 / 7}%`}
              isSelected={selectedEventId === event.id}
              onResize={(delta) => onEventResize(event, delta)}
              onSelect={() => onSelectEvent(event)}
            />
          );
        })}
      </div>
    </div>
  );
}
