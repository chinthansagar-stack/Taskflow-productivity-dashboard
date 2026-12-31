import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Check, Pencil, Trash2, X } from 'lucide-react';
import { Task, TaskPriority } from '../types/task';
import { formatTaskTimestamp } from '../utils/formatDate';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_STYLES: Record<TaskPriority, { label: string; dot: string; text: string }> = {
  low: {
    label: 'Low',
    dot: 'bg-emerald-400',
    text: 'text-emerald-300/90',
  },
  medium: {
    label: 'Medium',
    dot: 'bg-amber-400',
    text: 'text-amber-300/90',
  },
  high: {
    label: 'High',
    dot: 'bg-rose-400',
    text: 'text-rose-300/90',
  },
};

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [editError, setEditError] = useState('');
  const editInputRef = useRef<HTMLInputElement>(null);

  const timestampLabel = formatTaskTimestamp(task.createdAt);
  const priorityMeta = PRIORITY_STYLES[task.priority] ?? PRIORITY_STYLES.medium;

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
      editInputRef.current?.select();
    }
  }, [isEditing]);

  function startEditing() {
    setDraftTitle(task.title);
    setEditError('');
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraftTitle(task.title);
    setEditError('');
    setIsEditing(false);
  }

  function saveEditing() {
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setEditError('Task title cannot be empty.');
      editInputRef.current?.focus();
      return;
    }

    if (trimmed !== task.title) {
      onEdit(task.id, trimmed);
    }
    setEditError('');
    setIsEditing(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault();
      saveEditing();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      cancelEditing();
    }
  }

  return (
    <li className="animate-task-enter group flex items-center gap-2 px-3 py-2.5 transition-colors duration-150 hover:bg-[#1a1e29] sm:gap-3 sm:px-5 sm:py-3">
      <button
        type="button"
        role="checkbox"
        aria-checked={task.completed}
        aria-label={
          task.completed
            ? `Mark "${task.title}" as pending`
            : `Mark "${task.title}" as completed`
        }
        onClick={() => onToggle(task.id)}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
      >
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors duration-150 ${
            task.completed
              ? 'border-blue-500/80 bg-gradient-to-br from-blue-500 to-violet-500 text-white'
              : 'border-[#384056] bg-transparent group-hover:border-blue-400/70'
          }`}
        >
          {task.completed && <Check className="h-3.5 w-3.5" strokeWidth={2.8} />}
        </span>
      </button>

      <div className="min-w-0 flex-1 py-1">
        {isEditing ? (
          <div>
            <label htmlFor={`edit-task-${task.id}`} className="sr-only">
              Edit task title
            </label>
            <input
              ref={editInputRef}
              id={`edit-task-${task.id}`}
              type="text"
              value={draftTitle}
              maxLength={140}
              onChange={(event) => {
                setDraftTitle(event.target.value);
                if (editError) {
                  setEditError('');
                }
              }}
              onKeyDown={handleKeyDown}
              aria-invalid={editError ? 'true' : 'false'}
              className={`h-9 w-full rounded-lg border bg-[#0e1015] px-3 text-sm text-[#f3f5f9] focus:outline-none focus-visible:ring-2 ${
                editError
                  ? 'border-rose-400/60 focus-visible:ring-rose-500/40'
                  : 'border-blue-500/60 focus-visible:ring-blue-500/35'
              }`}
            />
            {editError && (
              <p role="alert" className="mt-1 text-xs text-rose-400">
                {editError}
              </p>
            )}
          </div>
        ) : (
          <p
            className={`break-words text-sm leading-snug transition-colors duration-150 sm:text-[0.9375rem] ${
              task.completed ? 'text-[#7c8499] line-through' : 'text-[#eef0f4]'
            }`}
          >
            {task.title}
          </p>
        )}

        <p className="mt-1 flex flex-wrap items-center text-xs text-[#737c91]">
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`h-2 w-2 rounded-full ${priorityMeta.dot}`}
              aria-hidden="true"
            />
            <span className={priorityMeta.text}>{priorityMeta.label}</span>
          </span>
          {timestampLabel && (
            <>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>{task.completed ? 'Completed' : 'Added'}</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">{timestampLabel}</span>
            </>
          )}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {isEditing ? (
          <>
            <button
              type="button"
              aria-label={`Save changes to "${task.title}"`}
              onClick={saveEditing}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-blue-400 transition-colors duration-150 hover:bg-blue-500/15 hover:text-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
            >
              <Check className="h-4 w-4" strokeWidth={2.4} />
            </button>
            <button
              type="button"
              aria-label="Cancel editing"
              onClick={cancelEditing}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#8891a6] transition-colors duration-150 hover:bg-[#232735] hover:text-[#eef0f4] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              aria-label={`Edit task "${task.title}"`}
              onClick={startEditing}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#737c91] transition-colors duration-150 hover:bg-blue-500/12 hover:text-blue-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
            >
              <Pencil className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label={`Delete task "${task.title}"`}
              onClick={() => onDelete(task.id)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-[#737c91] transition-colors duration-150 hover:bg-rose-500/12 hover:text-rose-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" strokeWidth={2} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
