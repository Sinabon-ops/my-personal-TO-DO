import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { taskUpdateSchema } from '@/lib/validators/task';

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  const task = await db.task.findFirst({
    where: {
      id: params.id,
      OR: [{ userId: session?.user?.id ?? null }]
    }
  });
  if (!task) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json(task);
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const parseResult = taskUpdateSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json({ error: parseResult.error.flatten() }, { status: 400 });
  }

  const data = parseResult.data;

  const existing = await db.task.findFirst({
    where: { id: params.id, userId: session.user.id }
  });
  if (!existing) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const task = await db.task.update({
    where: { id: params.id },
    data: {
      ...data,
      description: data.description ?? undefined,
      recurrence: data.recurrence ?? undefined,
      tags: data.tags ?? undefined
    }
  });

  return NextResponse.json(task);
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const existing = await db.task.findFirst({
    where: { id: params.id, userId: session.user.id }
  });
  if (!existing) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  await db.task.delete({ where: { id: params.id } });
  return new NextResponse(null, { status: 204 });
}
