import { useMemo, useState } from 'react';
import {
  Plus, Flame, Timer, Activity, Trophy, Dumbbell, ClipboardList, Award, TrendingUp, TrendingDown,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { unlockedAchievements } from '@/lib/stats';
import { METRICS } from '@/data/metrics';
import { formatDate, minutesLabel } from '@/lib/date';
import ProgressRing from '@/components/ProgressRing';
import StatTile from '@/components/StatTile';
import WeeklyActivityChart from '@/components/progress/WeeklyActivityChart';
import MonthlyActivityChart from '@/components/progress/MonthlyActivityChart';
import ConsistencyHeatmap from '@/components/progress/ConsistencyHeatmap';
import FocusBreakdown from '@/components/progress/FocusBreakdown';
import RecordDialog from '@/components/progress/RecordDialog';
import { cn } from '@/lib/utils';

export default function Progress() {
  const { state, stats } = useStore();
  const [recordOpen, setRecordOpen] = useState(false);
  const [metricId, setMetricId] = useState(null);

  const achievements = useMemo(() => unlockedAchievements(stats, state.records), [stats, state.records]);
  const unlocked = achievements.filter((a) => a.unlocked);

  const latest = (metric) => {
    const list = state.records.filter((r) => r.metric === metric).sort((a, b) => new Date(b.date) - new Date(a.date));
    return list[0];
  };

  const recent = [...state.completions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 12);
  const level = stats.level;

  return (
    <div className="animate-fade-up space-y-4">
      <header>
        <p className="stat-label">Progress</p>
        <h1 className="mt-1 font-heading text-3xl font-semibold uppercase leading-none tracking-tight">Performance</h1>
      </header>

      <section className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
        <ProgressRing value={level.pct} size={72} stroke={6}>
          <span className="num-display text-lg font-semibold leading-none">{level.level}</span>
          <span className="text-[8px] uppercase tracking-wider text-muted-foreground">level</span>
        </ProgressRing>
        <div className="min-w-0 flex-1">
          <p className="font-heading text-lg font-semibold uppercase leading-tight">{level.title}</p>
          <p className="text-[11.5px] text-muted-foreground">{state.xp} XP · {level.needed - level.into} to next level</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary" style={{ width: `${level.pct}%` }} />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        <StatTile label="Sessions" value={stats.total} icon={Activity} hint={`${stats.workouts} workouts`} />
        <StatTile label="Total minutes" value={minutesLabel(stats.minutes)} icon={Timer} hint="All training" />
        <StatTile label="Streak" value={stats.streak} unit="days" icon={Flame} accent hint={`Best ${stats.bestStreak}`} />
        <StatTile label="Drills" value={stats.drills} icon={Dumbbell} hint="Completed" />
        <StatTile label="Practices" value={stats.practices} icon={ClipboardList} hint="Team sessions" />
        <StatTile label="Badges" value={unlocked.length} icon={Award} hint={`of ${achievements.length}`} />
      </div>

      <section className="rounded-xl border border-border bg-card p-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Weekly activity</h2>
        <p className="mb-2 mt-0.5 text-[11px] text-muted-foreground/80">Sessions per week, last 6 weeks</p>
        <WeeklyActivityChart completions={state.completions} />
      </section>

      <section className="rounded-xl border border-border bg-card p-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Monthly activity</h2>
        <p className="mb-2 mt-0.5 text-[11px] text-muted-foreground/80">Training minutes, last 28 days</p>
        <MonthlyActivityChart completions={state.completions} />
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-4">
          <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Consistency</h2>
          <ConsistencyHeatmap completions={state.completions} />
        </section>
        <section className="rounded-xl border border-border bg-card p-4">
          <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Training focus split</h2>
          <FocusBreakdown categoryCounts={stats.categoryCounts} />
        </section>
      </div>

      <section className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Personal testing</h2>
            <p className="mt-0.5 text-[11px] text-muted-foreground/80">Only your recorded results are shown</p>
          </div>
          <button
            onClick={() => { setMetricId(null); setRecordOpen(true); }}
            className="flex items-center gap-1 rounded-md border border-primary/40 px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-primary"
          >
            <Plus className="h-3 w-3" /> Add result
          </button>
        </div>
        <div className="grid gap-2 p-3 sm:grid-cols-2">
          {METRICS.map((m) => {
            const record = latest(m.id);
            return (
              <button
                key={m.id}
                onClick={() => { setMetricId(m.id); setRecordOpen(true); }}
                className="flex items-center justify-between rounded-lg border border-border bg-background/40 px-3 py-2.5 text-left"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground">{m.label}</p>
                  <p className="num-display mt-0.5 text-lg font-semibold leading-none">
                    {record ? `${record.value}` : '—'}
                    {record ? <span className="ml-1 text-[10px] font-normal text-muted-foreground">{m.unit}</span> : null}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground/70">
                    {record ? formatDate(record.date) : 'No result yet'}
                  </p>
                </div>
                {record?.delta ? (
                  <span className={cn('flex items-center gap-0.5 text-[11px]', record.delta > 0 ? 'text-primary' : 'text-destructive')}>
                    {record.delta > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {record.delta > 0 ? '+' : ''}{record.delta}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Achievements</h2>
          <span className="text-[11px] text-muted-foreground">{unlocked.length}/{achievements.length}</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {achievements.map((a) => (
            <div
              key={a.id}
              className={cn(
                'rounded-lg border px-3 py-2.5',
                a.unlocked ? 'border-primary/40 bg-primary/5' : 'border-border opacity-55',
              )}
            >
              <Trophy className={cn('h-4 w-4', a.unlocked ? 'text-primary' : 'text-muted-foreground')} />
              <p className="mt-1.5 text-[11.5px] font-semibold leading-tight">{a.name}</p>
              <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card">
        <h2 className="border-b border-border px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Training log
        </h2>
        {recent.length ? (
          <ul className="divide-y divide-border">
            {recent.map((c) => (
              <li key={c.id} className="flex items-center justify-between px-4 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-medium">{c.title}</p>
                  <p className="text-[10.5px] text-muted-foreground">
                    {new Date(c.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {c.type}
                    {c.rating ? ` · rated ${c.rating}/5` : ''}
                  </p>
                </div>
                <span className="num-display shrink-0 text-[11px] text-muted-foreground">{c.minutes} min</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-4 py-8 text-center text-[11.5px] text-muted-foreground">
            No sessions logged yet. Your log appears here after your first workout.
          </p>
        )}
      </section>

      <RecordDialog open={recordOpen} onOpenChange={setRecordOpen} initialMetric={metricId} />
    </div>
  );
}