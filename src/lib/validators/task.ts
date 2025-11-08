import { z } from 'zod';
import { RRule } from 'rrule';

const baseSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  startAt: z.coerce.date(),
  endAt: z.coerce.date(),
  allDay: z.boolean().optional().default(false),
  status: z.enum(['todo', 'done']).default('todo'),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  tags: z.array(z.string()).optional().default([]),
  recurrence: z
    .string()
    .optional()
    .nullable()
    .refine((value) => {
      if (!value) return true;
      try {
        RRule.fromString(value);
        return true;
      } catch (error) {
        return false;
      }
    }, 'Invalid recurrence rule'),
  timezone: z.string().optional()
});

export const taskCreateSchema = baseSchema
  .extend({
    startAt: z.coerce.date(),
    endAt: z.coerce.date()
  })
  .refine((data) => data.startAt < data.endAt, {
    message: 'Start time must be before end time',
    path: ['endAt']
  });

export const taskUpdateSchema = baseSchema.partial().refine((data) => {
  if (data.startAt && data.endAt) {
    return data.startAt < data.endAt;
  }
  return true;
}, {
  message: 'Start time must be before end time',
  path: ['endAt']
});

export type TaskCreateInput = z.infer<typeof taskCreateSchema>;
export type TaskUpdateInput = z.infer<typeof taskUpdateSchema>;
