import { describe, expect, it } from 'vitest';
import { taskCreateSchema } from '@/lib/validators/task';

describe('taskCreateSchema', () => {
  it('validates correct payload', () => {
    const result = taskCreateSchema.safeParse({
      title: 'Task',
      startAt: new Date('2024-01-01T09:00:00Z'),
      endAt: new Date('2024-01-01T10:00:00Z'),
      allDay: false,
      status: 'todo',
      priority: 'medium',
      tags: []
    });
    expect(result.success).toBe(true);
  });

  it('fails when end before start', () => {
    const result = taskCreateSchema.safeParse({
      title: 'Task',
      startAt: new Date('2024-01-01T11:00:00Z'),
      endAt: new Date('2024-01-01T10:00:00Z'),
      status: 'todo',
      priority: 'medium'
    });
    expect(result.success).toBe(false);
  });
});
