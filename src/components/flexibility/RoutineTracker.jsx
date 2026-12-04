import { Flame, History, Repeat } from 'lucide-react';
import { toKey, lastNDays, formatDate, shortDay } from '@/lib/date';
import { cn } from '@/lib/utils';
import StatTile from '@/components/StatTile';

function routineStreak(sessions) {
  const days = new Set(sessions.map((s) => toKey(s.date)));
  if (!days.size) return 0;
  let cursor = new Date();
  if (!days.has(toKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(toKey(cursor))) return 0;
  }
  let streak = 0;
  while (days.has(toKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export default function RoutineTracker({ sessions, doneCount, total }) {
  const days = new Set(sessions.map((s) => toKey(s.date)));
  const recent = lastNDays(14);
  const last = sessions.length
    ? [...sessions].sort((a, b) => new Date(b.date) - new Date(a.date))[0]
    : null;
  const minutes = sessions.reduce((sum, s) => sum + (s.minutes || 0), 0);

  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Routine tracker</h2>
        <span className="num-display text-[12px] text-primary">{doneCount}/{total} checked</span>
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${total ? (doneCount / total) * 100 : 0}%` }}
        />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatTile label="Routines" value={sessions.length} icon={Repeat} accent />
        <StatTile label="Day streak" value={routineStreak(sessions)} icon={Flame} />
        <StatTile label="Minutes" value={minutes} unit="min" icon={History} />
      </div>

      <div className="mt-3">
        <p className="stat-label">Last 14 days</p>
        <div className="mt-2 flex items-end justify-between gap-1">
          {recent.map((key) => (
            <div key={key} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={cn(
                  'h-7 w-full rounded-[3px]',
                  days.has(key) ? 'bg-primary' : 'bg-secondary',
                  key === toKey(new Date()) && !days.has(key) && 'border border-dashed border-primary/40',
                )}
              />
              <span className="text-[8.5px] uppercase text-muted-foreground/70">{shortDay(key)[0]}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          {last ? `Last routine: ${formatDate(last.date)}` : 'No routine logged yet. Finish one to start the tracker.'}
        </p>
      </div>
    </section>
  );
}