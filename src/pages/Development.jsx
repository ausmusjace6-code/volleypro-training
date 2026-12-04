import { useNavigate, Link } from 'react-router-dom';
import { ArrowUpRight, Play, Layers, ArrowUpDown } from 'lucide-react';
import { useStore } from '@/lib/store';
import { POSITIONS } from '@/data/positions';
import { areaBalance, selectedPositionIds, selectedPositions } from '@/lib/development';
import { generateWorkout } from '@/lib/workoutGenerator';
import { todayKey } from '@/lib/date';
import BalanceBars from '@/components/development/BalanceBars';
import { cn } from '@/lib/utils';

export default function Development() {
  const { state, updateProfile, setWorkoutCache } = useStore();
  const navigate = useNavigate();

  const selectedIds = selectedPositionIds(state.profile);
  const positions = selectedPositions(state.profile);
  const balance = areaBalance(state.completions, 30);
  const trained = balance.filter((a) => a.count > 0);
  const most = trained[0];
  const least = [...balance].reverse().find((a) => a.count === 0) || balance[balance.length - 1];

  const togglePosition = (id) => {
    const next = selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id];
    if (!next.length) return;
    updateProfile({ positions: next });
  };

  const trainArea = (area) => {
    const workout = generateWorkout({ profile: state.profile, dateKey: todayKey(), focus: area.focus });
    setWorkoutCache({ ...workout, title: area.label, objective: area.note });
    navigate('/session');
  };

  return (
    <div className="animate-fade-up space-y-4">
      <header>
        <p className="stat-label">Athlete development</p>
        <h1 className="mt-1 font-heading text-3xl font-semibold uppercase leading-none tracking-tight">Your Program</h1>
      </header>

      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-primary" />
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Positions you train for</h2>
        </div>
        <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">
          Choose every position you play. The programs combine into a single development plan.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {POSITIONS.map((position) => (
            <button
              key={position.id}
              onClick={() => togglePosition(position.id)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors',
                selectedIds.includes(position.id)
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border text-muted-foreground',
              )}
            >
              {position.name}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-4 w-4 text-primary" />
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Development balance</h2>
          </div>
          <span className="text-[10.5px] text-muted-foreground">Last 30 days</span>
        </div>
        <div className="mt-3">
          <BalanceBars items={balance} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3">
          <div>
            <p className="stat-label">Most trained</p>
            <p className="mt-0.5 text-[12px] text-primary">{most ? most.label : 'Nothing logged yet'}</p>
          </div>
          <div>
            <p className="stat-label">Least trained</p>
            <p className="mt-0.5 text-[12px] text-foreground">{least ? least.label : '—'}</p>
          </div>
        </div>
        {!trained.length ? (
          <p className="mt-2 text-[11px] text-muted-foreground">
            Complete a session and your balance fills in automatically from what you actually trained.
          </p>
        ) : null}
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        {positions.map((position) => (
          <section key={position.id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-heading text-lg font-semibold uppercase leading-tight">{position.name}</h2>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{position.short}</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">{position.blurb}</p>
            <ul className="mt-3 space-y-2">
              {position.areas.map((area) => (
                <li key={`${position.id}-${area.label}`} className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium leading-snug">{area.label}</p>
                    <p className="text-[10.5px] leading-relaxed text-muted-foreground">{area.note}</p>
                  </div>
                  <button
                    onClick={() => trainArea(area)}
                    aria-label={`Train ${area.label}`}
                    className="mt-0.5 flex shrink-0 items-center gap-1 rounded border border-primary/40 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary"
                  >
                    <Play className="h-2.5 w-2.5 fill-current" /> Train
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Link
          to="/vertical"
          className="group flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5"
        >
          <div>
            <p className="text-[12.5px] font-medium">Vertical jump program</p>
            <p className="text-[10.5px] text-muted-foreground">Testing, 4–12 week blocks and personal bests</p>
          </div>
          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
        </Link>
        <Link
          to="/profile"
          className="group flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5"
        >
          <div>
            <p className="text-[12.5px] font-medium">Update your goals</p>
            <p className="text-[10.5px] text-muted-foreground">Season goals, weak skills and training time</p>
          </div>
          <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
        </Link>
      </div>
    </div>
  );
}