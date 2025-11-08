import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function IndexPage({ params }: { params: { locale: string } }) {
  const session = await getServerSession(authOptions);
  if (session) {
    redirect(`/${params.locale}/calendar`);
  }
  redirect(`/${params.locale}/login`);
}
