import { cn } from '@/lib/utils';

export default function BalanceBars({ items, limit = 13 }) {
  const shown = items.slice(0, limit);
  return (
    <div className="space-y-2">
      {shown.map((area) => (
        <div key={area.id} className="flex items-center gap-2.5">
          <span className={cn('w-[42%] shrink-0 truncate text-[11.5px]', area.count ? 'text-foreground' : 'text-muted-foreground')}>
            {area.label}
          </span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
            <div
              className={cn('h-full rounded-full transition-all', area.count ? 'bg-primary' : 'bg-transparent')}
              style={{ width: `${Math.max(area.count ? 6 : 0, area.pct)}%` }}
            />
          </div>
          <span className="num-display w-6 shrink-0 text-right text-[11px] text-muted-foreground">{area.count}</span>
        </div>
      ))}
    </div>
  );
}