import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { POSITIONS } from '@/data/positions';
import { cn } from '@/lib/utils';

const COMPETITIVE_LEVELS = ['Recreational', 'School team', 'Club', 'Travel / national', 'College', 'Adult league'];
const INTENSITIES = ['Light', 'Moderate', 'Hard'];

export default function PositionFields({ form, set, toggleList }) {
  const follow = form.positions || [];
  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Position programs</h2>
      <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">
        Pick every position you train for — the programs combine into one development plan.
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {POSITIONS.map((position) => (
          <button
            key={position.id}
            onClick={() => toggleList('positions', position.id)}
            className={cn(
              'rounded-full border px-3 py-1.5 text-[11px] transition-colors',
              follow.includes(position.id) ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground',
            )}
          >
            {position.name}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <div>
          <Label className="stat-label">Secondary position</Label>
          <Select value={form.secondaryPosition || 'none'} onValueChange={(v) => set('secondaryPosition', v === 'none' ? '' : v)}>
            <SelectTrigger className="mt-1 h-9 bg-background"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              {POSITIONS.map((p) => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="stat-label">Competitive level</Label>
          <Select value={form.competitiveLevel || 'Club'} onValueChange={(v) => set('competitiveLevel', v)}>
            <SelectTrigger className="mt-1 h-9 bg-background"><SelectValue /></SelectTrigger>
            <SelectContent>
              {COMPETITIVE_LEVELS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="col-span-2">
          <Label className="stat-label">Intensity preference</Label>
          <div className="mt-1 grid grid-cols-3 gap-1.5">
            {INTENSITIES.map((level) => (
              <button
                key={level}
                onClick={() => set('intensity', level)}
                className={cn(
                  'rounded-md border py-2 text-[11px] font-medium transition-colors',
                  form.intensity === level ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground',
                )}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}