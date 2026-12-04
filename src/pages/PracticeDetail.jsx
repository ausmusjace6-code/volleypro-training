import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, ChevronDown, ArrowUp, ArrowDown, Trash2, Plus, RefreshCw,
  Copy, CheckCircle2, Save, Clock, Users,
} from 'lucide-react';
import { useStore } from '@/lib/store';
import { PREBUILT_PRACTICES, practiceDrillCount, practiceTotal } from '@/lib/practiceGenerator';
import { PRACTICE_DRILLS } from '@/data/practiceLibrary';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import PracticeDrillPicker from '@/components/practice/PracticeDrillPicker';
import { cn } from '@/lib/utils';

const clone = (obj) => JSON.parse(JSON.stringify(obj));

export default function PracticeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { state, savePractice, deletePractice, completePractice, addCustomDrill } = useStore();

  const stored = state.practices.find((p) => p.id === id);
  const prebuilt = PREBUILT_PRACTICES.find((p) => p.id === id);
  const source = stored || prebuilt;

  const [plan, setPlan] = useState(() => (source ? clone(source) : null));
  const [expanded, setExpanded] = useState(null);
  const [picker, setPicker] = useState(null);

  useEffect(() => {
    const next = state.practices.find((p) => p.id === id) || PREBUILT_PRACTICES.find((p) => p.id === id);
    setPlan(next ? clone(next) : null);
    setExpanded(null);
  }, [id]);

  useEffect(() => {
    if (plan) return undefined;
    const meta = document.createElement('meta');
    meta.name = 'prerender-status-code';
    meta.content = '404';
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, [plan]);

  const pool = useMemo(() => [...PRACTICE_DRILLS, ...state.customDrills], [state.customDrills]);

  if (!plan) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
        <p className="font-heading text-2xl uppercase">Practice not found</p>
        <p className="text-[12px] text-muted-foreground">This plan may have been deleted.</p>
        <Link to="/practices" className="rounded-lg bg-primary px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
          Back to practices
        </Link>
      </div>
    );
  }

  const total = practiceTotal(plan);
  const diff = plan.duration - total;
  const readOnly = !stored;

  const updateBlock = (blockId, fn) => setPlan((p) => ({
    ...p,
    blocks: p.blocks.map((b) => (b.id === blockId ? fn(b) : b)),
  }));

  const moveDrill = (blockId, index, dir) => updateBlock(blockId, (b) => {
    const drills = [...b.drills];
    const j = index + dir;
    if (j < 0 || j >= drills.length) return b;
    [drills[index], drills[j]] = [drills[j], drills[index]];
    return { ...b, drills };
  });

  const save = (silent) => {
    savePractice(plan);
    if (!silent) toast({ title: 'Practice saved', description: `${practiceDrillCount(plan)} drills · ${total} minutes` });
  };

  const onPick = (drill) => {
    if (!picker) return;
    if (picker.mode === 'add') {
      updateBlock(picker.blockId, (b) => ({ ...b, drills: [...b.drills, { ...drill }] }));
    } else {
      updateBlock(picker.blockId, (b) => {
        const drills = [...b.drills];
        drills[picker.index] = { ...drill };
        return { ...b, drills };
      });
    }
  };

  const matchDuration = () => {
    if (!diff) return;
    const blocks = clone(plan.blocks);
    for (let bi = blocks.length - 1; bi >= 0 && diff !== 0; bi -= 1) {
      const drills = blocks[bi].drills;
      if (!drills.length) continue;
      const last = drills.length - 1;
      const current = drills[last].duration;
      const allowed = Math.max(0, current - 5);
      const change = diff > 0 ? diff : -Math.min(allowed, -diff);
      drills[last] = { ...drills[last], duration: current + change };
      break;
    }
    setPlan({ ...plan, blocks });
  };

  const handleComplete = () => {
    let target = plan;
    if (!stored) {
      target = { ...clone(plan), id: `pr-${Date.now()}`, prebuilt: false, completedDates: [] };
      savePractice(target);
    }
    completePractice(target);
    toast({ title: 'Practice logged', description: `${target.duration} minutes added to your progress.` });
    navigate('/progress');
  };

  return (
    <div className="animate-fade-up space-y-4">
      <button onClick={() => navigate('/practices')} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Practices
      </button>

      <header>
        <Input
          value={plan.name}
          disabled={readOnly}
          onChange={(e) => setPlan({ ...plan, name: e.target.value })}
          className="border-none bg-transparent px-0 font-heading text-2xl font-semibold uppercase tracking-tight focus-visible:ring-0"
        />
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Target {plan.duration} min</span>
          <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {plan.players} players · {plan.courts} court{plan.courts > 1 ? 's' : ''}</span>
          <span>Level {plan.level}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {plan.focus.map((f) => (
            <span key={f} className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
              {f.replace('_', ' ')}
            </span>
          ))}
        </div>
      </header>

      {readOnly ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-primary/30 bg-primary/5 px-3.5 py-3">
          <p className="text-[11.5px] text-primary">This is a prebuilt plan. Save a copy to edit it.</p>
          <button
            onClick={() => {
              const copy = { ...clone(plan), id: `pr-${Date.now()}`, name: `${plan.name} (my copy)`, prebuilt: false, completedDates: [] };
              savePractice(copy);
              navigate(`/practices/${copy.id}`);
            }}
            className="shrink-0 rounded-md bg-primary px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-primary-foreground"
          >
            Save a copy
          </button>
        </div>
      ) : null}

      <div className="flex items-center justify-between rounded-lg border border-border bg-card px-3.5 py-3">
        <div>
          <p className="stat-label">Plan length</p>
          <p className="num-display mt-0.5 text-lg font-semibold">
            {total} <span className="text-[11px] font-normal text-muted-foreground">/ {plan.duration} min</span>
          </p>
        </div>
        {diff !== 0 ? (
          <button onClick={matchDuration} className="rounded-md border border-primary/40 px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-primary">
            {diff > 0 ? `Add ${diff} min` : `Trim ${Math.abs(diff)} min`}
          </button>
        ) : (
          <span className="flex items-center gap-1 text-[11px] text-primary"><CheckCircle2 className="h-3.5 w-3.5" /> Matches target</span>
        )}
      </div>

      {plan.blocks.map((block) => (
        <section key={block.id} className="rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">{block.label}</h2>
            <span className="text-[10.5px] text-muted-foreground">
              {block.drills.reduce((s, d) => s + d.duration, 0)} min
            </span>
          </div>
          <div className="divide-y divide-border">
            {block.drills.map((drill, i) => {
              const key = `${block.id}-${i}`;
              const isOpen = expanded === key;
              return (
                <div key={key} className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setExpanded(isOpen ? null : key)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
                      <ChevronDown className={cn('h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-180')} />
                      <span className="min-w-0">
                        <span className="block truncate text-[12.5px] font-medium">{drill.name}</span>
                        <span className="block truncate text-[10.5px] text-muted-foreground">{drill.objective}</span>
                      </span>
                    </button>
                    <span className="num-display shrink-0 text-[11px] text-muted-foreground">{drill.duration}m</span>
                  </div>

                  {isOpen ? (
                    <div className="mt-2 space-y-2.5 rounded-lg border border-border bg-background/40 p-3 text-[11.5px] text-muted-foreground">
                      <div>
                        <p className="stat-label mb-1">Setup</p>
                        <p>{drill.setup}</p>
                      </div>
                      <div>
                        <p className="stat-label mb-1">Execution</p>
                        <p>{drill.execution}</p>
                      </div>
                      <div>
                        <p className="stat-label mb-1">Coaching points</p>
                        <ul className="space-y-1">
                          {(drill.coaching || []).map((c, ci) => (
                            <li key={ci} className="flex gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />{c}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="stat-label">Equipment</p>
                        <p>{(drill.equipment || []).join(', ')}</p>
                      </div>

                      {!readOnly ? (
                        <div className="flex flex-wrap items-center gap-1.5 border-t border-border pt-2.5">
                          <select
                            value={drill.duration}
                            onChange={(e) => updateBlock(block.id, (b) => {
                              const drills = [...b.drills];
                              drills[i] = { ...drills[i], duration: Number(e.target.value) };
                              return { ...b, drills };
                            })}
                            className="h-7 rounded border border-input bg-background px-1.5 text-[10.5px]"
                          >
                            {[5, 10, 15, 20, 25, 30].map((m) => <option key={m} value={m}>{m} min</option>)}
                          </select>
                          <button onClick={() => moveDrill(block.id, i, -1)} className="rounded border border-border p-1.5" aria-label="Move up"><ArrowUp className="h-3 w-3" /></button>
                          <button onClick={() => moveDrill(block.id, i, 1)} className="rounded border border-border p-1.5" aria-label="Move down"><ArrowDown className="h-3 w-3" /></button>
                          <button
                            onClick={() => setPicker({ blockId: block.id, mode: 'replace', index: i })}
                            className="flex items-center gap-1 rounded border border-border px-1.5 py-1 text-[10.5px]"
                          >
                            <RefreshCw className="h-3 w-3" /> Replace
                          </button>
                          <button
                            onClick={() => updateBlock(block.id, (b) => ({ ...b, drills: b.drills.filter((_, di) => di !== i) }))}
                            className="ml-auto rounded border border-border p-1.5 text-muted-foreground hover:text-destructive"
                            aria-label="Remove drill"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
          {!readOnly ? (
            <button
              onClick={() => setPicker({ blockId: block.id, mode: 'add' })}
              className="flex w-full items-center justify-center gap-1.5 border-t border-border py-2.5 text-[10.5px] font-semibold uppercase tracking-wider text-primary"
            >
              <Plus className="h-3 w-3" /> Add drill
            </button>
          ) : null}
        </section>
      ))}

      <div className="flex flex-wrap gap-2">
        {!readOnly ? (
          <button onClick={() => save(false)} className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground">
            <Save className="h-3.5 w-3.5" /> Save changes
          </button>
        ) : null}
        <button onClick={handleComplete} className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-primary/40 py-3 text-[12px] font-semibold uppercase tracking-wider text-primary">
          <CheckCircle2 className="h-3.5 w-3.5" /> Mark completed
        </button>
        {stored ? (
          <>
            <button
              onClick={() => {
                const copy = { ...clone(plan), id: `pr-${Date.now()}`, name: `${plan.name} (copy)`, completedDates: [] };
                savePractice(copy);
                toast({ title: 'Practice duplicated' });
                navigate(`/practices/${copy.id}`);
              }}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border px-3.5 py-3 text-[11px] text-muted-foreground"
            >
              <Copy className="h-3.5 w-3.5" /> Duplicate
            </button>
            <button
              onClick={() => {
                if (window.confirm(`Delete "${plan.name}"?`)) {
                  deletePractice(plan.id);
                  navigate('/practices');
                }
              }}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border px-3.5 py-3 text-[11px] text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          </>
        ) : null}
      </div>

      <PracticeDrillPicker
        open={!!picker}
        onOpenChange={(o) => !o && setPicker(null)}
        drills={pool}
        title={picker?.mode === 'replace' ? 'Replace drill' : 'Add drill'}
        onPick={onPick}
        onCreate={(drill) => {
          addCustomDrill(drill);
          onPick(drill);
        }}
      />
    </div>
  );
}