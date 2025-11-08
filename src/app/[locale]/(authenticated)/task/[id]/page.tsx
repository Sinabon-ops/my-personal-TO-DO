import { notFound } from 'next/navigation';
import { db } from '@/lib/db';
import TaskEditor from './TaskEditor';

export default async function TaskPage({ params }: { params: { id: string; locale: string } }) {
  const task = await db.task.findUnique({ where: { id: params.id } });
  if (!task) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-6">
      <TaskEditor task={task} />
    </div>
  );
}
