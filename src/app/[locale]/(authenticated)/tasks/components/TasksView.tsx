'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useTasks, TaskFilters as Filters } from '@/hooks/useTasks';
import TaskFilters from './TaskFilters';
import TaskList from './TaskList';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import TaskForm, { TaskFormValues } from '@/components/forms/TaskForm';
import { DEFAULT_TIMEZONE } from '@/lib/timezone';

export default function TasksView() {
  const [filters, setFilters] = useState<Filters>({});
  const [isDialogOpen, setDialogOpen] = useState(false);
  const t = useTranslations('tasks');
  const tActions = useTranslations('actions');
  const { data: tasks = [], isLoading, createTask, updateTask, deleteTask } = useTasks(filters);

  const handleSubmit = (values: TaskFormValues) => {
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
      timezone: values.timezone || DEFAULT_TIMEZONE
    });
    setDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{t('title')}</h1>
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>{tActions('newTask')}</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{tActions('newTask')}</DialogTitle>
            </DialogHeader>
            <TaskForm
              defaultValues={{
                startAt: new Date().toISOString().slice(0, 16),
                endAt: new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16)
              }}
              onSubmit={handleSubmit}
              submitLabel={tActions('save')}
            />
          </DialogContent>
        </Dialog>
      </div>
      <TaskFilters filters={filters} onChange={setFilters} />
      <TaskList
        tasks={tasks}
        isLoading={isLoading}
        onToggleStatus={(task) =>
          updateTask.mutate({ id: task.id, payload: { status: task.status === 'done' ? 'todo' : 'done' } })
        }
        onDelete={(task) => deleteTask.mutate(task.id)}
      />
    </div>
  );
}
