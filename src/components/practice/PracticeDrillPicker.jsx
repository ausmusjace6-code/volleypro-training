import { useMemo, useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { PRACTICE_CATEGORIES } from '@/data/practiceLibrary';
import { cn } from '@/lib/utils';

export default function PracticeDrillPicker({ open, onOpenChange, drills, title, onPick, onCreate }) {
  const [query, setQuery] = useState('');
  const [newName, setNewName] = useState('');
  const [newDuration, setNewDuration] = useState(10);
  const [newCategory, setNewCategory] = useState('ball_control');

  const results = useMemo(() => drills.filter(
    (d) => !query || `${d.name} ${d.objective}`.toLowerCase().includes(query.toLowerCase()),
  ), [drills, query]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl uppercase">{title || 'Choose a drill'}</DialogTitle>
        </DialogHeader>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the drill library"
            className="h-9 bg-background pl-9 text-[12px]"
          />
        </div>

        <div className="max-h-64 space-y-1 overflow-y-auto">
          {results.map((d) => (
            <button
              key={d.id}
              onClick={() => { onPick(d); onOpenChange(false); }}
              className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-2 text-left hover:bg-secondary"
            >
              <span className="min-w-0">
                <span className="block truncate text-[12.5px]">{d.name}</span>
                <span className="block truncate text-[10.5px] text-muted-foreground">{d.category.replace('_', ' ')} · {d.objective}</span>
              </span>
              <span className="shrink-0 text-[11px] text-muted-foreground">{d.duration}m</span>
            </button>
          ))}
          {!results.length ? <p className="px-2 py-4 text-[12px] text-muted-foreground">No drills found.</p> : null}
        </div>

        {onCreate ? (
          <div className="rounded-lg border border-border bg-background/40 p-3">
            <p className="stat-label mb-2">Create a custom drill</p>
            <div className="grid grid-cols-2 gap-2">
              <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Drill name" className="col-span-2 h-9 bg-background text-[12px]" />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="h-9 rounded-md border border-input bg-background px-2 text-[12px]"
              >
                {PRACTICE_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
              <select
                value={newDuration}
                onChange={(e) => setNewDuration(Number(e.target.value))}
                className="h-9 rounded-md border border-input bg-background px-2 text-[12px]"
              >
                {[5, 10, 15, 20].map((m) => <option key={m} value={m}>{m} min</option>)}
              </select>
            </div>
            <button
              onClick={() => {
                if (!newName.trim()) return;
                onCreate({
                  id: `custom-${Date.now()}`,
                  name: newName.trim(),
                  category: newCategory,
                  duration: newDuration,
                  minPlayers: 1,
                  level: 2,
                  equipment: ['Custom'],
                  setup: 'Set up by the coach.',
                  execution: 'Run the drill as described by the coach.',
                  coaching: ['Coach cues'],
                  objective: 'Coach-defined objective',
                });
                setNewName('');
                onOpenChange(false);
              }}
              className={cn('mt-2 flex w-full items-center justify-center gap-1.5 rounded-md border border-primary/40 py-2 text-[11px] font-semibold uppercase tracking-wider text-primary')}
            >
              <Plus className="h-3.5 w-3.5" /> Add custom drill
            </button>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}