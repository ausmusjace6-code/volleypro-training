import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function TimerRing({ seconds, total, running, side, sides, onToggle, onReset, onNext }) {
  const pct = total > 0 ? seconds / total : 0;
  const label = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-40 w-40">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="hsl(var(--border))" strokeWidth="6" />
          <circle
            cx="60"
            cy="60"
            r={RADIUS}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - pct)}
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="num-display text-[38px] font-semibold leading-none tabular-nums">{label}</span>
          <span className="mt-1.5 text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
            {sides === 2 ? `Side ${side} of 2` : 'Hold'}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          onClick={onReset}
          aria-label="Reset timer"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          onClick={onToggle}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground"
        >
          {running ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
        </button>
        <button
          onClick={onNext}
          aria-label="Next stretch"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
        >
          <SkipForward className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}