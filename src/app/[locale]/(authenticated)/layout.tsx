import { ReactNode } from 'react';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import AppHeader from './components/AppHeader';

export default async function AuthenticatedLayout({
  children,
  params
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect(`/${params.locale}/login`);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader locale={params.locale} />
      <main className="flex-1 bg-background">{children}</main>
    </div>
  );
}
