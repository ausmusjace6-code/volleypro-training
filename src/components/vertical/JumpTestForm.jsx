import { useState } from 'react';
import { Ruler, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { displayToCm, formatLength, unitLabel } from '@/lib/units';

export default function JumpTestForm({ units, onSave }) {
  const [values, setValues] = useState({ reach: '', standing: '', approach: '' });
  const [error, setError] = useState('');
  const unit = unitLabel(units);

  const change = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const reachCm = displayToCm(values.reach, units);
  const standingCm = displayToCm(values.standing, units);
  const approachCm = displayToCm(values.approach, units);
  const standingJump = reachCm && standingCm ? standingCm - reachCm : null;
  const approachJump = reachCm && approachCm ? approachCm - reachCm : null;

  const submit = () => {
    if (!reachCm) {
      setError('Standing reach is needed to calculate your jump.');
      return;
    }
    if (!standingCm && !approachCm) {
      setError('Add at least one touch height.');
      return;
    }
    if (standingCm && standingCm <= reachCm) {
      setError('Standing touch should be higher than your standing reach.');
      return;
    }
    if (approachCm && approachCm <= reachCm) {
      setError('Approach touch should be higher than your standing reach.');
      return;
    }
    onSave({
      standingReach: reachCm,
      standingTouch: standingCm,
      approachTouch: approachCm,
      units,
    });
    setValues({ reach: '', standing: '', approach: '' });
  };

  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-2">
        <Ruler className="h-4 w-4 text-primary" />
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Record a test</h2>
      </div>
      <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">
        Reach up against a wall, mark the highest point you can touch standing flat, then mark your best standing jump and
        best approach jump. Jump height = maximum touch − standing reach.
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <div>
          <Label className="stat-label">Standing reach ({unit})</Label>
          <Input
            type="number"
            inputMode="decimal"
            value={values.reach}
            onChange={(e) => change('reach', e.target.value)}
            placeholder={units === 'imperial' ? '89' : '226'}
            className="mt-1 h-10 bg-background"
          />
        </div>
        <div>
          <Label className="stat-label">Standing touch ({unit})</Label>
          <Input
            type="number"
            inputMode="decimal"
            value={values.standing}
            onChange={(e) => change('standing', e.target.value)}
            placeholder={units === 'imperial' ? '108' : '274'}
            className="mt-1 h-10 bg-background"
          />
        </div>
        <div>
          <Label className="stat-label">Approach touch ({unit})</Label>
          <Input
            type="number"
            inputMode="decimal"
            value={values.approach}
            onChange={(e) => change('approach', e.target.value)}
            placeholder={units === 'imperial' ? '116' : '295'}
            className="mt-1 h-10 bg-background"
          />
        </div>
      </div>

      {standingJump !== null || approachJump !== null ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {standingJump !== null ? (
            <span className="rounded-md border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground">
              Standing jump <span className="num-display text-primary">{formatLength(standingJump, units)}</span>
            </span>
          ) : null}
          {approachJump !== null ? (
            <span className="rounded-md border border-border px-2.5 py-1.5 text-[11px] text-muted-foreground">
              Approach jump <span className="num-display text-primary">{formatLength(approachJump, units)}</span>
            </span>
          ) : null}
        </div>
      ) : null}

      {error ? <p className="mt-2 text-[11px] text-destructive">{error}</p> : null}

      <button
        onClick={submit}
        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground"
      >
        <Plus className="h-4 w-4" /> Save test
      </button>
    </section>
  );
}