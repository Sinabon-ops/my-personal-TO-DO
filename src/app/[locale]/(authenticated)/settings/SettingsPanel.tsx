'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Select } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SUPPORTED_TIMEZONES } from '@/lib/timezone';
import { useTheme } from '@/hooks/useTheme';

export default function SettingsPanel({
  user
}: {
  user:
    | (import('next-auth').DefaultSession['user'] & {
        workStartHour?: number;
        workEndHour?: number;
        theme?: string;
        language?: string;
        timezone?: string;
      })
    | undefined;
}) {
  const t = useTranslations('settings');
  const tActions = useTranslations('actions');
  const [timezone, setTimezone] = useState(user?.timezone ?? SUPPORTED_TIMEZONES[0]);
  const [workStart, setWorkStart] = useState(user?.workStartHour ?? 9);
  const [workEnd, setWorkEnd] = useState(user?.workEndHour ?? 18);
  const [language, setLanguage] = useState(user?.language ?? 'ru');
  const { theme, setTheme } = useTheme();
  const [themePreference, setThemePreference] = useState(theme ?? 'dark');
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async () => {
    const response = await fetch('/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ timezone, workStartHour: workStart, workEndHour: workEnd, theme: themePreference, language })
    });
    if (response.ok) {
      setStatus('saved');
      document.cookie = `NEXT_LOCALE=${language}; path=/; max-age=31536000`;
      window.location.reload();
    } else {
      setStatus('error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t('title')}</h1>
        <p className="text-sm text-muted-foreground">{user?.email}</p>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium">{t('timezone')}</label>
          <Select value={timezone} onChange={(event) => setTimezone(event.target.value)}>
            {SUPPORTED_TIMEZONES.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </Select>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium">{t('start')}</label>
            <Input
              type="number"
              value={workStart}
              onChange={(event) => setWorkStart(Number(event.target.value))}
              min={0}
              max={23}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">{t('end')}</label>
            <Input
              type="number"
              value={workEnd}
              onChange={(event) => setWorkEnd(Number(event.target.value))}
              min={0}
              max={23}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">{t('theme')}</label>
          <Select
            value={themePreference}
            onChange={(event) => {
              setThemePreference(event.target.value);
              setTheme(event.target.value);
            }}
          >
            <option value="dark">{t('dark')}</option>
            <option value="light">{t('light')}</option>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium">{t('language')}</label>
          <Select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </Select>
        </div>
      </div>
      <Button onClick={handleSubmit}>{tActions('save')}</Button>
      {status === 'saved' && <div className="text-sm text-green-500">{t('saved')}</div>}
      {status === 'error' && <div className="text-sm text-red-500">{t('error')}</div>}
    </div>
  );
}
