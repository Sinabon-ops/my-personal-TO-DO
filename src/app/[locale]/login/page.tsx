import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import LoginForm from './sections/LoginForm';

export default async function LoginPage({ params }: { params: { locale: string } }) {
  const session = await getServerSession(authOptions);
  if (session) {
    redirect(`/${params.locale}/calendar`);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <LoginForm locale={params.locale} />
    </div>
  );
}
