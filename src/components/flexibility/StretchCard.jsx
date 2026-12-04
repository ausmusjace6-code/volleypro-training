import { Check, Clock, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function StretchCard({ stretch, index, active, done, onSelect, onStart, onToggleDone }) {
  return (
    <div
      className={cn(
        'rounded-xl border bg-card p-4 transition-colors',
        active ? 'border-primary/60' : 'border-border',
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            'num-display mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[12px] font-semibold',
            done ? 'bg-primary text-primary-foreground' : active ? 'bg-primary/15 text-primary' : 'bg-secondary text-muted-foreground',
          )}
        >
          {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : index + 1}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <button onClick={onSelect} className="text-left">
              <h3 className="text-[15px] font-semibold uppercase tracking-wide">{stretch.name}</h3>
              <p className="text-[11.5px] text-muted-foreground">{stretch.subtitle}</p>
            </button>
            <button
              onClick={onToggleDone}
              className={cn(
                'shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] transition-colors',
                done ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground',
              )}
            >
              {done ? 'Done' : 'Mark'}
            </button>
          </div>

          <ol className="mt-2.5 space-y-1">
            {stretch.steps.map((step, i) => (
              <li key={i} className="flex gap-2 text-[12.5px] leading-snug text-muted-foreground">
                <span className="num-display shrink-0 text-primary/70">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <Clock className="h-3 w-3" /> {stretch.duration}
            </span>
            <button
              onClick={onStart}
              className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Play className="h-3 w-3" /> Start
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}