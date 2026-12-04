import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { DIFFICULTY_LABELS } from '@/data/exercises';

export default function ExerciseDetailDialog({ exercise, open, onOpenChange }) {
  if (!exercise) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-primary/40 text-primary">{exercise.category}</Badge>
            <Badge variant="outline">{DIFFICULTY_LABELS[exercise.difficulty - 1]}</Badge>
          </div>
          <DialogTitle className="font-heading text-2xl uppercase leading-tight">{exercise.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 text-[13px]">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-border px-3 py-2">
              <p className="stat-label">Sets</p>
              <p className="num-display text-base font-semibold">{exercise.sets}</p>
            </div>
            <div className="rounded-lg border border-border px-3 py-2">
              <p className="stat-label">Reps</p>
              <p className="num-display text-base font-semibold">{exercise.reps}</p>
            </div>
            <div className="rounded-lg border border-border px-3 py-2">
              <p className="stat-label">Rest</p>
              <p className="num-display text-base font-semibold">{exercise.rest}s</p>
            </div>
          </div>

          <div>
            <p className="stat-label mb-1">Muscles targeted</p>
            <p className="text-muted-foreground">{exercise.targets.join(' · ')}</p>
          </div>

          <div>
            <p className="stat-label mb-1.5">Proper technique</p>
            <ol className="space-y-1.5 text-muted-foreground">
              {exercise.technique.map((step, i) => (
                <li key={i} className="flex gap-2"><span className="text-primary">{i + 1}.</span>{step}</li>
              ))}
            </ol>
          </div>

          <div>
            <p className="stat-label mb-1.5">Mistakes to avoid</p>
            <ul className="space-y-1.5 text-muted-foreground">
              {exercise.mistakes.map((m, i) => (
                <li key={i} className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-destructive" />{m}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-background/40 px-3 py-2.5">
              <p className="stat-label mb-1">Easier variation</p>
              <p className="text-[12.5px] text-muted-foreground">{exercise.easier}</p>
            </div>
            <div className="rounded-lg border border-border bg-background/40 px-3 py-2.5">
              <p className="stat-label mb-1">Harder variation</p>
              <p className="text-[12.5px] text-muted-foreground">{exercise.harder}</p>
            </div>
          </div>

          <div className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2.5">
            <p className="stat-label mb-1 text-primary">Coaching tip</p>
            <p className="text-[12.5px] text-foreground/90">{exercise.tip}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}