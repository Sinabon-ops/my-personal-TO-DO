'use client';

import { useMemo } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { differenceInMinutes } from 'date-fns';
import EventBlock, { CalendarEvent } from './EventBlock';
import NowIndicator from './NowIndicator';

const HOURS = Array.from({ length: 24 }, (_, index) => index);
const SLOT_HEIGHT = 60; // px per hour

export default function DayView({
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
  const positioned = useMemo(() => {
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    return events.map((event) => {
      const startMinutes = differenceInMinutes(event.startAt, dayStart);
      const duration = differenceInMinutes(event.endAt, event.startAt) || 60;
      return {
        event,
        top: Math.max(0, (startMinutes / 60) * SLOT_HEIGHT),
        height: Math.max(SLOT_HEIGHT / 2, (duration / 60) * SLOT_HEIGHT)
      };
    });
  }, [events, date]);

  return (
    <div className="relative grid grid-cols-[80px_1fr] gap-2">
      <div className="flex flex-col text-xs text-muted-foreground">
        {HOURS.map((hour) => (
          <div key={hour} className="h-[60px] border-b border-border">
            {hour.toString().padStart(2, '0')}:00
          </div>
        ))}
      </div>
      <div ref={setContainer} className="relative h-[1440px] border border-border bg-background">
        <NowIndicator />
        {positioned.map(({ event, top, height }) => {
          const { attributes, listeners, setNodeRef, transform } = useDraggable({
            id: event.occurrenceId ?? event.id,
            data: { event }
          });
          return (
            <EventBlock
              key={event.id}
              event={event}
              setNodeRef={setNodeRef}
              attributes={attributes}
              listeners={listeners}
              transform={transform}
              top={top}
              height={height}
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

export { SLOT_HEIGHT };
