interface ProgressBarProps {
  completed: number;
  total: number;
}

export function ProgressBar({ completed, total }: ProgressBarProps) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  const progressRatio = total === 0 ? 0 : completed / total;

  return (
    <section
      aria-label="Daily progress"
      className="rounded-xl border border-[#232735] bg-[#151821] p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <h2 className="text-sm font-semibold text-[#eef0f4]">Daily Progress</h2>
          <span className="text-xs text-[#8891a6] tabular-nums">
            {total === 0
              ? 'Add tasks to track progress'
              : `${completed} of ${total} completed`}
          </span>
        </div>

        <span className="font-mono text-sm font-semibold tabular-nums text-blue-300">
          {percentage}%
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Task completion progress"
        className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-[#222634]"
      >
        <div
          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${progressRatio})` }}
        />
      </div>
    </section>
  );
}
