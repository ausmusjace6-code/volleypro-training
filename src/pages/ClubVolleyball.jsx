import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Play, ShieldAlert, Timer } from 'lucide-react';
import {
  ROUTINE,
  ROUTINE_HOW_TO,
  ROUTINE_MINUTES,
  ROUTINE_SAFETY,
  ROUTINE_SUBTITLE,
  ROUTINE_TITLE,
} from '@/data/flexibilityRoutine';
import { useStore } from '@/lib/store';
import TimerRing from '@/components/flexibility/TimerRing';
import StretchCard from '@/components/flexibility/StretchCard';
import RoutineTracker from '@/components/flexibility/RoutineTracker';

export default function ClubVolleyball() {
  const { state, logCompletion } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [side, setSide] = useState(1);
  const [seconds, setSeconds] = useState(ROUTINE[0].seconds);
  const [running, setRunning] = useState(false);
  const [doneIds, setDoneIds] = useState([]);
  const [finished, setFinished] = useState(false);

  const stretch = ROUTINE[activeIndex];
  const sessions = useMemo(
    () => (state.completions || []).filter((c) => c.type === 'flex'),
    [state.completions],
  );

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || finished || seconds > 0) return;
    if (side === 1 && stretch.sides === 2) {
      setSide(2);
      setSeconds(stretch.seconds);
      return;
    }
    completeCurrent();
  }, [seconds, running]);

  const finishRoutine = () => {
    setRunning(false);
    setFinished(true);
    logCompletion({
      type: 'flex',
      title: 'Flexibility routine',
      focus: 'mobility',
      minutes: ROUTINE_MINUTES,
      exercisesDone: ROUTINE.length,
    });
  };

  const completeCurrent = () => {
    setDoneIds((prev) => (prev.includes(stretch.id) ? prev : [...prev, stretch.id]));
    if (activeIndex === ROUTINE.length - 1) {
      finishRoutine();
      return;
    }
    const nextIndex = activeIndex + 1;
    setActiveIndex(nextIndex);
    setSide(1);
    setSeconds(ROUTINE[nextIndex].seconds);
  };

  const goTo = (index, autoplay) => {
    setActiveIndex(index);
    setSide(1);
    setSeconds(ROUTINE[index].seconds);
    setFinished(false);
    setRunning(autoplay);
  };

  const startRoutine = () => {
    setDoneIds([]);
    goTo(0, true);
  };

  const toggleDone = (id) => {
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-4 animate-fade-up">
      <header>
        <p className="stat-label">Club Volleyball</p>
        <h1 className="mt-1 text-3xl font-bold uppercase tracking-tight">{ROUTINE_TITLE}</h1>
        <p className="mt-1 text-[12.5px] text-muted-foreground">{ROUTINE_SUBTITLE}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ROUTINE_HOW_TO.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border px-2.5 py-1 text-[10.5px] text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>
      </header>

      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Timer className="h-3.5 w-3.5 text-primary" />
              <span className="stat-label">
                Stretch {activeIndex + 1} of {ROUTINE.length}
              </span>
            </div>
            <h2 className="mt-1.5 truncate text-xl font-semibold uppercase tracking-wide">{stretch.name}</h2>
            <p className="text-[11.5px] text-muted-foreground">{stretch.subtitle}</p>
          </div>
          <button
            onClick={startRoutine}
            className="shrink-0 rounded-lg bg-primary px-3 py-2 text-[10.5px] font-bold uppercase tracking-[0.1em] text-primary-foreground"
          >
            <Play className="mr-1 inline h-3 w-3" />
            Start
          </button>
        </div>

        <div className="mt-4">
          <TimerRing
            seconds={seconds}
            total={stretch.seconds}
            running={running}
            side={side}
            sides={stretch.sides}
            onToggle={() => {
              if (finished) {
                startRoutine();
                return;
              }
              setRunning((r) => !r);
            }}
            onReset={() => {
              setRunning(false);
              setSide(1);
              setSeconds(stretch.seconds);
            }}
            onNext={completeCurrent}
          />
        </div>

        {finished ? (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-3 py-2.5 text-[12px] text-primary">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Routine complete. Logged to your tracker.
          </div>
        ) : (
          <p className="mt-4 text-center text-[11px] text-muted-foreground">
            The timer moves through all {ROUTINE.length} stretches, {ROUTINE_MINUTES} min total.
          </p>
        )}
      </section>

      <RoutineTracker sessions={sessions} doneCount={doneIds.length} total={ROUTINE.length} />

      <section className="space-y-2.5">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Steps</h2>
        {ROUTINE.map((item, index) => (
          <StretchCard
            key={item.id}
            stretch={item}
            index={index}
            active={index === activeIndex}
            done={doneIds.includes(item.id)}
            onSelect={() => goTo(index, false)}
            onStart={() => goTo(index, true)}
            onToggleDone={() => toggleDone(item.id)}
          />
        ))}
      </section>

      <p className="flex items-start gap-2 rounded-lg border border-destructive/30 px-3 py-2.5 text-[11.5px] leading-snug text-destructive">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        {ROUTINE_SAFETY}
      </p>
    </div>
  );
}