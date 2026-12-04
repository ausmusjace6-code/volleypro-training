import { useNavigate } from 'react-router-dom';
import { ArrowUpCircle, Award, Ruler } from 'lucide-react';
import { useStore } from '@/lib/store';
import { generateWorkout } from '@/lib/workoutGenerator';
import { todayKey } from '@/lib/date';
import { personalBests } from '@/lib/jump';
import { formatLength } from '@/lib/units';
import { useToast } from '@/components/ui/use-toast';
import StatTile from '@/components/StatTile';
import JumpTestForm from '@/components/vertical/JumpTestForm';
import JumpHistory from '@/components/vertical/JumpHistory';
import JumpPrograms from '@/components/vertical/JumpPrograms';
import { cn } from '@/lib/utils';

export default function Vertical() {
  const { state, updateProfile, addJumpTest, deleteJumpTest, setWorkoutCache } = useStore();
  const navigate = useNavigate();
  const { toast } = useToast();
  const units = state.profile.units === 'imperial' ? 'imperial' : 'metric';
  const tests = state.jumpTests || [];
  const best = personalBests(tests);

  const startWeek = (week) => {
    const workout = generateWorkout({ profile: state.profile, dateKey: todayKey(), focus: week.focus });
    setWorkoutCache({ ...workout, title: `Jump Program — ${week.title}`, objective: week.points.join(' ') });
    navigate('/session');
  };

  return (
    <div className="animate-fade-up space-y-4">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="stat-label">Vertical jump</p>
          <h1 className="mt-1 font-heading text-3xl font-semibold uppercase leading-none tracking-tight">Jump Lab</h1>
        </div>
        <div className="flex overflow-hidden rounded-lg border border-border">
          {[
            { id: 'metric', label: 'cm' },
            { id: 'imperial', label: 'in' },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => updateProfile({ units: option.id })}
              className={cn(
                'px-3 py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors',
                units === option.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <StatTile label="Best approach" value={formatLength(best.approach, units, false)} unit={units} icon={ArrowUpCircle} accent hint="Personal best" />
        <StatTile label="Best standing" value={formatLength(best.standing, units, false)} unit={units} icon={ArrowUpCircle} hint="Personal best" />
        <StatTile label="Max touch" value={formatLength(best.touch, units, false)} unit={units} icon={Award} hint="Highest recorded" />
        <StatTile label="Standing reach" value={formatLength(best.reach, units, false)} unit={units} icon={Ruler} hint={`${tests.length} test${tests.length === 1 ? '' : 's'}`} />
      </div>

      <JumpTestForm
        units={units}
        onSave={(test) => {
          addJumpTest(test);
          toast({ title: 'Test saved', description: 'Your jump history and personal bests are updated.' });
        }}
      />

      <JumpHistory tests={tests} units={units} onDelete={deleteJumpTest} />

      <JumpPrograms profile={state.profile} updateProfile={updateProfile} onStartWeek={startWeek} />

      <p className="rounded-xl border border-border bg-card px-4 py-3 text-[10.5px] leading-relaxed text-muted-foreground">
        Jump height is calculated as maximum touch height minus standing reach. Every result here comes from the
        measurements you enter — no program guarantees a specific jump increase, so track your own trend and adjust when
        you plateau or feel run down.
      </p>
    </div>
  );
}