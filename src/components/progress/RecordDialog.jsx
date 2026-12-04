import { useEffect, useState } from 'react';
import { Plus, Trash2, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { METRICS, METRIC_MAP } from '@/data/metrics';
import { useStore } from '@/lib/store';
import { useToast } from '@/components/ui/use-toast';
import { formatDate } from '@/lib/date';

export default function RecordDialog({ open, onOpenChange, initialMetric }) {
  const { state, addRecord, deleteRecord } = useStore();
  const { toast } = useToast();
  const [metric, setMetric] = useState(initialMetric || METRICS[0].id);
  const [value, setValue] = useState('');

  useEffect(() => {
    if (open) {
      setMetric(initialMetric || METRICS[0].id);
      setValue('');
    }
  }, [open, initialMetric]);

  const meta = METRIC_MAP[metric];
  const entries = state.records
    .filter((r) => r.metric === metric)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const submit = () => {
    const num = Number(value);
    if (!value || Number.isNaN(num)) {
      toast({ title: 'Enter a number', variant: 'destructive' });
      return;
    }
    addRecord(metric, num, meta.unit);
    toast({ title: 'Result saved', description: `${meta.label}: ${num}${meta.unit}` });
    setValue('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl uppercase">Test results</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div>
            <Label className="stat-label">Test</Label>
            <Select value={metric} onValueChange={setMetric}>
              <SelectTrigger className="mt-1 bg-background"><SelectValue /></SelectTrigger>
              <SelectContent>
                {METRICS.map((m) => <SelectItem key={m.id} value={m.id}>{m.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="stat-label">New result ({meta.unit})</Label>
            <div className="mt-1 flex gap-2">
              <Input
                type="number"
                step={meta.step}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={entries.length ? `Previous: ${entries[0].value}` : 'First measurement'}
                className="bg-background"
              />
              <button onClick={submit} className="flex shrink-0 items-center gap-1 rounded-md bg-primary px-3 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
                <Plus className="h-3.5 w-3.5" /> Log
              </button>
            </div>
          </div>

          <div>
            <p className="stat-label mb-1.5">History</p>
            {entries.length ? (
              <ul className="divide-y divide-border rounded-lg border border-border">
                {entries.map((r) => (
                  <li key={r.id} className="flex items-center justify-between px-3 py-2 text-[12px]">
                    <span className="num-display font-medium">{r.value}{r.unit}</span>
                    <span className="flex items-center gap-2 text-[11px] text-muted-foreground">
                      {r.delta !== null && r.delta !== undefined ? (
                        <span className={r.delta > 0 ? 'flex items-center gap-0.5 text-primary' : r.delta < 0 ? 'flex items-center gap-0.5 text-destructive' : 'flex items-center gap-0.5'}>
                          {r.delta > 0 ? <TrendingUp className="h-3 w-3" /> : r.delta < 0 ? <TrendingDown className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                          {r.delta > 0 ? '+' : ''}{r.delta}
                        </span>
                      ) : null}
                      {formatDate(r.date)}
                      <button onClick={() => deleteRecord(r.id)} aria-label="Delete result" className="text-muted-foreground/60 hover:text-destructive">
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-lg border border-dashed border-border py-5 text-center text-[11.5px] text-muted-foreground">
                No results logged yet. Measure honestly — this is your baseline.
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}