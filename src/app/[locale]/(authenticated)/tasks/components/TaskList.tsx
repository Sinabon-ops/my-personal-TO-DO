'use client';

import { Task } from '@prisma/client';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export default function TaskList({
  tasks,
  isLoading,
  onToggleStatus,
  onDelete
}: {
  tasks: Task[];
  isLoading: boolean;
  onToggleStatus: (task: Task) => void;
  onDelete: (task: Task) => void;
}) {
  const t = useTranslations('tasks');
  const tActions = useTranslations('actions');
  const tPriority = useTranslations('priority');
  if (isLoading) {
    return <div className="text-muted-foreground">{t('loading')}</div>;
  }

  if (tasks.length === 0) {
    return <div className="text-muted-foreground">{t('empty')}</div>;
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div key={task.id} className="flex items-center justify-between rounded-lg border border-border p-4">
          <div className="flex items-center space-x-3">
            <Checkbox checked={task.status === 'done'} onCheckedChange={() => onToggleStatus(task)} />
            <div>
              <div className="font-medium">{task.title}</div>
              <div className="text-xs text-muted-foreground">{tPriority(task.priority)}</div>
            </div>
          </div>
          <Button variant="ghost" onClick={() => onDelete(task)}>
            {tActions('delete')}
          </Button>
        </div>
      ))}
    </div>
  );
}
