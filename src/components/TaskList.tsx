import { CheckCircle2, ClipboardList, ListChecks } from 'lucide-react';
import { FilterType, Task } from '../types/task';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  totalCount: number;
  activeFilter: FilterType;
  onToggleTask: (id: string) => void;
  onEditTask: (id: string, title: string) => void;
  onDeleteTask: (id: string) => void;
  onFocusInput: () => void;
  onResetFilter: () => void;
}

export function TaskList({
  tasks,
  totalCount,
  activeFilter,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  onFocusInput,
  onResetFilter,
}: TaskListProps) {
  if (tasks.length === 0) {
    if (totalCount === 0) {
      return (
        <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1d2230] text-[#8891a6]"
            aria-hidden="true"
          >
            <ClipboardList className="h-6 w-6" strokeWidth={1.8} />
          </div>
          <h3 className="mt-4 text-base font-semibold text-[#eef0f4]">No tasks yet</h3>
          <p className="mt-1.5 max-w-xs text-sm text-[#8891a6]">
            Add your first task above to start organizing your day.
          </p>
          <button
            type="button"
            onClick={onFocusInput}
            className="mt-5 inline-flex h-9 items-center justify-center rounded-lg border border-[#2f3548] bg-[#1c202c] px-4 text-xs font-medium text-[#eef0f4] transition-colors duration-150 hover:border-blue-400/50 hover:text-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap cursor-pointer"
          >
            Add a task
          </button>
        </div>
      );
    }

    if (activeFilter === 'active') {
      return (
        <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/12 text-blue-400"
            aria-hidden="true"
          >
            <CheckCircle2 className="h-6 w-6" strokeWidth={1.8} />
          </div>
          <h3 className="mt-4 text-base font-semibold text-[#eef0f4]">All caught up</h3>
          <p className="mt-1.5 max-w-xs text-sm text-[#8891a6]">
            Every task on your list is marked complete.
          </p>
          <button
            type="button"
            onClick={onResetFilter}
            className="mt-5 inline-flex h-9 items-center justify-center rounded-lg border border-[#2f3548] bg-[#1c202c] px-4 text-xs font-medium text-[#eef0f4] transition-colors duration-150 hover:border-blue-400/50 hover:text-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap cursor-pointer"
          >
            View all tasks
          </button>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/12 text-violet-400"
          aria-hidden="true"
        >
          <ListChecks className="h-6 w-6" strokeWidth={1.8} />
        </div>
        <h3 className="mt-4 text-base font-semibold text-[#eef0f4]">
          No completed tasks yet
        </h3>
        <p className="mt-1.5 max-w-xs text-sm text-[#8891a6]">
          Check off a task to track your progress here.
        </p>
        <button
          type="button"
          onClick={onResetFilter}
          className="mt-5 inline-flex h-9 items-center justify-center rounded-lg border border-[#2f3548] bg-[#1c202c] px-4 text-xs font-medium text-[#eef0f4] transition-colors duration-150 hover:border-blue-400/50 hover:text-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap cursor-pointer"
        >
          View all tasks
        </button>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-[#202432]" aria-label="Task list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}
