import { Play, Timer, Layers, ChevronRight, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function WorkoutSummaryCard({ workout, onStart, onOpen, restDay }) {
  const itemCount = workout.blocks.reduce((s, b) => s + b.items.length, 0);
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card">
      <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
      <div className="relative p-5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
            {restDay ? 'Recovery Session' : "Today's Session"}
          </span>
          {restDay ? (
            <span className="flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
              <Moon className="h-3 w-3" /> Rest day
            </span>
          ) : null}
        </div>

        <h2 className="mt-2.5 font-heading text-[30px] font-semibold uppercase leading-none tracking-tight">
          {workout.title}
        </h2>
        <p className="mt-2 max-w-md text-[13px] leading-relaxed text-muted-foreground">{workout.objective}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5"><Timer className="h-3.5 w-3.5" /> {workout.minutes} min</span>
          <span className="flex items-center gap-1.5"><Layers className="h-3.5 w-3.5" /> {itemCount} exercises</span>
          <span className="rounded border border-border px-1.5 py-0.5 uppercase tracking-wide">{workout.difficulty}</span>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <button
            onClick={() => onStart(workout)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-transform active:scale-[0.99]"
          >
            <Play className="h-4 w-4 fill-current" /> {restDay ? 'Start recovery session' : "Start today's workout"}
          </button>
          {onOpen ? (
            <button
              onClick={() => onOpen(workout)}
              className={cn('flex h-[50px] w-[50px] items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground')}
              aria-label="View session details"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}