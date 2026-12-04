import { Heart, Clock, Wrench } from 'lucide-react';
import { DRILL_CATEGORIES } from '@/data/drills';
import { cn } from '@/lib/utils';

const CAT_LABEL = DRILL_CATEGORIES.reduce((acc, c) => {
  acc[c.id] = c.label;
  return acc;
}, {});

const LEVEL = ['Beginner', 'Intermediate', 'Advanced', 'Elite'];

export default function DrillCard({ drill, favourite, onOpen, onToggleFavourite }) {
  return (
    <div className="rounded-xl border border-border bg-card p-3.5 transition-colors hover:border-primary/30">
      <button onClick={() => onOpen(drill)} className="w-full text-left">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.14em] text-primary">{CAT_LABEL[drill.category]}</p>
            <p className="mt-1 text-[13.5px] font-semibold leading-tight">{drill.name}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{drill.skill}</p>
          </div>
          <span className="shrink-0 rounded border border-border px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-muted-foreground">
            {LEVEL[drill.difficulty - 1]}
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{drill.duration} min</span>
          <span className="flex items-center gap-1 truncate"><Wrench className="h-3 w-3" />{drill.equipment.join(' + ')}</span>
          <span>{drill.sets} × {drill.reps}</span>
        </div>
      </button>
      <button
        onClick={() => onToggleFavourite(drill.id)}
        aria-label={favourite ? 'Remove from favourites' : 'Add to favourites'}
        className={cn('mt-2 flex items-center gap-1 text-[10.5px]', favourite ? 'text-primary' : 'text-muted-foreground')}
      >
        <Heart className={cn('h-3 w-3', favourite && 'fill-current')} />
        {favourite ? 'Saved' : 'Save'}
      </button>
    </div>
  );
}