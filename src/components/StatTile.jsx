import { cn } from '@/lib/utils';

export default function StatTile({ label, value, unit, hint, icon: Icon, accent }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3.5">
      <div className="flex items-center justify-between">
        <span className="stat-label">{label}</span>
        {Icon ? <Icon className={cn('h-3.5 w-3.5', accent ? 'text-primary' : 'text-muted-foreground/70')} /> : null}
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="num-display text-2xl font-semibold leading-none">{value}</span>
        {unit ? <span className="text-xs text-muted-foreground">{unit}</span> : null}
      </div>
      {hint ? <p className="mt-1 text-[11px] leading-snug text-muted-foreground/80">{hint}</p> : null}
    </div>
  );
}