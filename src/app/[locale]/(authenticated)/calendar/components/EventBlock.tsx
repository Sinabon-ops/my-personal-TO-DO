'use client';

import { CSS } from '@dnd-kit/utilities';
import { Task } from '@prisma/client';
import ResizeHandle from './ResizeHandle';

export type CalendarEvent = Task & { occurrenceId?: string };

export default function EventBlock({
  event,
  setNodeRef,
  listeners,
  attributes,
  transform,
  top,
  height,
  left,
  width,
  onResize,
  onSelect,
  isSelected
}: {
  event: CalendarEvent;
  setNodeRef: (element: HTMLElement | null) => void;
  listeners: Record<string, any>;
  attributes: Record<string, any>;
  transform: { x: number; y: number } | null;
  top: number;
  height: number;
  left?: string;
  width?: string;
  onResize: (deltaMinutes: number) => void;
  onSelect: () => void;
  isSelected: boolean;
}) {
  return (
    <div
      ref={setNodeRef}
      className={`absolute rounded-md border border-primary bg-primary/80 px-2 py-1 text-xs text-primary-foreground shadow ${isSelected ? 'ring-2 ring-ring' : ''}`}
      style={{
        top,
        height,
        left,
        width,
        transform: transform ? CSS.Translate.toString(transform) : undefined
      }}
      onClick={onSelect}
      {...listeners}
      {...attributes}
    >
      <div className="font-semibold">{event.title}</div>
      <div className="text-[10px] opacity-80">{event.description}</div>
      <ResizeHandle onResize={onResize} />
    </div>
  );
}
