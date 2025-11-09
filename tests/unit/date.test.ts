import { describe, expect, it } from 'vitest';
import { toUtc, toZonedDate } from '@/utils/date';

describe('date utilities', () => {
  it('converts date to UTC', () => {
    const date = new Date('2024-01-01T09:00:00+06:00');
    const utc = toUtc(date, 'Asia/Almaty');
    expect(utc.getUTCHours()).toBe(3);
  });

  it('converts date to timezone', () => {
    const date = new Date(Date.UTC(2024, 0, 1, 3, 0));
    const zoned = toZonedDate(date, 'Asia/Almaty');
    expect(zoned.getHours()).toBe(9);
  });
});
