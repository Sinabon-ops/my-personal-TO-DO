import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const { timezone, workStartHour, workEndHour, theme, language } = body;

  const user = await db.user.update({
    where: { id: session.user.id },
    data: {
      timezone,
      workStartHour,
      workEndHour,
      theme,
      language
    }
  });

  return NextResponse.json(user);
}
