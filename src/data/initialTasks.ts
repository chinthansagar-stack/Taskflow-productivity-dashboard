import { Task } from '../types/task';

export function createInitialTasks(): Task[] {
  const now = Date.now();

  return [
    {
      id: 'sample-task-1',
      title: 'Review today’s priorities and schedule focus blocks',
      completed: true,
      priority: 'medium',
      createdAt: new Date(now - 1000 * 60 * 95).toISOString(),
    },
    {
      id: 'sample-task-2',
      title: 'Finish project documentation and share update notes',
      completed: false,
      priority: 'high',
      createdAt: new Date(now - 1000 * 60 * 40).toISOString(),
    },
    {
      id: 'sample-task-3',
      title: 'Reply to pending emails and organize tomorrow’s list',
      completed: false,
      priority: 'low',
      createdAt: new Date(now - 1000 * 60 * 15).toISOString(),
    },
  ];
}
