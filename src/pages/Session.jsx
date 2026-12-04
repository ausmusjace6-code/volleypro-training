import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Pause, Play, SkipForward, Check, ChevronLeft, ChevronRight, Timer, Info, Star, Flame, Clock } from 'lucide-react';
import { useStore } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function Session() {
  const { state, logCompletion } = useStore();
  const navigate = useNavigate();
  const workout = state.workoutCache;

  const items = useMemo(
    () => (workout?.blocks || []).flatMap((b) => b.items.map((i) => ({ ...i, blockLabel: b.label, blockType: b.type }))),
    [workout],
  );

  const [index, setIndex] = useState(0);
  const [setsDone, setSetsDone] = useState({});
  const [done, setDone] = useState({});
  const [skipped, setSkipped] = useState([]);
  const [rest, setRest] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [askingRating, setAskingRating] = useState(false);
  const [rating, setRating] = useState(0);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    if (paused || summary) return undefined;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [paused, summary]);

  useEffect(() => {
    if (!rest || rest.seconds <= 0) return undefined;
    const t = setTimeout(() => setRest((r) => (r ? { ...r, seconds: r.seconds - 1 } : null)), 1000);
    return () => clearTimeout(t);
  }, [rest]);

  if (!workout) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-sm text-muted-foreground">No session loaded.</p>
        <button onClick={() => navigate('/train')} className="rounded-lg bg-primary px-5 py-3 text-[13px] font-bold uppercase tracking-wider text-primary-foreground">
          Choose a workout
        </button>
      </div>
    );
  }

  const item = items[Math.min(index, items.length - 1)];
  const target = item?.sets || 1;
  const completedSets = setsDone[item?.key] || 0;
  const doneCount = Object.keys(done).length;
  const pct = Math.round((doneCount / Math.max(1, items.length)) * 100);

  const completeSet = () => {
    if (!item) return;
    const next = completedSets + 1;
    setSetsDone((s) => ({ ...s, [item.key]: next }));
    const restSeconds = item.rest || 45;
    if (next >= target) {
      setDone((d) => ({ ...d, [item.key]: true }));
      if (index < items.length - 1) setIndex(index + 1);
    }
    setRest({ seconds: restSeconds, total: restSeconds });
  };

  const goNext = () => {
    if (index < items.length - 1) setIndex(index + 1);
  };

  const skip = () => {
    if (item && !skipped.includes(item.key)) setSkipped((s) => [...s, item.key]);
    goNext();
  };

  const finish = () => {
    setAskingRating(true);
    setRest(null);
  };

  const submitRating = (value) => {
    const minutes = Math.max(1, Math.round(elapsed / 60));
    logCompletion({
      type: workout.logType || 'workout',
      refId: workout.id,
      title: workout.title,
      focus: workout.focus,
      minutes,
      rating: value,
      exercisesDone: doneCount,
      exercisesSkipped: skipped.length,
    });
    const base = workout.logType === 'drill' ? 18 : 60;
    setRating(value);
    setAskingRating(false);
    setSummary({ minutes, xp: base + Math.round(minutes / 2), done: doneCount, skipped: skipped.length });
  };

  if (summary) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5 py-10">
        <div className="w-full max-w-sm animate-fade-up rounded-xl border border-border bg-card p-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/15">
            <Check className="h-7 w-7 text-primary" strokeWidth={2.6} />
          </div>
          <h1 className="mt-4 font-heading text-2xl font-semibold uppercase tracking-tight">Session complete</h1>
          <p className="mt-1 text-[13px] text-muted-foreground">{workout.title}</p>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-border py-3">
              <p className="num-display text-xl font-semibold">{summary.minutes}</p>
              <p className="stat-label mt-0.5">Minutes</p>
            </div>
            <div className="rounded-lg border border-border py-3">
              <p className="num-display text-xl font-semibold">{summary.done}</p>
              <p className="stat-label mt-0.5">Exercises</p>
            </div>
            <div className="rounded-lg border border-primary/40 bg-primary/5 py-3">
              <p className="num-display text-xl font-semibold text-primary">+{summary.xp}</p>
              <p className="stat-label mt-0.5">XP</p>
            </div>
          </div>
          {summary.skipped > 0 ? (
            <p className="mt-3 text-[11px] text-muted-foreground">{summary.skipped} exercise(s) skipped — logged as-is.</p>
          ) : null}
          <button
            onClick={() => navigate('/')}
            className="mt-6 w-full rounded-lg bg-primary py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-primary-foreground"
          >
            Back to dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 px-4 py-3 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <button onClick={() => navigate(-1)} aria-label="Exit session" className="rounded-md p-1.5 text-muted-foreground hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate font-heading text-sm font-semibold uppercase tracking-wide">{workout.title}</p>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <div className="flex items-center gap-1 text-[11px] tabular-nums text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> {fmt(elapsed)}
          </div>
          <button onClick={() => setPaused((p) => !p)} aria-label="Pause workout" className="rounded-md p-1.5 text-muted-foreground hover:text-foreground">
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">{item?.blockLabel}</span>
          <span className="text-[11px] text-muted-foreground">
            {index + 1} of {items.length}
          </span>
        </div>

        {rest && rest.seconds > 0 ? (
          <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-primary/30 bg-primary/5 px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <Timer className="h-4 w-4 text-primary" />
              <div>
                <p className="stat-label">Rest</p>
                <p className="num-display text-base font-semibold leading-none">{fmt(rest.seconds)}</p>
              </div>
            </div>
            <button
              onClick={() => setRest(null)}
              className="rounded-md border border-border px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground"
            >
              Skip rest
            </button>
          </div>
        ) : null}

        <div className="mt-3 animate-slide-in rounded-xl border border-border bg-card p-5" key={item?.key}>
          <h1 className="font-heading text-[26px] font-semibold uppercase leading-tight tracking-tight">{item?.name}</h1>
          <p className="mt-1 text-[12px] text-muted-foreground">{item?.target}</p>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-border bg-background/40 px-3 py-2.5">
              <p className="stat-label">Sets</p>
              <p className="num-display mt-0.5 text-lg font-semibold">
                {completedSets}<span className="text-xs text-muted-foreground">/{target}</span>
              </p>
            </div>
            <div className="rounded-lg border border-border bg-background/40 px-3 py-2.5">
              <p className="stat-label">Reps</p>
              <p className="num-display mt-0.5 text-lg font-semibold">{item?.reps}</p>
            </div>
            <div className="rounded-lg border border-border bg-background/40 px-3 py-2.5">
              <p className="stat-label">Rest</p>
              <p className="num-display mt-0.5 text-lg font-semibold">{item?.rest}s</p>
            </div>
          </div>

          <ul className="mt-4 space-y-2">
            {(item?.cues || []).slice(0, 3).map((cue, i) => (
              <li key={i} className="flex gap-2 text-[12.5px] leading-relaxed text-muted-foreground">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                {cue}
              </li>
            ))}
          </ul>

          <button onClick={() => setShowInfo(true)} className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-primary">
            <Info className="h-3.5 w-3.5" /> Full instructions & coaching points
          </button>

          <button
            onClick={completeSet}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-transform active:scale-[0.99]"
          >
            <Check className="h-4 w-4" strokeWidth={3} /> {completedSets + 1 >= target ? 'Complete exercise' : `Complete set ${completedSets + 1}`}
          </button>
        </div>

        <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
          <button
            onClick={() => setIndex(Math.max(0, index - 1))}
            disabled={index === 0}
            className="flex items-center justify-center gap-1 rounded-lg border border-border py-3 text-[12px] font-medium text-muted-foreground disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" /> Back
          </button>
          <button
            onClick={skip}
            className="flex items-center justify-center gap-1 rounded-lg border border-border py-3 text-[12px] font-medium text-muted-foreground"
          >
            <SkipForward className="h-3.5 w-3.5" /> Skip
          </button>
          <button
            onClick={goNext}
            className="flex items-center justify-center gap-1 rounded-lg border border-border py-3 text-[12px] font-medium text-muted-foreground"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <button onClick={finish} className="mt-3 w-full rounded-lg border border-primary/40 py-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
          Finish workout
        </button>
      </main>

      {paused ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-background/90 backdrop-blur">
          <div className="text-center">
            <p className="font-heading text-3xl font-semibold uppercase tracking-wide">Paused</p>
            <button
              onClick={() => setPaused(false)}
              className="mt-5 flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-[13px] font-bold uppercase tracking-wider text-primary-foreground"
            >
              <Play className="h-4 w-4" /> Resume
            </button>
          </div>
        </div>
      ) : null}

      <Dialog open={showInfo} onOpenChange={setShowInfo}>
        <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl uppercase">{item?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 text-sm">
            <div>
              <p className="stat-label mb-1.5">How to do it</p>
              <ol className="space-y-1.5 text-[13px] text-muted-foreground">
                {(item?.cues || []).map((c, i) => (
                  <li key={i} className="flex gap-2"><span className="text-primary">{i + 1}.</span>{c}</li>
                ))}
              </ol>
            </div>
            {item?.tips?.length ? (
              <div>
                <p className="stat-label mb-1.5">Coaching points</p>
                <ul className="space-y-1.5 text-[13px] text-muted-foreground">
                  {item.tips.map((t, i) => (
                    <li key={i} className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />{t}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={askingRating} onOpenChange={setAskingRating}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl uppercase">How hard was it?</DialogTitle>
          </DialogHeader>
          <p className="text-[13px] text-muted-foreground">Your rating is saved with this session so you can adjust the load later.</p>
          <div className="mt-4 flex justify-between gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                onClick={() => submitRating(value)}
                className={cn(
                  'flex flex-1 flex-col items-center gap-1 rounded-lg border py-3 text-[11px] transition-colors',
                  value <= rating ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/40',
                )}
              >
                <Star className={cn('h-4 w-4', value <= rating && 'fill-current')} />
                {['Easy', 'Light', 'Solid', 'Hard', 'Max'][value - 1]}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground">
            <Flame className="h-3.5 w-3.5 text-primary" /> {doneCount} of {items.length} exercises completed · {fmt(elapsed)} elapsed
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}