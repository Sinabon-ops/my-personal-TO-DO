import { PrismaClient, TaskStatus, TaskPriority } from '@prisma/client';
import { addHours } from 'date-fns';

const prisma = new PrismaClient();

async function main() {
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@mytodo.local' },
    update: {},
    create: {
      email: 'demo@mytodo.local',
      name: 'Demo User',
      timezone: 'Asia/Almaty'
    }
  });

  const existing = await prisma.task.count({ where: { userId: demoUser.id } });
  if (existing === 0) {
    const now = new Date();
    await prisma.task.createMany({
      data: [
        {
          title: 'Welcome to My To-Do',
          description: 'Drag me around the calendar to reschedule.',
          startAt: now,
          endAt: addHours(now, 2),
          status: TaskStatus.todo,
          priority: TaskPriority.medium,
          tags: ['demo'],
          timezone: 'Asia/Almaty',
          userId: demoUser.id
        },
        {
          title: 'Team sync',
          description: 'Weekly recurring meeting.',
          startAt: addHours(now, 24),
          endAt: addHours(now, 25),
          status: TaskStatus.todo,
          priority: TaskPriority.high,
          tags: ['meeting'],
          recurrence: 'FREQ=WEEKLY;BYDAY=MO',
          timezone: 'Asia/Almaty',
          userId: demoUser.id
        }
      ]
    });
  }

  const demoTasks = await prisma.task.count({ where: { userId: null } });
  if (demoTasks === 0) {
    const now = new Date();
    await prisma.task.create({
      data: {
        title: 'Try the calendar',
        description: 'This task is available without sign-in as demo.',
        startAt: now,
        endAt: addHours(now, 1),
        tags: ['demo'],
        timezone: 'Asia/Almaty'
      }
    });
  }

  console.log('Seed completed');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
