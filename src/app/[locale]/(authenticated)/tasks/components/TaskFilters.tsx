'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Select } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { TaskFilters as Filters } from '@/hooks/useTasks';

export default function TaskFilters({
  filters,
  onChange
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
}) {
  const t = useTranslations('tasks');
  const tStatus = useTranslations('status');
  const tPriority = useTranslations('priority');
  const priorities = useMemo(() => ['low', 'medium', 'high'], []);
  const statuses = useMemo(() => ['todo', 'done'], []);

  return (
    <div className="flex flex-wrap items-end gap-4 rounded-lg border border-border p-4">
      <div className="flex flex-col">
        <label className="text-xs text-muted-foreground">{t('status')}</label>
        <Select
          value={filters.status ?? ''}
          onChange={(event) => onChange({ ...filters, status: event.target.value || undefined })}
        >
          <option value="">--</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {tStatus(status)}
            </option>
          ))}
        </Select>
      </div>
      <div className="flex flex-col">
        <label className="text-xs text-muted-foreground">{t('priority')}</label>
        <Select
          value={filters.priority ?? ''}
          onChange={(event) => onChange({ ...filters, priority: event.target.value || undefined })}
        >
          <option value="">--</option>
          {priorities.map((priority) => (
            <option key={priority} value={priority}>
              {tPriority(priority)}
            </option>
          ))}
        </Select>
      </div>
      <div className="flex flex-col">
        <label className="text-xs text-muted-foreground">{t('tags')}</label>
        <Input
          value={filters.tag ?? ''}
          onChange={(event) => onChange({ ...filters, tag: event.target.value || undefined })}
        />
      </div>
      <Button variant="ghost" onClick={() => onChange({})}>
        {t('clear')}
      </Button>
    </div>
  );
}
