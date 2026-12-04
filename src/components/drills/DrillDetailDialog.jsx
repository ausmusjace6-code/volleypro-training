import { Heart, Play, Plus, Video } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { DRILL_CATEGORIES } from '@/data/drills';
import { cn } from '@/lib/utils';

const LEVEL = ['Beginner', 'Intermediate', 'Advanced', 'Elite'];
const CAT_LABEL = DRILL_CATEGORIES.reduce((acc, c) => {
  acc[c.id] = c.label;
  return acc;
}, {});

export default function DrillDetailDialog({ drill, open, onOpenChange, favourite, onToggleFavourite, onPractise, onAddToWorkout }) {
  if (!drill) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="border-primary/40 text-primary">{CAT_LABEL[drill.category]}</Badge>
            <Badge variant="outline">{LEVEL[drill.difficulty - 1]}</Badge>
            <Badge variant="outline">{drill.duration} min</Badge>
          </div>
          <DialogTitle className="font-heading text-2xl uppercase leading-tight">{drill.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-[13px]">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-border px-3 py-2">
              <p className="stat-label">Equipment</p>
              <p className="mt-0.5 text-[12.5px]">{drill.equipment.join(' + ')}</p>
            </div>
            <div className="rounded-lg border border-border px-3 py-2">
              <p className="stat-label">Sets & reps</p>
              <p className="mt-0.5 text-[12.5px]">{drill.sets} × {drill.reps}</p>
            </div>
          </div>

          <div>
            <p className="stat-label mb-1">Main skill developed</p>
            <p className="text-muted-foreground">{drill.skill}</p>
          </div>

          <div>
            <p className="stat-label mb-1.5">Instructions</p>
            <ol className="space-y-1.5 text-muted-foreground">
              {drill.instructions.map((step, i) => (
                <li key={i} className="flex gap-2"><span className="text-primary">{i + 1}.</span>{step}</li>
              ))}
            </ol>
          </div>

          <div>
            <p className="stat-label mb-1.5">Common mistakes</p>
            <ul className="space-y-1.5 text-muted-foreground">
              {drill.mistakes.map((m, i) => (
                <li key={i} className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-destructive" />{m}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="stat-label mb-1.5">Coaching tips</p>
            <ul className="space-y-1.5 text-muted-foreground">
              {drill.tips.map((t, i) => (
                <li key={i} className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-background/40 px-3 py-2.5">
            <p className="stat-label mb-1">Where to do it</p>
            <p className="text-[12.5px] text-muted-foreground">{drill.space}</p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-dashed border-border px-3 py-2.5 text-[11.5px] text-muted-foreground">
            <Video className="h-4 w-4 shrink-0" />
            Demonstration video placeholder — film your own rep from the side to check technique.
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onPractise(drill)}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary py-3 text-[12px] font-bold uppercase tracking-wider text-primary-foreground"
            >
              <Play className="h-3.5 w-3.5 fill-current" /> Practise now
            </button>
            <button
              onClick={() => onAddToWorkout(drill)}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-muted-foreground"
              aria-label="Add to a custom workout"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              onClick={() => onToggleFavourite(drill.id)}
              className={cn('flex h-11 w-11 items-center justify-center rounded-lg border', favourite ? 'border-primary/50 text-primary' : 'border-border text-muted-foreground')}
              aria-label="Favourite drill"
            >
              <Heart className={cn('h-4 w-4', favourite && 'fill-current')} />
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}