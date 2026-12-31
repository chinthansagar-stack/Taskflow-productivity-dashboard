import { CheckCircle2, Clock, ListTodo } from 'lucide-react';

interface SummaryCardsProps {
  total: number;
  completed: number;
  pending: number;
}

export function SummaryCards({ total, completed, pending }: SummaryCardsProps) {
  const cards = [
    {
      label: 'Total',
      value: total,
      caption: total === 1 ? 'task in your list' : 'tasks in your list',
      icon: ListTodo,
      accentText: 'text-[#f3f5f9]',
      iconColor: 'text-[#949cb0]',
      iconBg: 'bg-[#1f2432]',
    },
    {
      label: 'Completed',
      value: completed,
      caption: completed === 1 ? 'finished today' : 'finished so far',
      icon: CheckCircle2,
      accentText: 'text-blue-400',
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/12',
    },
    {
      label: 'Pending',
      value: pending,
      caption: pending === 1 ? 'remaining to finish' : 'remaining today',
      icon: Clock,
      accentText: 'text-violet-400',
      iconColor: 'text-violet-400',
      iconBg: 'bg-violet-500/12',
    },
  ];

  return (
    <section
      aria-label="Task summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article
            key={card.label}
            className="flex flex-col justify-between rounded-xl border border-[#232735] bg-[#151821] p-5 transition-colors duration-150 hover:border-[#2e3447]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-[#9ca4b8]">{card.label}</span>
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${card.iconBg} ${card.iconColor}`}
                aria-hidden="true"
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              </div>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span
                className={`font-mono text-3xl font-semibold tabular-nums tracking-tight ${card.accentText}`}
              >
                {card.value}
              </span>
              <span className="text-xs text-[#8891a6] truncate">{card.caption}</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
