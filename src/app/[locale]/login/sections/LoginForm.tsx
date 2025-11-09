'use client';

import { signIn } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';

export default function LoginForm({ locale }: { locale: string }) {
  const t = useTranslations('actions');
  return (
    <div className="flex flex-col items-center space-y-6 rounded-xl border border-border bg-card p-8 shadow-lg">
      <h1 className="text-3xl font-semibold">My To-Do</h1>
      <Button size="lg" onClick={() => signIn('google', { callbackUrl: `/${locale}/calendar` })}>
        {t('login')}
      </Button>
    </div>
  );
}
