'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Task } from '@prisma/client';
import { taskCreateSchema } from '@/lib/validators/task';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { DEFAULT_TIMEZONE, SUPPORTED_TIMEZONES } from '@/lib/timezone';
import { useTranslations } from 'next-intl';

export type TaskFormValues = {
  id?: string;
  title: string;
  description?: string | null;
  startAt: string;
  endAt: string;
  allDay: boolean;
  status: Task['status'];
  priority: Task['priority'];
  tags: string[];
  recurrence?: string | null;
  timezone: string;
};

export default function TaskForm({
  defaultValues,
  onSubmit,
  submitLabel
}: {
  defaultValues: Partial<TaskFormValues>;
  onSubmit: (values: TaskFormValues) => void | Promise<void>;
  submitLabel: string;
}) {
  const t = useTranslations('task');
  const tActions = useTranslations('actions');
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskCreateSchema),
    defaultValues: {
      title: '',
      description: '',
      startAt: new Date().toISOString().slice(0, 16),
      endAt: new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16),
      allDay: false,
      status: 'todo',
      priority: 'medium',
      tags: [],
      recurrence: '',
      timezone: DEFAULT_TIMEZONE,
      ...defaultValues
    }
  });

  useEffect(() => {
    form.reset({ ...form.getValues(), ...defaultValues });
  }, [defaultValues, form]);

  const handleSubmit = form.handleSubmit((values) => {
    const prepared = {
      ...values,
      tags: Array.isArray(values.tags)
        ? values.tags
        : values.tags
            .toString()
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean)
    } as TaskFormValues;
    onSubmit(prepared);
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-1">
        <Label htmlFor="title">{t('title')}</Label>
        <Input id="title" {...form.register('title')} required />
      </div>
      <div className="space-y-1">
        <Label htmlFor="description">{t('description')}</Label>
        <Textarea id="description" rows={3} {...form.register('description')} />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="startAt">{t('startAt')}</Label>
          <Input type="datetime-local" id="startAt" {...form.register('startAt')} required />
        </div>
        <div className="space-y-1">
          <Label htmlFor="endAt">{t('endAt')}</Label>
          <Input type="datetime-local" id="endAt" {...form.register('endAt')} required />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="allDay">{t('allDay')}</Label>
        <Switch id="allDay" checked={form.watch('allDay')} onCheckedChange={(value) => form.setValue('allDay', value)} />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="status">{t('status')}</Label>
          <Select id="status" value={form.watch('status')} onChange={(event) => form.setValue('status', event.target.value as Task['status'])}>
            <option value="todo">{t('statusOptions.todo')}</option>
            <option value="done">{t('statusOptions.done')}</option>
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="priority">{t('priority')}</Label>
          <Select
            id="priority"
            value={form.watch('priority')}
            onChange={(event) => form.setValue('priority', event.target.value as Task['priority'])}
          >
            <option value="low">{t('priorityOptions.low')}</option>
            <option value="medium">{t('priorityOptions.medium')}</option>
            <option value="high">{t('priorityOptions.high')}</option>
          </Select>
        </div>
      </div>
      <div className="space-y-1">
        <Label htmlFor="tags">{t('tags')}</Label>
        <Input
          id="tags"
          placeholder={t('tagsPlaceholder')}
          value={form.watch('tags')?.join(', ') ?? ''}
          onChange={(event) =>
            form.setValue(
              'tags',
              event.target.value
                .split(',')
                .map((tag) => tag.trim())
                .filter(Boolean)
            )
          }
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="recurrence">{t('recurrence')}</Label>
        <Input id="recurrence" placeholder="FREQ=WEEKLY;BYDAY=MO" {...form.register('recurrence')} />
      </div>
      <div className="space-y-1">
        <Label htmlFor="timezone">{t('timezone')}</Label>
        <Select id="timezone" value={form.watch('timezone')} onChange={(event) => form.setValue('timezone', event.target.value)}>
          {SUPPORTED_TIMEZONES.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </Select>
      </div>
      <div className="flex justify-end space-x-2">
        <Button type="submit">{submitLabel ?? tActions('save')}</Button>
      </div>
    </form>
  );
}
