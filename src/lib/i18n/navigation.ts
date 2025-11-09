import { getRequestConfig } from 'next-intl/server';

export const locales = ['en', 'ru'] as const;
export const defaultLocale = 'ru';

export const pathnames = {
  '/': '/',
  '/login': {
    en: '/login',
    ru: '/login'
  },
  '/calendar': {
    en: '/calendar',
    ru: '/calendar'
  },
  '/tasks': {
    en: '/tasks',
    ru: '/tasks'
  },
  '/task/[id]': {
    en: '/task/[id]',
    ru: '/task/[id]'
  },
  '/settings': {
    en: '/settings',
    ru: '/settings'
  }
};

export const routing = {
  locales,
  defaultLocale,
  pathnames,
  localePrefix: 'always' as const
};

export default getRequestConfig(async ({ locale }) => ({
  locale,
  messages: (await import(`./locales/${locale}.json`)).default
}));
