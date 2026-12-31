import { createInitialTasks } from '../data/initialTasks';
import { Task, TaskPriority } from '../types/task';

const STORAGE_KEY = 'taskflow_tasks_v1';
const VALID_PRIORITIES: TaskPriority[] = ['low', 'medium', 'high'];

function normalizePriority(value: unknown): TaskPriority {
  if (typeof value === 'string' && VALID_PRIORITIES.includes(value as TaskPriority)) {
    return value as TaskPriority;
  }
  return 'medium';
}

function normalizeTask(value: unknown): Task | null {
  if (typeof value !== 'object' || value === null) {
    return null;
  }

  const candidate = value as Record<string, unknown>;
  if (
    typeof candidate.id !== 'string' ||
    typeof candidate.title !== 'string' ||
    typeof candidate.completed !== 'boolean' ||
    typeof candidate.createdAt !== 'string'
  ) {
    return null;
  }

  return {
    id: candidate.id,
    title: candidate.title,
    completed: candidate.completed,
    priority: normalizePriority(candidate.priority),
    createdAt: candidate.createdAt,
  };
}

/**
 * Loads saved tasks from browser localStorage.
 * Seeds three sample tasks only on a user's very first visit.
 */
export function loadTasks(): Task[] {
  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);

    if (rawValue === null) {
      const initialTasks = createInitialTasks();
      saveTasks(initialTasks);
      return initialTasks;
    }

    const parsed: unknown = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) {
      return createInitialTasks();
    }

    return parsed.map(normalizeTask).filter((task): task is Task => task !== null);
  } catch {
    return createInitialTasks();
  }
}

/**
 * Persists the current task list to browser localStorage.
 */
export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or privacy-mode errors so the UI remains usable.
  }
}

export function generateTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
