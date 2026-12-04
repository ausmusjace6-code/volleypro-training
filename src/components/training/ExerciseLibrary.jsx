import { useMemo, useState } from 'react';
import { Search, Dumbbell } from 'lucide-react';
import { EXERCISES, EXERCISE_CATEGORIES, DIFFICULTY_LABELS } from '@/data/exercises';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import ExerciseDetailDialog from './ExerciseDetailDialog';

export default function ExerciseLibrary() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => EXERCISES.filter((ex) => {
    const matchQuery = !query || `${ex.name} ${ex.targets.join(' ')}`.toLowerCase().includes(query.toLowerCase());
    const matchCat = category === 'All' || ex.category === category;
    const matchLevel = level === 'All' || DIFFICULTY_LABELS[ex.difficulty - 1] === level;
    return matchQuery && matchCat && matchLevel;
  }), [query, category, level]);

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search exercises or muscles"
          className="h-10 bg-card pl-9"
        />
      </div>

      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {['All', ...EXERCISE_CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors',
              category === c ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {['All', ...DIFFICULTY_LABELS].map((d) => (
          <button
            key={d}
            onClick={() => setLevel(d)}
            className={cn(
              'shrink-0 rounded border px-2.5 py-1 text-[11px] transition-colors',
              level === d ? 'border-foreground/40 text-foreground' : 'border-border text-muted-foreground',
            )}
          >
            {d}
          </button>
        ))}
        <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">{filtered.length} exercises</span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {filtered.map((ex) => (
          <button
            key={ex.id}
            onClick={() => setSelected(ex)}
            className="rounded-lg border border-border bg-card px-3.5 py-3 text-left transition-colors hover:border-primary/40"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-[13px] font-semibold leading-tight">{ex.name}</p>
              <span className="shrink-0 rounded border border-border px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-muted-foreground">
                {DIFFICULTY_LABELS[ex.difficulty - 1]}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">{ex.targets.join(' · ')}</p>
            <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground/80">
              <span className="flex items-center gap-1"><Dumbbell className="h-3 w-3" />{ex.category}</span>
              <span>{ex.sets} × {ex.reps}</span>
            </div>
          </button>
        ))}
        {!filtered.length ? (
          <p className="col-span-full rounded-lg border border-dashed border-border py-8 text-center text-[12px] text-muted-foreground">
            No exercises match those filters.
          </p>
        ) : null}
      </div>

      <ExerciseDetailDialog exercise={selected} open={!!selected} onOpenChange={(o) => !o && setSelected(null)} />
    </div>
  );
}