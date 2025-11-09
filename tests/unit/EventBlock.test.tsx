import { render, screen } from '@testing-library/react';
import { describe, it } from 'vitest';
import EventBlock from '@/app/[locale]/(authenticated)/calendar/components/EventBlock';

const event = {
  id: '1',
  title: 'Test event',
  description: 'Details',
  startAt: new Date(),
  endAt: new Date(),
  allDay: false,
  status: 'todo',
  priority: 'medium',
  tags: [],
  recurrence: null,
  timezone: 'Asia/Almaty',
  createdAt: new Date(),
  updatedAt: new Date(),
  userId: null
};

describe('EventBlock', () => {
  it('renders event title', () => {
    render(
      <EventBlock
        event={event}
        setNodeRef={() => undefined}
        attributes={{}}
        listeners={{}}
        transform={null}
        top={0}
        height={100}
        onResize={() => undefined}
        onSelect={() => undefined}
        isSelected={false}
      />
    );
    screen.getByText('Test event');
  });
});
