import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Flame, Timer, Award, ArrowUpRight, Zap, TrendingUp, CalendarDays, Settings2, ArrowUpCircle, Layers } from 'lucide-react';
import { useStore } from '@/lib/store';
import { customToWorkout, generateWorkout, focusLabel } from '@/lib/workoutGenerator';
import { formatFullDate, todayKey, dayKeyOf, addDays, DAY_KEYS, minutesLabel } from '@/lib/date';
import { dailyChallenge, unlockedAchievements, weeklyChallenge } from '@/lib/stats';
import { FOCUS_KEYS } from '@/data/focusPlans';
import WeekStrip from '@/components/WeekStrip';
import ProgressRing from '@/components/ProgressRing';
import PlayerAvatar from '@/components/PlayerAvatar';
import StatTile from '@/components/StatTile';
import WorkoutSummaryCard from '@/components/WorkoutSummaryCard';
import { selectedPositions } from '@/lib/development';
import { personalBests } from '@/lib/jump';
import { formatLength } from '@/lib/units';

export default function Home() {
  const { state, stats, setWorkoutCache } = useStore();
  const navigate = useNavigate();
  const today = todayKey();
  const dayKey = dayKeyOf(new Date());
  const slot = state.schedule[dayKey] || { type: 'training', focus: 'full_body' };
  const isRest = slot.type === 'rest' || slot.type === 'recovery';
  const focus = isRest ? 'mobility' : slot.focus || 'full_body';

  const workout = useMemo(() => {
    if (slot.customWorkoutId) {
      const custom = state.customWorkouts.find((w) => w.id === slot.customWorkoutId);
      if (custom) return customToWorkout(custom);
    }
    return generateWorkout({ profile: state.profile, dateKey: today, focus });
  }, [today, focus, slot.customWorkoutId, state.customWorkouts, state.profile]);

  const customName = (id) => state.customWorkouts.find((w) => w.id === id)?.name;

  const start = (w) => {
    setWorkoutCache(w);
    navigate('/session');
  };

  const positions = selectedPositions(state.profile);
  const jumpBest = personalBests(state.jumpTests);
  const units = state.profile.units === 'imperial' ? 'imperial' : 'metric';
  const achievements = unlockedAchievements(stats, state.records);
  const unlocked = achievements.filter((a) => a.unlocked);
  const daily = dailyChallenge(state);
  const weekly = weeklyChallenge(state, stats);
  const level = stats.level;
  const weekPct = Math.min(100, Math.round((stats.weekCount / Math.max(1, stats.weekTarget)) * 100));

  const upcoming = [1, 2, 3].map((offset) => {
    const date = addDays(new Date(), offset);
    const key = DAY_KEYS[(date.getDay() + 6) % 7];
    return { date, dayKey: key, slot: state.schedule[key] || { type: 'rest' } };
  });

  return (
    <div className="animate-fade-up space-y-4">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="stat-label">{formatFullDate(new Date())}</p>
          <h1 className="mt-1 font-heading text-[28px] font-semibold uppercase leading-none tracking-tight">
            {state.profile.name ? `Welcome back, ${state.profile.name.split(' ')[0]}` : 'Welcome to Spike'}
          </h1>
          <div className="mt-2 flex items-center gap-2">
            <span className="flex items-center gap-1 text-[11px] font-medium text-primary">
              <Flame className="h-3.5 w-3.5" /> {stats.streak} day streak
            </span>
            <span className="text-[11px] text-muted-foreground">·</span>
            <span className="text-[11px] text-muted-foreground">{state.profile.position} · {state.profile.skillLevel}</span>
          </div>
        </div>
        <Link to="/profile" aria-label="Open profile">
          <PlayerAvatar name={state.profile.name} src={state.profile.avatar} size={46} />
        </Link>
      </header>

      {!state.onboarded ? (
        <Link
          to="/profile"
          className="flex items-center justify-between rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-[13px] text-primary"
        >
          <span>Set up your profile so every workout fits you</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      ) : null}

      <WorkoutSummaryCard workout={workout} onStart={start} restDay={isRest} />

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <StatTile label="Streak" value={stats.streak} unit="days" icon={Flame} accent hint={`Best ${stats.bestStreak}`} />
        <StatTile label="This week" value={`${stats.weekCount}/${stats.weekTarget}`} icon={CalendarDays} hint={`${minutesLabel(stats.weekMinutes)} trained`} />
        <StatTile label="Sessions" value={stats.total} icon={TrendingUp} hint={`${stats.workouts} workouts · ${stats.drills} drills`} />
        <StatTile label="Level" value={level.level} unit={level.title} icon={Zap} accent hint={`${minutesLabel(stats.minutes)} total`} />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Link to="/development" className="group rounded-xl border border-border bg-card p-3.5">
          <div className="flex items-center justify-between">
            <span className="stat-label">Development</span>
            <Layers className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-primary" />
          </div>
          <p className="mt-2 text-[12.5px] font-medium leading-snug">
            {positions.length ? positions.map((p) => p.short).join(' · ') : 'Set your positions'}
          </p>
          <p className="mt-0.5 text-[10.5px] text-muted-foreground">
            {positions.length > 1 ? `${positions.length} combined programs` : 'Position program'}
          </p>
        </Link>
        <Link to="/vertical" className="group rounded-xl border border-border bg-card p-3.5">
          <div className="flex items-center justify-between">
            <span className="stat-label">Jump lab</span>
            <ArrowUpCircle className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-primary" />
          </div>
          <p className="mt-2 text-[12.5px] font-medium leading-snug">
            {jumpBest.approach ? formatLength(jumpBest.approach, units) : 'No test yet'}
          </p>
          <p className="mt-0.5 text-[10.5px] text-muted-foreground">
            {jumpBest.approach ? 'Best approach jump' : 'Record your first jump'}
          </p>
        </Link>
      </div>

      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">This week</h2>
          <Link to="/train" className="text-[11px] font-medium text-primary">Schedule</Link>
        </div>
        <div className="mt-3">
          <WeekStrip weekKeys={stats.weekKeys} completions={state.completions} schedule={state.schedule} />
        </div>
        <div className="mt-4 flex items-center gap-3 border-t border-border pt-3.5">
          <ProgressRing value={weekPct} size={44} stroke={4}>
            <span className="num-display text-[11px] font-semibold">{weekPct}%</span>
          </ProgressRing>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-medium">Weekly completion</p>
            <p className="text-[11px] text-muted-foreground">
              {stats.weekCount} of {stats.weekTarget} planned sessions done
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        <section className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Level {level.level} · {level.title}</h2>
            <span className="num-display text-[11px] text-muted-foreground">{state.xp} XP</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary transition-all duration-700" style={{ width: `${level.pct}%` }} />
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">{level.needed - level.into} XP to level {level.level + 1}</p>
          <div className="mt-3.5 flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-primary" />
            <span className="text-[11px] text-muted-foreground">{unlocked.length} of {achievements.length} achievements unlocked</span>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-4">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Challenges</h2>
          <div className="mt-3 space-y-3">
            <div>
              <div className="flex items-center justify-between text-[12px]">
                <span className={daily.done ? 'text-primary' : ''}>{daily.label}</span>
                <span className="num-display text-[11px] text-muted-foreground">{Math.min(daily.progress, daily.target)}/{daily.target}</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-secondary">
                <div className="h-full bg-primary/80" style={{ width: `${Math.min(100, (daily.progress / daily.target) * 100)}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-[12px]">
                <span className={weekly.done ? 'text-primary' : ''}>{weekly.label}</span>
                <span className="num-display text-[11px] text-muted-foreground">{weekly.progress}/{weekly.target}</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-secondary">
                <div className="h-full bg-primary/80" style={{ width: `${Math.min(100, (weekly.progress / weekly.target) * 100)}%` }} />
              </div>
            </div>
          </div>
        </section>
      </div>

      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Skill categories</h2>
          <Link to="/train" className="text-[11px] text-primary">All training</Link>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {FOCUS_KEYS.map((key) => (
            <Link
              key={key}
              to={`/train?focus=${key}`}
              className="group flex items-center justify-between rounded-lg border border-border bg-card px-3 py-3 transition-colors hover:border-primary/40"
            >
              <span className="text-[12px] font-medium">{focusLabel(key)}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Coming up</h2>
          <Link to="/train" className="flex items-center gap-1 text-[11px] text-primary">
            <Settings2 className="h-3 w-3" /> Edit schedule
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {upcoming.map(({ date, dayKey: dk, slot: s }) => (
            <li key={dk} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-[12px] font-medium">{DAY_KEYS.indexOf(dk) === 0 ? 'Monday' : date.toLocaleDateString('en-US', { weekday: 'long' })}</p>
                <p className="text-[11px] text-muted-foreground">
                  {s.type === 'rest'
                    ? 'Rest day'
                    : s.type === 'recovery'
                      ? 'Recovery & mobility'
                      : customName(s.customWorkoutId) || focusLabel(s.focus)}
                </p>
              </div>
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Timer className="h-3 w-3" />
                {s.type === 'rest' ? '—' : `${state.profile.preferredDuration} min`}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}