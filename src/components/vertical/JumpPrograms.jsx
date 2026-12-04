import { CalendarCheck, Play, StopCircle } from 'lucide-react';
import { JUMP_PROGRAMS } from '@/data/verticalPrograms';
import { focusLabel } from '@/lib/workoutGenerator';
import { formatDate } from '@/lib/date';
import { cn } from '@/lib/utils';

export default function JumpPrograms({ profile, updateProfile, onStartWeek }) {
  const activeId = profile.jumpProgram;
  const active = JUMP_PROGRAMS.find((p) => p.id === activeId);

  const startProgram = (program) => {
    updateProfile({ jumpProgram: program.id, jumpProgramStart: new Date().toISOString() });
  };

  const weekIndex = (() => {
    if (!profile.jumpProgramStart || !active) return 1;
    const days = Math.floor((Date.now() - new Date(profile.jumpProgramStart).getTime()) / 86400000);
    return Math.min(active.weeks, Math.max(1, Math.floor(days / 7) + 1));
  })();

  return (
    <section className="space-y-3">
      <div className="flex items-end justify-between">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Jump programs</h2>
        <span className="text-[10.5px] text-muted-foreground">4 · 8 · 12 weeks</span>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {JUMP_PROGRAMS.map((program) => (
          <div
            key={program.id}
            className={cn(
              'rounded-xl border p-3.5',
              activeId === program.id ? 'border-primary/50 bg-primary/5' : 'border-border bg-card',
            )}
          >
            <p className="font-heading text-[15px] font-semibold uppercase leading-tight">{program.name}</p>
            <p className="mt-1 text-[10.5px] uppercase tracking-wider text-muted-foreground">{program.level}</p>
            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{program.summary}</p>
            <button
              onClick={() => (activeId === program.id ? updateProfile({ jumpProgram: null, jumpProgramStart: null }) : startProgram(program))}
              className={cn(
                'mt-3 flex w-full items-center justify-center gap-1.5 rounded-md py-2 text-[10.5px] font-bold uppercase tracking-wider',
                activeId === program.id
                  ? 'border border-border text-muted-foreground'
                  : 'bg-primary text-primary-foreground',
              )}
            >
              {activeId === program.id ? <><StopCircle className="h-3 w-3" /> End program</> : <><Play className="h-3 w-3 fill-current" /> Start</>}
            </button>
          </div>
        ))}
      </div>

      {active ? (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <p className="text-[12px] font-medium">Week {weekIndex} of {active.weeks}</p>
              <p className="text-[10.5px] text-muted-foreground">
                {profile.jumpProgramStart ? `Started ${formatDate(profile.jumpProgramStart)}` : 'Not started yet'}
              </p>
            </div>
            <span className="flex items-center gap-1 text-[10.5px] text-primary">
              <CalendarCheck className="h-3 w-3" /> {active.name}
            </span>
          </div>
          <ul className="divide-y divide-border">
            {active.structure.map((week) => (
              <li key={week.n} className={cn('px-4 py-3', week.n === weekIndex && 'bg-primary/5')}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium">
                      <span className="num-display mr-1.5 text-muted-foreground">W{week.n}</span>
                      {week.title}
                    </p>
                    <p className="mt-0.5 text-[10.5px] uppercase tracking-wider text-muted-foreground">{focusLabel(week.focus)}</p>
                  </div>
                  <button
                    onClick={() => onStartWeek(week)}
                    className="flex shrink-0 items-center gap-1 rounded-md border border-primary/40 px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-primary"
                  >
                    <Play className="h-3 w-3 fill-current" /> Train
                  </button>
                </div>
                <ul className="mt-2 space-y-1">
                  {week.points.map((point) => (
                    <li key={point} className="flex gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                {week.checkpoint ? (
                  <p className="mt-2 rounded-md border border-border px-2.5 py-1.5 text-[10.5px] text-primary">
                    {week.checkpoint}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}