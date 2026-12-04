import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plus, Pencil, Copy, Trash2, Play, CalendarDays, Dumbbell } from 'lucide-react';
import { useStore } from '@/lib/store';
import { customToWorkout, focusLabel, generateWorkout } from '@/lib/workoutGenerator';
import { todayKey, dayKeyOf } from '@/lib/date';
import { useToast } from '@/components/ui/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import WorkoutSummaryCard from '@/components/WorkoutSummaryCard';
import ScheduleEditor from '@/components/training/ScheduleEditor';
import ExerciseLibrary from '@/components/training/ExerciseLibrary';
import CustomWorkoutBuilder from '@/components/training/CustomWorkoutBuilder';

export default function Train() {
  const { state, setWorkoutCache, saveCustomWorkout, deleteCustomWorkout } = useStore();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [params] = useSearchParams();
  const focusParam = params.get('focus');

  const [builderOpen, setBuilderOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [tab, setTab] = useState('today');

  const dayKey = dayKeyOf(new Date());
  const slot = state.schedule[dayKey] || { type: 'training', focus: 'full_body' };
  const isRest = slot.type === 'rest' || slot.type === 'recovery';

  const scheduledWorkout = useMemo(() => {
    if (slot.customWorkoutId) {
      const custom = state.customWorkouts.find((w) => w.id === slot.customWorkoutId);
      if (custom) return customToWorkout(custom);
    }
    return generateWorkout({
      profile: state.profile,
      dateKey: todayKey(),
      focus: isRest ? 'mobility' : slot.focus || 'full_body',
    });
  }, [slot.customWorkoutId, slot.focus, isRest, state.customWorkouts, state.profile]);

  const previewWorkout = useMemo(() => {
    if (!focusParam) return null;
    return generateWorkout({ profile: state.profile, dateKey: todayKey(), focus: focusParam });
  }, [focusParam, state.profile]);

  const start = (workout) => {
    setWorkoutCache(workout);
    navigate('/session');
  };

  const openBuilder = (workout = null) => {
    setEditing(workout);
    setBuilderOpen(true);
  };

  const handleSave = (data) => {
    saveCustomWorkout({ ...data, id: data.id || undefined });
    toast({ title: 'Workout saved', description: 'You can start it any time from My Workouts.' });
    setTab('workouts');
  };

  return (
    <div className="animate-fade-up space-y-4">
      <header className="flex items-end justify-between">
        <div>
          <p className="stat-label">Train</p>
          <h1 className="mt-1 font-heading text-3xl font-semibold uppercase leading-none tracking-tight">Training Hub</h1>
        </div>
        <button
          onClick={() => openBuilder()}
          className="flex items-center gap-1.5 rounded-lg border border-primary/40 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-primary"
        >
          <Plus className="h-3.5 w-3.5" /> New workout
        </button>
      </header>

      <Tabs value={tab} onValueChange={setTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-secondary">
          <TabsTrigger value="today" className="text-[12px]">Today</TabsTrigger>
          <TabsTrigger value="exercises" className="text-[12px]">Fitness library</TabsTrigger>
          <TabsTrigger value="workouts" className="text-[12px]">My workouts</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-4">
          {previewWorkout ? (
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.16em] text-primary">Preview · {focusLabel(focusParam)}</p>
              <WorkoutSummaryCard workout={previewWorkout} onStart={start} />
            </div>
          ) : null}

          <section>
            <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {previewWorkout ? "Today's scheduled session" : "Today's session"}
            </h2>
            <WorkoutSummaryCard workout={scheduledWorkout} onStart={start} restDay={isRest} />
          </section>

          <section className="rounded-xl border border-border bg-card p-4">
            <div className="mb-2 flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-primary" />
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Weekly schedule</h2>
            </div>
            <p className="mb-3 text-[11.5px] leading-relaxed text-muted-foreground">
              Choose a focus, a rest day or recovery day for each day. Your weekly target updates automatically.
            </p>
            <ScheduleEditor />
          </section>

          <section className="rounded-xl border border-border bg-card p-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Recovery guidance</h2>
            <ul className="mt-2.5 space-y-2 text-[12px] text-muted-foreground">
              <li className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />Keep hard jumping sessions at least 48 hours apart.</li>
              <li className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />Follow a high-impact day with mobility or upper body work.</li>
              <li className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />If you feel sharp joint pain, stop and take a rest day — streaks pause, joints do not.</li>
            </ul>
          </section>
        </TabsContent>

        <TabsContent value="exercises">
          <ExerciseLibrary />
        </TabsContent>

        <TabsContent value="workouts" className="space-y-3">
          {state.customWorkouts.length ? (
            state.customWorkouts.map((w) => {
              const built = customToWorkout(w);
              return (
                <div key={w.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-heading text-lg font-semibold uppercase leading-tight">{w.name}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {focusLabel(w.focus)} · {w.items.length} items · {built.minutes} min · {w.difficulty}
                      </p>
                    </div>
                    <button
                      onClick={() => start(built)}
                      className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-primary-foreground"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" /> Start
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 border-t border-border pt-3">
                    <button onClick={() => openBuilder(w)} className="flex items-center gap-1 rounded border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground">
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                    <button
                      onClick={() => {
                        saveCustomWorkout({ ...w, id: undefined, name: `${w.name} (copy)` });
                        toast({ title: 'Workout duplicated' });
                      }}
                      className="flex items-center gap-1 rounded border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground"
                    >
                      <Copy className="h-3 w-3" /> Duplicate
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete "${w.name}"?`)) deleteCustomWorkout(w.id);
                      }}
                      className="ml-auto flex items-center gap-1 rounded border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-xl border border-dashed border-border py-12 text-center">
              <Dumbbell className="mx-auto h-6 w-6 text-muted-foreground" />
              <p className="mt-3 text-[13px] font-medium">No custom workouts yet</p>
              <p className="mx-auto mt-1 max-w-xs text-[11.5px] text-muted-foreground">
                Build a session from the bodyweight library and your favourite drills.
              </p>
              <button onClick={() => openBuilder()} className="mt-4 rounded-lg bg-primary px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
                Build your first workout
              </button>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <CustomWorkoutBuilder
        open={builderOpen}
        onOpenChange={setBuilderOpen}
        initial={editing}
        onSave={handleSave}
      />
    </div>
  );
}