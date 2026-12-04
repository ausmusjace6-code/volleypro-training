import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Heart, SlidersHorizontal } from 'lucide-react';
import { useStore } from '@/lib/store';
import { DRILLS, DRILL_CATEGORIES } from '@/data/drills';
import { drillsToWorkout } from '@/lib/workoutGenerator';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';
import DrillCard from '@/components/drills/DrillCard';
import DrillDetailDialog from '@/components/drills/DrillDetailDialog';

const LEVEL = ['Beginner', 'Intermediate', 'Advanced', 'Elite'];

export default function Drills() {
  const { state, toggleFavourite, setWorkoutCache, saveCustomWorkout } = useStore();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [level, setLevel] = useState('all');
  const [duration, setDuration] = useState('all');
  const [equipment, setEquipment] = useState('all');
  const [onlyFav, setOnlyFav] = useState(false);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => DRILLS.filter((d) => {
    const q = query.toLowerCase();
    const matchQuery = !q || `${d.name} ${d.skill} ${d.instructions.join(' ')}`.toLowerCase().includes(q);
    const matchCat = category === 'all' || d.category === category;
    const matchLevel = level === 'all' || LEVEL[d.difficulty - 1] === level;
    const matchDuration = duration === 'all'
      || (duration === 'short' && d.duration <= 5)
      || (duration === 'mid' && d.duration > 5 && d.duration <= 8)
      || (duration === 'long' && d.duration > 8);
    const matchEquip = equipment === 'all' || d.equipment.includes(equipment);
    const matchFav = !onlyFav || state.favourites.includes(d.id);
    return matchQuery && matchCat && matchLevel && matchDuration && matchEquip && matchFav;
  }), [query, category, level, duration, equipment, onlyFav, state.favourites]);

  const practise = (drill) => {
    setWorkoutCache(drillsToWorkout([drill], drill.name));
    setSelected(null);
    navigate('/session');
  };

  const addToWorkout = (drill) => {
    saveCustomWorkout({
      name: `${drill.name} Session`,
      focus: 'full_body',
      difficulty: LEVEL[drill.difficulty - 1],
      items: [{ refId: drill.id, kind: 'drill', sets: drill.sets, reps: drill.reps, rest: 45, minutes: drill.duration }],
    });
    setSelected(null);
    toast({ title: 'Added to My Workouts', description: `"${drill.name} Session" is saved in Train → My workouts.` });
  };

  const startFavourites = () => {
    const favs = DRILLS.filter((d) => state.favourites.includes(d.id));
    if (!favs.length) return;
    setWorkoutCache(drillsToWorkout(favs, 'Favourite Drills'));
    navigate('/session');
  };

  return (
    <div className="animate-fade-up space-y-4">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="stat-label">At-home drills</p>
          <h1 className="mt-1 font-heading text-3xl font-semibold uppercase leading-none tracking-tight">Drill Library</h1>
        </div>
        <button
          onClick={startFavourites}
          disabled={!state.favourites.length}
          className={cn(
            'flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-semibold uppercase tracking-wider',
            state.favourites.length ? 'border-primary/40 text-primary' : 'border-border text-muted-foreground/50',
          )}
        >
          <Heart className="h-3.5 w-3.5" /> Favourites ({state.favourites.length})
        </button>
      </header>

      <p className="text-[11.5px] leading-relaxed text-muted-foreground">
        Every drill works with a ball, a wall and open space — no net, court or gym equipment required.
      </p>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search drills, skills or cues"
          className="h-10 bg-card pl-9"
        />
      </div>

      <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button
          onClick={() => setCategory('all')}
          className={cn(
            'shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium',
            category === 'all' ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground',
          )}
        >
          All drills
        </button>
        {DRILL_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium',
              category === c.id ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground',
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger className="h-9 bg-card text-[11px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any level</SelectItem>
            {LEVEL.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={duration} onValueChange={setDuration}>
          <SelectTrigger className="h-9 bg-card text-[11px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any length</SelectItem>
            <SelectItem value="short">5 min or less</SelectItem>
            <SelectItem value="mid">6–8 min</SelectItem>
            <SelectItem value="long">9 min +</SelectItem>
          </SelectContent>
        </Select>
        <Select value={equipment} onValueChange={setEquipment}>
          <SelectTrigger className="h-9 bg-card text-[11px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any setup</SelectItem>
            <SelectItem value="Volleyball">Volleyball</SelectItem>
            <SelectItem value="Wall">Wall</SelectItem>
            <SelectItem value="Open space">No equipment</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={() => setOnlyFav((f) => !f)}
          className={cn(
            'flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-[11px]',
            onlyFav ? 'border-primary/40 text-primary' : 'border-border text-muted-foreground',
          )}
        >
          <SlidersHorizontal className="h-3 w-3" /> {onlyFav ? 'Showing favourites' : 'Favourites only'}
        </button>
        <span className="text-[11px] text-muted-foreground">{filtered.length} drills</span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {filtered.map((drill) => (
          <DrillCard
            key={drill.id}
            drill={drill}
            favourite={state.favourites.includes(drill.id)}
            onOpen={setSelected}
            onToggleFavourite={toggleFavourite}
          />
        ))}
      </div>

      {!filtered.length ? (
        <p className="rounded-xl border border-dashed border-border py-12 text-center text-[12px] text-muted-foreground">
          No drills match those filters. Try widening your search.
        </p>
      ) : null}

      <DrillDetailDialog
        drill={selected}
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
        favourite={selected ? state.favourites.includes(selected.id) : false}
        onToggleFavourite={toggleFavourite}
        onPractise={practise}
        onAddToWorkout={addToWorkout}
      />
    </div>
  );
}