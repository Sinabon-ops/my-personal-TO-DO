import { RRule } from 'rrule';

export type RecurringTaskInput = {
  id: string;
  startAt: Date;
  endAt: Date;
  recurrence?: string | null;
};

export type Occurrence = {
  id: string;
  startAt: Date;
  endAt: Date;
  isRecurring: boolean;
};

export function expandRecurrence(task: RecurringTaskInput, rangeStart: Date, rangeEnd: Date): Occurrence[] {
  if (!task.recurrence) {
    return [
      {
        id: task.id,
        startAt: task.startAt,
        endAt: task.endAt,
        isRecurring: false
      }
    ];
  }

  const duration = task.endAt.getTime() - task.startAt.getTime();

  try {
    const rule = RRule.fromString(task.recurrence);
    const between = rule.between(rangeStart, rangeEnd, true);
    return between.map((date, index) => ({
      id: `${task.id}-${index}-${date.getTime()}`,
      startAt: date,
      endAt: new Date(date.getTime() + duration),
      isRecurring: true
    }));
  } catch (error) {
    console.warn('Failed to parse recurrence rule', error);
    return [
      {
        id: task.id,
        startAt: task.startAt,
        endAt: task.endAt,
        isRecurring: false
      }
    ];
  }
}
