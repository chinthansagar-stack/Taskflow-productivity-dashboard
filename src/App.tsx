import { useEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { SummaryCards } from './components/SummaryCards';
import { TaskFilters } from './components/TaskFilters';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { FilterType, Task, TaskPriority } from './types/task';
import { generateTaskId, loadTasks, saveTasks } from './utils/storage';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [filter, setFilter] = useState<FilterType>('all');
  const taskInputRef = useRef<HTMLInputElement>(null);

  // Save tasks to browser localStorage whenever the list changes.
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const counts = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    const all = tasks.length;
    const active = all - completed;
    return { all, active, completed };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === 'active') {
      return tasks.filter((task) => !task.completed);
    }
    if (filter === 'completed') {
      return tasks.filter((task) => task.completed);
    }
    return tasks;
  }, [tasks, filter]);

  function handleAddTask(title: string, priority: TaskPriority) {
    const newTask: Task = {
      id: generateTaskId(),
      title,
      completed: false,
      priority,
      createdAt: new Date().toISOString(),
    };

    setTasks((current) => [newTask, ...current]);
    if (filter === 'completed') {
      setFilter('all');
    }
  }

  function handleEditTask(id: string, title: string) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, title } : task))
    );
  }

  function handleToggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleDeleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function handleClearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed));
    if (filter === 'completed') {
      setFilter('all');
    }
  }

  function handleFocusInput() {
    taskInputRef.current?.focus();
  }

  return (
    <div className="min-h-screen text-[#eef0f4]">
      <main className="mx-auto flex w-full max-w-[960px] flex-col gap-6 px-4 py-8 sm:px-8 sm:py-12">
        <Header />

        <SummaryCards
          total={counts.all}
          completed={counts.completed}
          pending={counts.active}
        />

        <ProgressBar completed={counts.completed} total={counts.all} />

        <TaskForm onAddTask={handleAddTask} inputRef={taskInputRef} />

        <section
          aria-label="Tasks"
          className="overflow-hidden rounded-xl border border-[#232735] bg-[#151821]"
        >
          <TaskFilters
            activeFilter={filter}
            onFilterChange={setFilter}
            counts={counts}
            onClearCompleted={handleClearCompleted}
          />
          <TaskList
            tasks={filteredTasks}
            totalCount={counts.all}
            activeFilter={filter}
            onToggleTask={handleToggleTask}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onFocusInput={handleFocusInput}
            onResetFilter={() => setFilter('all')}
          />
        </section>

        <footer className="pt-2 text-center text-xs text-[#6f788e]">
          Tasks are saved automatically in your browser.
        </footer>
      </main>
    </div>
  );
}
