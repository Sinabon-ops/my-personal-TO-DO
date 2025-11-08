'use client';

import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';
import { CalendarView } from './Header';

export default function ViewSwitcher({ view, onChange }: { view: CalendarView; onChange: (view: CalendarView) => void }) {
  const t = useTranslations('calendar');
  return (
    <div className="flex space-x-2">
      {(['day', 'week', 'month'] as CalendarView[]).map((mode) => (
        <Button
          key={mode}
          variant={view === mode ? 'default' : 'outline'}
          onClick={() => onChange(mode)}
        >
          {t(mode)}
        </Button>
      ))}
    </div>
  );
}
