import { FilterType } from '../types/task';

interface TaskFiltersProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

const FILTER_OPTIONS: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export function TaskFilters({
  activeFilter,
  onFilterChange,
  counts,
  onClearCompleted,
}: TaskFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#232735] px-4 py-3 sm:px-5">
      <div
        role="tablist"
        aria-label="Filter tasks"
        className="inline-flex items-center gap-1 rounded-lg bg-[#0e1015] p-1"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = activeFilter === option.value;
          const count = counts[option.value];

          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onFilterChange(option.value)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#222738] text-[#f3f5f9]'
                  : 'text-[#8e96ab] hover:text-[#d5dae6]'
              }`}
            >
              <span>{option.label}</span>
              <span
                className={`font-mono tabular-nums ${
                  isSelected ? 'text-blue-300' : 'text-[#6c7489]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {counts.completed > 0 && (
        <button
          type="button"
          onClick={onClearCompleted}
          className="h-8 rounded-lg px-2.5 text-xs font-medium text-[#8e96ab] transition-colors duration-150 hover:bg-[#1e2330] hover:text-rose-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}
