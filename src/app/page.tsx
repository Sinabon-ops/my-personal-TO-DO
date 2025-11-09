import { redirect } from 'next/navigation';
import { defaultLocale } from '@/lib/i18n/navigation';

export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
