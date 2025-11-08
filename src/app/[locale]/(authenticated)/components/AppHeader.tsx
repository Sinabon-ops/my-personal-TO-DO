'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { useTranslations, useLocale } from 'next-intl';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { locales } from '@/lib/i18n/navigation';

const navItems = [
  { href: '/calendar', key: 'calendar' },
  { href: '/tasks', key: 'tasks' },
  { href: '/settings', key: 'settings' }
] as const;

export default function AppHeader({ locale }: { locale: string }) {
  const tNav = useTranslations('navigation');
  const tActions = useTranslations('actions');
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();

  const handleLocaleChange = (nextLocale: string) => {
    if (nextLocale === currentLocale) return;
    const normalized = pathname.replace(/^\/[a-zA-Z]{2}(?=\/|$)/, '');
    router.push(`/${nextLocale}${normalized === '' ? '/calendar' : normalized}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-6">
          <Link href={`/${locale}/calendar`} className="text-lg font-semibold">
            My To-Do
          </Link>
          <nav className="flex items-center space-x-4 text-sm font-medium">
            {navItems.map((item) => {
              const active = pathname.endsWith(item.href);
              return (
                <Link
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  className={active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}
                >
                  {tNav(item.key)}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={currentLocale} onChange={(event) => handleLocaleChange(event.target.value)}>
            {locales.map((loc) => (
              <option key={loc} value={loc}>
                {loc.toUpperCase()}
              </option>
            ))}
          </Select>
          <Button variant="ghost" onClick={toggleTheme}>
            {theme === 'light' ? '🌞' : '🌙'}
          </Button>
          <Button variant="outline" onClick={() => signOut({ callbackUrl: `/${locale}/login` })}>
            {tActions('logout')}
          </Button>
        </div>
      </div>
    </header>
  );
}
