'use client';

import { addDays, addMonths, addWeeks, format } from 'date-fns';
import type { Locale } from 'date-fns';
import { enUS, ru } from 'date-fns/locale';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';

export type CalendarView = 'day' | 'week' | 'month';

export default function CalendarHeader({
  currentDate,
  view,
  onChangeDate
}: {
  currentDate: Date;
  view: CalendarView;
  onChangeDate: (date: Date) => void;
}) {
  const t = useTranslations('navigation');
  const locale = useLocale();
  const localeMap: Record<string, Locale> = {
    en: enUS,
    ru
  };

  const move = (step: -1 | 1) => {
    if (view === 'day') onChangeDate(addDays(currentDate, step));
    if (view === 'week') onChangeDate(addWeeks(currentDate, step));
    if (view === 'month') onChangeDate(addMonths(currentDate, step));
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <Button variant="outline" onClick={() => move(-1)}>
          {t('prev')}
        </Button>
        <Button variant="outline" onClick={() => onChangeDate(new Date())}>
          {t('today')}
        </Button>
        <Button variant="outline" onClick={() => move(1)}>
          {t('next')}
        </Button>
      </div>
      <div className="text-lg font-semibold">
        {format(currentDate, 'dd MMM yyyy', { locale: localeMap[locale] ?? enUS })}
      </div>
    </div>
  );
}
