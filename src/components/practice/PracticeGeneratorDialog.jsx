import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PRACTICE_CATEGORIES } from '@/data/practiceLibrary';
import { generatePractice } from '@/lib/practiceGenerator';
import { cn } from '@/lib/utils';

const DURATIONS = [30, 45, 60, 75, 90, 120];
const FOCUS = ['serving', 'serve_receive', 'passing', 'setting', 'hitting', 'blocking', 'defense', 'transition', 'team', 'conditioning', 'game'];
const POSITIONS = ['Outside Hitter', 'Opposite', 'Middle Blocker', 'Setter', 'Libero', 'Defensive Specialist', 'All-Around'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const label = (id) => PRACTICE_CATEGORIES.find((c) => c.id === id)?.label || id;

export default function PracticeGeneratorDialog({ open, onOpenChange, onGenerate }) {
  const [duration, setDuration] = useState(60);
  const [players, setPlayers] = useState(12);
  const [courts, setCourts] = useState(1);
  const [level, setLevel] = useState('Intermediate');
  const [focus, setFocus] = useState(['passing', 'hitting']);
  const [position, setPosition] = useState('');
  const [name, setName] = useState('');

  const toggle = (id) => setFocus((prev) => (
    prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
  ));

  const create = () => {
    const practice = generatePractice({
      duration,
      players,
      courts,
      level: LEVELS.indexOf(level) + 1,
      focus,
      position,
      name: name.trim(),
    });
    onGenerate(practice);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl uppercase">Plan a practice</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div>
            <Label className="stat-label">Practice name (optional)</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Auto-named from your focus" className="mt-1 bg-background" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="stat-label">Duration</Label>
              <Select value={String(duration)} onValueChange={(v) => setDuration(Number(v))}>
                <SelectTrigger className="mt-1 bg-background"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {DURATIONS.map((d) => <SelectItem key={d} value={String(d)}>{d} minutes</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="stat-label">Team level</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger className="mt-1 bg-background"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {LEVELS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="stat-label">Players</Label>
              <Input type="number" min={1} value={players} onChange={(e) => setPlayers(Number(e.target.value))} className="mt-1 bg-background" />
            </div>
            <div>
              <Label className="stat-label">Courts</Label>
              <Input type="number" min={1} value={courts} onChange={(e) => setCourts(Number(e.target.value))} className="mt-1 bg-background" />
            </div>
            <div className="col-span-2">
              <Label className="stat-label">Position focus (optional)</Label>
              <Select value={position || 'none'} onValueChange={(v) => setPosition(v === 'none' ? '' : v)}>
                <SelectTrigger className="mt-1 bg-background"><SelectValue placeholder="All positions" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">All positions</SelectItem>
                  {POSITIONS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="stat-label">Skill focus</Label>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {FOCUS.map((f) => (
                <button
                  key={f}
                  onClick={() => toggle(f)}
                  className={cn(
                    'rounded-full border px-2.5 py-1 text-[11px] transition-colors',
                    focus.includes(f) ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground',
                  )}
                >
                  {label(f)}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={create}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-primary-foreground"
          >
            <Wand2 className="h-4 w-4" /> Generate practice plan
          </button>
          <p className="text-center text-[10.5px] text-muted-foreground">
            Blocks are built from the drill library and total exactly {duration} minutes.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}