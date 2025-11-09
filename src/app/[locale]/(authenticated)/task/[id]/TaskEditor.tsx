'use client';

import { Task } from '@prisma/client';
import TaskForm, { TaskFormValues } from '@/components/forms/TaskForm';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';

export default function TaskEditor({ task }: { task: Task }) {
  const router = useRouter();
  const tActions = useTranslations('actions');

  const handleSubmit = async (values: TaskFormValues) => {
    await fetch(`/api/tasks/${task.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: values.title,
        description: values.description,
        startAt: new Date(values.startAt),
        endAt: new Date(values.endAt),
        allDay: values.allDay,
        status: values.status,
        priority: values.priority,
        tags: values.tags,
        recurrence: values.recurrence,
        timezone: values.timezone
      })
    });
    router.refresh();
  };

  return (
    <TaskForm
      defaultValues={{
        ...task,
        startAt: new Date(task.startAt).toISOString().slice(0, 16),
        endAt: new Date(task.endAt).toISOString().slice(0, 16)
      }}
      onSubmit={handleSubmit}
      submitLabel={tActions('save')}
    />
  );
}
