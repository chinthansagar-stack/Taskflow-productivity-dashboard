import { FormEvent, RefObject, useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { TaskPriority } from '../types/task';

interface TaskFormProps {
  onAddTask: (title: string, priority: TaskPriority) => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

export function TaskForm({ onAddTask, inputRef }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = title.trim();

    if (!trimmed) {
      setError('Please enter a task description.');
      inputRef.current?.focus();
      return;
    }

    onAddTask(trimmed, priority);
    setTitle('');
    setPriority('medium');
    setError('');
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="new-task-input" className="sr-only">
            New task title
          </label>
          <input
            ref={inputRef}
            id="new-task-input"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (error) {
                setError('');
              }
            }}
            placeholder="Add a new task for today..."
            maxLength={140}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? 'task-input-error' : undefined}
            className={`h-11 w-full rounded-xl border bg-[#151821] px-4 text-sm text-[#f3f5f9] placeholder-[#737c91] transition-colors duration-150 focus:outline-none focus-visible:ring-2 ${
              error
                ? 'border-rose-400/60 focus-visible:ring-rose-500/40'
                : 'border-[#232735] hover:border-[#2f3548] focus-visible:border-blue-500/60 focus-visible:ring-blue-500/35'
            }`}
          />
        </div>

        <div className="flex gap-3">
          <div className="relative flex-1 sm:flex-none">
            <label htmlFor="new-task-priority" className="sr-only">
              Task priority
            </label>
            <select
              id="new-task-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value as TaskPriority)}
              className="h-11 w-full appearance-none rounded-xl border border-[#232735] bg-[#151821] pl-3.5 pr-9 text-sm text-[#eef0f4] transition-colors duration-150 hover:border-[#2f3548] focus:outline-none focus-visible:border-blue-500/60 focus-visible:ring-2 focus-visible:ring-blue-500/35 sm:w-[126px] cursor-pointer"
            >
              <option value="low" className="bg-[#151821] text-[#eef0f4]">
                Low
              </option>
              <option value="medium" className="bg-[#151821] text-[#eef0f4]">
                Medium
              </option>
              <option value="high" className="bg-[#151821] text-[#eef0f4]">
                High
              </option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8891a6]"
              aria-hidden="true"
            />
          </div>

          <button
            type="submit"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-500 active:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e1015] whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
            Add Task
          </button>
        </div>
      </div>

      {error && (
        <p id="task-input-error" role="alert" className="mt-2 text-xs text-rose-400">
          {error}
        </p>
      )}
    </form>
  );
}
