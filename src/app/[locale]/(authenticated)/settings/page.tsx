import SettingsPanel from './SettingsPanel';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="mx-auto max-w-3xl px-6 py-6">
      <SettingsPanel user={session?.user} />
    </div>
  );
}
