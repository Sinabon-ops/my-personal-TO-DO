'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import { addDays, addMinutes, endOfMonth, endOfWeek, startOfDay, startOfMonth, startOfWeek } from 'date-fns';
import { useTranslations } from 'next-intl';
import CalendarHeader, { CalendarView } from './Header';
import ViewSwitcher from './ViewSwitcher';
import DayView, { SLOT_HEIGHT } from './DayView';
import WeekView from './WeekView';
import MonthView from './MonthView';
import { useTasks } from '@/hooks/useTasks';
import { DEFAULT_TIMEZONE } from '@/lib/timezone';
import { expandRecurrence } from '@/lib/recurrence';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import TaskForm, { TaskFormValues } from '@/components/forms/TaskForm';
import { Button } from '@/components/ui/button';
import type { CalendarEvent } from './EventBlock';

const WORK_START = 9 * 60;

export default function CalendarGrid({
  locale,
  timezone
}: {
  locale: string;
  timezone?: string | null;
}) {
  const [view, setView] = useState<CalendarView>('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const t = useTranslations('calendar');
  const tActions = useTranslations('actions');

  const range = useMemo(() => {
    if (view === 'day') {
      const start = startOfDay(currentDate);
      const end = addMinutes(start, 24 * 60);
      return { start, end };
    }
    if (view === 'week') {
      const start = startOfWeek(currentDate, { weekStartsOn: 1 });
      const end = endOfWeek(currentDate, { weekStartsOn: 1 });
      return { start, end };
    }
    const start = startOfMonth(currentDate);
    const end = endOfMonth(currentDate);
    return { start, end };
  }, [currentDate, view]);

  const { data: tasks = [], isLoading, createTask, updateTask, deleteTask } = useTasks({
    from: range.start.toISOString(),
    to: range.end.toISOString()
  });

  const events = useMemo<CalendarEvent[]>(() => {
    return tasks.flatMap((task) => {
      const base = {
        ...task,
        startAt: new Date(task.startAt),
        endAt: new Date(task.endAt)
      };
      return expandRecurrence(base, range.start, range.end).map((occurrence) => ({
        ...task,
        occurrenceId: occurrence.id,
        startAt: occurrence.startAt,
        endAt: occurrence.endAt
      }));
    });
  }, [tasks, range]);

  useEffect(() => {
    if (!containerRef.current) return;
    const startMinutes = WORK_START;
    const scrollTop = (startMinutes / 60) * SLOT_HEIGHT;
    containerRef.current.scrollTop = scrollTop;
  }, [view]);

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      if (!event.active?.data?.current) return;
      const task: CalendarEvent = event.active.data.current.event;
      const deltaMinutes = Math.round((event.delta.y / SLOT_HEIGHT) * 60);
      let dayShift = 0;
      if (view === 'week' && containerRef.current) {
        const width = containerRef.current.clientWidth;
        dayShift = Math.round((event.delta.x / width) * 7);
      }
      const newStart = addDays(addMinutes(new Date(task.startAt), deltaMinutes), dayShift);
      const newEnd = addDays(addMinutes(new Date(task.endAt), deltaMinutes), dayShift);
      updateTask.mutate({ id: task.id, payload: { startAt: newStart, endAt: newEnd } });
    },
    [updateTask, view]
  );

  const handleResize = useCallback(
    (task: CalendarEvent, deltaMinutes: number) => {
      if (deltaMinutes === 0) return;
      const newEnd = addMinutes(new Date(task.endAt), deltaMinutes);
      updateTask.mutate({ id: task.id, payload: { endAt: newEnd } });
    },
    [updateTask]
  );

  const handleCreate = useCallback(
    (values: TaskFormValues) => {
      if (selectedEvent) {
        updateTask.mutate({
          id: selectedEvent.id,
          payload: {
            title: values.title,
            description: values.description,
            startAt: new Date(values.startAt),
            endAt: new Date(values.endAt),
            allDay: values.allDay,
            status: values.status,
            priority: values.priority,
            tags: values.tags,
            recurrence: values.recurrence,
            timezone: values.timezone || timezone || DEFAULT_TIMEZONE
          }
        });
      } else {
        createTask.mutate({
          title: values.title,
          description: values.description,
          startAt: new Date(values.startAt),
          endAt: new Date(values.endAt),
          allDay: values.allDay,
          status: values.status,
          priority: values.priority,
          tags: values.tags,
          recurrence: values.recurrence,
          timezone: values.timezone || timezone || DEFAULT_TIMEZONE
        });
      }
      setDialogOpen(false);
      setSelectedEvent(null);
    },
    [createTask, updateTask, selectedEvent, timezone]
  );

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'n') {
        setSelectedEvent(null);
        setDialogOpen(true);
      }
      if (event.key === 'Delete' && selectedEvent) {
        deleteTask.mutate(selectedEvent.id);
        setSelectedEvent(null);
      }
      if (event.key.toLowerCase() === 'e' && selectedEvent) {
        setDialogOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedEvent, updateTask, deleteTask]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <CalendarHeader currentDate={currentDate} view={view} onChangeDate={setCurrentDate} />
        <ViewSwitcher view={view} onChange={setView} />
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) {
              setSelectedEvent(null);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setSelectedEvent(null);
              }}
            >
              {t('quickAdd')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {selectedEvent ? tActions('edit') : tActions('newTask')}
              </DialogTitle>
            </DialogHeader>
              <TaskForm
                defaultValues={
                  selectedEvent
                    ? {
                        ...selectedEvent,
                        startAt: new Date(selectedEvent.startAt).toISOString().slice(0, 16),
                        endAt: new Date(selectedEvent.endAt).toISOString().slice(0, 16)
                      }
                    : {
                        startAt: new Date().toISOString().slice(0, 16),
                        endAt: new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16),
                        timezone: timezone ?? DEFAULT_TIMEZONE
                      }
                }
                onSubmit={handleCreate}
                submitLabel={tActions('save')}
              />
          </DialogContent>
        </Dialog>
      </div>
      <DndContext onDragEnd={handleDragEnd}>
        {view === 'day' && (
          <DayView
            date={currentDate}
            events={events}
            onEventResize={(event, delta) => handleResize(event, delta)}
            onSelectEvent={(event) => {
              setSelectedEvent(event);
              setDialogOpen(true);
            }}
            selectedEventId={selectedEvent?.id}
            setContainer={(node) => {
              containerRef.current = node;
            }}
          />
        )}
        {view === 'week' && (
          <WeekView
            date={currentDate}
            events={events}
            onEventResize={(event, delta) => handleResize(event, delta)}
            onSelectEvent={(event) => {
              setSelectedEvent(event);
              setDialogOpen(true);
            }}
            selectedEventId={selectedEvent?.id}
            setContainer={(node) => {
              containerRef.current = node;
            }}
          />
        )}
        {view === 'month' && (
          <MonthView
            date={currentDate}
            events={events}
            onSelectEvent={(event) => {
              setSelectedEvent(event);
              setDialogOpen(true);
            }}
          />
        )}
      </DndContext>
      {isLoading && <div className="text-sm text-muted-foreground">Loading...</div>}
    </div>
  );
}
