import createIntlMiddleware from 'next-intl/middleware';
import { routing } from './lib/i18n/navigation';

export default createIntlMiddleware(routing);

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\.).*)']
};
