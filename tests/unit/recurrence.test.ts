import { describe, expect, it } from 'vitest';
import { expandRecurrence } from '@/lib/recurrence';

describe('expandRecurrence', () => {
  it('returns single occurrence for non-recurring tasks', () => {
    const start = new Date('2024-01-01T09:00:00Z');
    const end = new Date('2024-01-01T10:00:00Z');
    const occurrences = expandRecurrence({ id: '1', startAt: start, endAt: end }, start, end);
    expect(occurrences).toHaveLength(1);
    expect(occurrences[0].startAt).toEqual(start);
  });

  it('expands recurring events within range', () => {
    const start = new Date('2024-01-01T09:00:00Z');
    const end = new Date('2024-01-01T10:00:00Z');
    const rangeStart = new Date('2024-01-01T00:00:00Z');
    const rangeEnd = new Date('2024-01-08T00:00:00Z');
    const occurrences = expandRecurrence(
      { id: '1', startAt: start, endAt: end, recurrence: 'FREQ=DAILY;COUNT=3' },
      rangeStart,
      rangeEnd
    );
    expect(occurrences).toHaveLength(3);
  });
});
