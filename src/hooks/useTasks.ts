'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Task } from '@prisma/client';

export type TaskFilters = {
  status?: string;
  priority?: string;
  tag?: string;
  from?: string;
  to?: string;
};

async function fetchTasks(filters: TaskFilters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  const response = await fetch(`/api/tasks?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to load tasks');
  }
  const data = (await response.json()) as Task[];
  return data.map((task) => ({
    ...task,
    startAt: new Date(task.startAt),
    endAt: new Date(task.endAt),
    createdAt: new Date(task.createdAt),
    updatedAt: new Date(task.updatedAt)
  }));
}

export function useTasks(filters: TaskFilters = {}) {
  const queryClient = useQueryClient();

  const queryKey = ['tasks', filters];
  const query = useQuery({
    queryKey,
    queryFn: () => fetchTasks(filters)
  });

  const updateTask = useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: Partial<Task> }) => {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        throw new Error('Failed to update task');
      }
      return (await response.json()) as Task;
    },
    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<Task[]>(queryKey);
      if (previous) {
        queryClient.setQueryData<Task[]>(queryKey, (old) =>
          old?.map((task) => (task.id === id ? { ...task, ...payload } : task)) ?? []
        );
      }
      return { previous };
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(queryKey, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    }
  });

  const deleteTask = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        throw new Error('Failed to delete task');
      }
      return id;
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<Task[]>(queryKey);
      if (previous) {
        queryClient.setQueryData<Task[]>(queryKey, (old) => old?.filter((task) => task.id !== id) ?? []);
      }
      return { previous };
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) {
        queryClient.setQueryData(queryKey, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    }
  });

  const createTask = useMutation({
    mutationFn: async (payload: Partial<Task>) => {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        throw new Error('Failed to create task');
      }
      return (await response.json()) as Task;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    }
  });

  return {
    ...query,
    createTask,
    updateTask,
    deleteTask
  };
}
