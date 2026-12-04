import { Check } from 'lucide-react';
import { todayKey, DAY_KEYS, toKey } from '@/lib/date';
import { cn } from '@/lib/utils';

const LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function WeekStrip({ weekKeys, completions, schedule }) {
  const today = todayKey();
  const doneSet = new Set(
    (completions || []).filter((c) => weekKeys.includes(toKey(c.date))).map((c) => toKey(c.date)),
  );

  return (
    <div className="grid grid-cols-7 gap-1.5">
      {weekKeys.map((key, i) => {
        const day = DAY_KEYS[i];
        const slot = schedule?.[day] || {};
        const isToday = key === today;
        const isFuture = key > today;
        const done = doneSet.has(key);
        const isRest = slot.type === 'rest' || slot.type === 'recovery';
        return (
          <div
            key={key}
            className={cn(
              'flex flex-col items-center gap-1.5 rounded-lg border px-1 py-2.5 transition-colors',
              isToday ? 'border-primary/60 bg-primary/5' : 'border-border bg-card',
              isFuture && !isToday && 'opacity-50',
            )}
          >
            <span className={cn('text-[10px] uppercase tracking-widest', isToday ? 'text-primary' : 'text-muted-foreground')}>
              {LABELS[i]}
            </span>
            <span
              className={cn(
                'flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold',
                done ? 'bg-primary text-primary-foreground' : isRest ? 'border border-dashed border-border text-muted-foreground' : 'bg-secondary text-foreground/80',
              )}
            >
              {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : isRest ? '–' : ''}
            </span>
            <span className="text-[9px] uppercase tracking-wide text-muted-foreground">
              {done ? 'Done' : isRest ? 'Rest' : slot.type === 'training' ? 'Train' : '—'}
            </span>
          </div>
        );
      })}
    </div>
  );
}