import { CheckSquare } from 'lucide-react';
import { formatHeaderDate } from '../utils/formatDate';

interface HeaderProps {
  today?: Date;
}

export function Header({ today = new Date() }: HeaderProps) {
  const formattedDate = formatHeaderDate(today);

  return (
    <header className="flex flex-col gap-3 border-b border-[#232735] pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-center gap-3.5">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/25 border border-blue-400/25 text-blue-300"
          aria-hidden="true"
        >
          <CheckSquare className="h-5 w-5" strokeWidth={2.2} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#f3f5f9] sm:text-[1.75rem]">
            TaskFlow
          </h1>
          <p className="text-sm text-[#949cb0]">Personal daily task dashboard</p>
        </div>
      </div>

      <time
        dateTime={today.toISOString().split('T')[0]}
        className="text-sm font-medium text-[#b4bccf] whitespace-nowrap shrink-0"
      >
        {formattedDate}
      </time>
    </header>
  );
}
