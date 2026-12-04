import { useEffect, useMemo, useState } from 'react';
import { Plus, Search, ArrowUp, ArrowDown, X, Dumbbell, Target } from 'lucide-react';
import { EXERCISES, DIFFICULTY_LABELS } from '@/data/exercises';
import { DRILLS } from '@/data/drills';
import { FOCUS_KEYS, FOCUS_LABELS } from '@/data/focusPlans';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export default function CustomWorkoutBuilder({ open, onOpenChange, initial, onSave }) {
  const [name, setName] = useState('');
  const [focus, setFocus] = useState('full_body');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setName(initial?.name || 'My Custom Workout');
    setFocus(initial?.focus || 'full_body');
    setDifficulty(initial?.difficulty || 'Intermediate');
    setItems(initial?.items || []);
    setQuery('');
    setError('');
  }, [open, initial]);

  const exerciseResults = useMemo(() => EXERCISES.filter(
    (e) => !query || e.name.toLowerCase().includes(query.toLowerCase()),
  ).slice(0, 40), [query]);

  const drillResults = useMemo(() => DRILLS.filter(
    (d) => !query || `${d.name} ${d.skill}`.toLowerCase().includes(query.toLowerCase()),
  ).slice(0, 40), [query]);

  const add = (kind, source) => {
    setItems((prev) => [
      ...prev,
      {
        refId: source.id,
        name: source.name,
        kind,
        sets: source.sets || 3,
        reps: source.reps || '10',
        rest: source.rest || 45,
        minutes: kind === 'drill' ? source.duration : undefined,
      },
    ]);
  };

  const update = (i, field, value) => {
    setItems((prev) => prev.map((item, idx) => (idx === i ? { ...item, [field]: value } : item)));
  };

  const move = (i, dir) => {
    setItems((prev) => {
      const next = [...prev];
      const j = i + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  };

  const save = () => {
    if (!name.trim()) return setError('Give your workout a name.');
    if (!items.length) return setError('Add at least one exercise or drill.');
    onSave({
      id: initial?.id,
      name: name.trim(),
      focus,
      difficulty,
      items: items.map(({ name: itemName, ...rest }) => rest),
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl uppercase">{initial ? 'Edit workout' : 'Build a workout'}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-3">
            <Label className="stat-label">Workout name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 bg-background" />
          </div>
          <div>
            <Label className="stat-label">Focus</Label>
            <Select value={focus} onValueChange={setFocus}>
              <SelectTrigger className="mt-1 bg-background"><SelectValue /></SelectTrigger>
              <SelectContent>
                {FOCUS_KEYS.map((k) => <SelectItem key={k} value={k}>{FOCUS_LABELS[k]}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="stat-label">Difficulty</Label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger className="mt-1 bg-background"><SelectValue /></SelectTrigger>
              <SelectContent>
                {DIFFICULTY_LABELS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <p className="text-[11px] text-muted-foreground">{items.length} items in session</p>
          </div>
        </div>

        <div className="rounded-lg border border-border">
          <Tabs defaultValue="exercises">
            <div className="flex items-center gap-2 border-b border-border px-3 py-2">
              <TabsList className="h-8 bg-secondary">
                <TabsTrigger value="exercises" className="h-6 px-3 text-[11px]">Exercises</TabsTrigger>
                <TabsTrigger value="drills" className="h-6 px-3 text-[11px]">Drills</TabsTrigger>
              </TabsList>
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="h-8 bg-background pl-8 text-[12px]" />
              </div>
            </div>
            <TabsContent value="exercises" className="mt-0 max-h-52 overflow-y-auto p-2">
              {exerciseResults.map((ex) => (
                <button
                  key={ex.id}
                  onClick={() => add('exercise', ex)}
                  className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-2 text-left hover:bg-secondary"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px]">{ex.name}</span>
                    <span className="block text-[10.5px] text-muted-foreground">{ex.category} · {ex.sets} × {ex.reps}</span>
                  </span>
                  <Plus className="h-4 w-4 shrink-0 text-primary" />
                </button>
              ))}
            </TabsContent>
            <TabsContent value="drills" className="mt-0 max-h-52 overflow-y-auto p-2">
              {drillResults.map((d) => (
                <button
                  key={d.id}
                  onClick={() => add('drill', d)}
                  className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-2 text-left hover:bg-secondary"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px]">{d.name}</span>
                    <span className="block text-[10.5px] text-muted-foreground">{d.skill} · {d.duration} min</span>
                  </span>
                  <Plus className="h-4 w-4 shrink-0 text-primary" />
                </button>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={`${item.refId}-${i}`} className="rounded-lg border border-border bg-background/40 p-2.5">
              <div className="flex items-center gap-2">
                {item.kind === 'drill' ? <Target className="h-3.5 w-3.5 text-primary" /> : <Dumbbell className="h-3.5 w-3.5 text-primary" />}
                <p className="min-w-0 flex-1 truncate text-[12.5px] font-medium">{item.name}</p>
                <button onClick={() => move(i, -1)} className="p-1 text-muted-foreground hover:text-foreground" aria-label="Move up"><ArrowUp className="h-3.5 w-3.5" /></button>
                <button onClick={() => move(i, 1)} className="p-1 text-muted-foreground hover:text-foreground" aria-label="Move down"><ArrowDown className="h-3.5 w-3.5" /></button>
                <button onClick={() => setItems((p) => p.filter((_, idx) => idx !== i))} className="p-1 text-muted-foreground hover:text-destructive" aria-label="Remove"><X className="h-3.5 w-3.5" /></button>
              </div>
              <div className={cn('mt-2 grid gap-2', item.kind === 'drill' ? 'grid-cols-2' : 'grid-cols-3')}>
                <div>
                  <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">Sets</Label>
                  <Input
                    type="number"
                    value={item.sets}
                    onChange={(e) => update(i, 'sets', Number(e.target.value))}
                    className="h-8 bg-background text-[12px]"
                  />
                </div>
                {item.kind === 'drill' ? (
                  <div>
                    <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">Minutes</Label>
                    <Input
                      type="number"
                      value={item.minutes || 5}
                      onChange={(e) => update(i, 'minutes', Number(e.target.value))}
                      className="h-8 bg-background text-[12px]"
                    />
                  </div>
                ) : (
                  <>
                    <div>
                      <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">Reps</Label>
                      <Input value={item.reps} onChange={(e) => update(i, 'reps', e.target.value)} className="h-8 bg-background text-[12px]" />
                    </div>
                    <div>
                      <Label className="text-[10px] uppercase tracking-wider text-muted-foreground">Rest (s)</Label>
                      <Input
                        type="number"
                        value={item.rest}
                        onChange={(e) => update(i, 'rest', Number(e.target.value))}
                        className="h-8 bg-background text-[12px]"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
          {!items.length ? (
            <p className="rounded-lg border border-dashed border-border py-6 text-center text-[12px] text-muted-foreground">
              Add exercises or drills from the library above.
            </p>
          ) : null}
        </div>

        {error ? <p className="text-[12px] text-destructive">{error}</p> : null}

        <button onClick={save} className="w-full rounded-lg bg-primary py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-primary-foreground">
          Save workout
        </button>
      </DialogContent>
    </Dialog>
  );
}