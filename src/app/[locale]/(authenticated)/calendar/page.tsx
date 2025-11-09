import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import CalendarGrid from './components/CalendarGrid';

export const dynamic = 'force-dynamic';

export default async function CalendarPage({ params }: { params: { locale: string } }) {
  const session = await getServerSession(authOptions);

  return (
    <div className="mx-auto flex max-w-6xl flex-1 flex-col gap-4 px-6 py-6">
      <CalendarGrid locale={params.locale} timezone={session?.user?.timezone} />
    </div>
  );
}
