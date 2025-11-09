import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { taskCreateSchema } from '@/lib/validators/task';
import { DEFAULT_TIMEZONE } from '@/lib/timezone';

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const priority = searchParams.get('priority');
  const tag = searchParams.get('tag');
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  const where: any = {};
  if (session?.user?.id) {
    where.userId = session.user.id;
  } else {
    where.userId = null;
  }
  if (status) where.status = status;
  if (priority) where.priority = priority;
  if (tag) where.tags = { has: tag };
  if (from || to) {
    where.AND = [];
    if (from) {
      where.AND.push({ startAt: { gte: new Date(from) } });
    }
    if (to) {
      where.AND.push({ endAt: { lte: new Date(to) } });
    }
  }

  const tasks = await db.task.findMany({
    where,
    orderBy: { startAt: 'asc' }
  });

  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  const body = await request.json();

  const parseResult = taskCreateSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json({ error: parseResult.error.flatten() }, { status: 400 });
  }

  const data = parseResult.data;

  const task = await db.task.create({
    data: {
      title: data.title,
      description: data.description ?? undefined,
      startAt: data.startAt,
      endAt: data.endAt,
      allDay: data.allDay ?? false,
      status: data.status,
      priority: data.priority,
      tags: data.tags ?? [],
      recurrence: data.recurrence ?? null,
      timezone: data.timezone ?? session?.user?.timezone ?? DEFAULT_TIMEZONE,
      userId: session?.user?.id ?? null
    }
  });

  return NextResponse.json(task, { status: 201 });
}
