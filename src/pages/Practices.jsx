import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ChevronRight, Copy, Trash2, CheckCircle2, ClipboardList } from 'lucide-react';
import { useStore } from '@/lib/store';
import { PREBUILT_PRACTICES, practiceDrillCount, practiceTotal } from '@/lib/practiceGenerator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import PracticeGeneratorDialog from '@/components/practice/PracticeGeneratorDialog';

export default function Practices() {
  const { state, savePractice, deletePractice } = useStore();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [genOpen, setGenOpen] = useState(false);

  const generate = (practice) => {
    savePractice(practice);
    toast({ title: 'Practice plan created', description: `${practice.duration} minutes across ${practice.blocks.length} blocks.` });
    navigate(`/practices/${practice.id}`);
  };

  const copyPrebuilt = (plan) => {
    const copy = {
      ...JSON.parse(JSON.stringify(plan)),
      id: `pr-${Date.now()}`,
      name: `${plan.name} (my copy)`,
      prebuilt: false,
      completedDates: [],
      createdAt: new Date().toISOString(),
    };
    savePractice(copy);
    toast({ title: 'Plan copied', description: 'You can now edit this practice freely.' });
    navigate(`/practices/${copy.id}`);
  };

  const duplicate = (practice) => {
    const copy = {
      ...JSON.parse(JSON.stringify(practice)),
      id: `pr-${Date.now()}`,
      name: `${practice.name} (copy)`,
      completedDates: [],
      createdAt: new Date().toISOString(),
    };
    savePractice(copy);
    toast({ title: 'Practice duplicated' });
  };

  return (
    <div className="animate-fade-up space-y-4">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="stat-label">School & team</p>
          <h1 className="mt-1 font-heading text-3xl font-semibold uppercase leading-none tracking-tight">Practice Planner</h1>
        </div>
        <button
          onClick={() => setGenOpen(true)}
          className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-primary-foreground"
        >
          <Plus className="h-3.5 w-3.5" /> New practice
        </button>
      </header>

      <Tabs defaultValue="mine" className="space-y-3">
        <TabsList className="grid w-full grid-cols-2 bg-secondary">
          <TabsTrigger value="mine" className="text-[12px]">My practices ({state.practices.length})</TabsTrigger>
          <TabsTrigger value="library" className="text-[12px]">Prebuilt library</TabsTrigger>
        </TabsList>

        <TabsContent value="mine" className="space-y-2.5">
          {state.practices.length ? state.practices.map((p) => (
            <div key={p.id} className="rounded-xl border border-border bg-card p-4">
              <button onClick={() => navigate(`/practices/${p.id}`)} className="w-full text-left">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-heading text-lg font-semibold uppercase leading-tight">{p.name}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {practiceTotal(p)} min · {practiceDrillCount(p)} drills · {p.players} players · {p.courts} court{p.courts > 1 ? 's' : ''}
                    </p>
                    <p className="mt-1 text-[10.5px] uppercase tracking-wide text-muted-foreground/70">
                      {p.focus.map((f) => f.replace('_', ' ')).join(' · ')}
                    </p>
                  </div>
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
                </div>
              </button>
              <div className="mt-3 flex items-center gap-3 border-t border-border pt-2.5 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> {p.completedDates?.length || 0} completed
                </span>
                <button onClick={() => duplicate(p)} className="ml-auto flex items-center gap-1"><Copy className="h-3 w-3" /> Duplicate</button>
                <button
                  onClick={() => { if (window.confirm(`Delete "${p.name}"?`)) deletePractice(p.id); }}
                  className="flex items-center gap-1 hover:text-destructive"
                >
                  <Trash2 className="h-3 w-3" /> Delete
                </button>
              </div>
            </div>
          )) : (
            <div className="rounded-xl border border-dashed border-border py-12 text-center">
              <ClipboardList className="mx-auto h-6 w-6 text-muted-foreground" />
              <p className="mt-3 text-[13px] font-medium">No saved practices</p>
              <p className="mx-auto mt-1 max-w-xs text-[11.5px] text-muted-foreground">
                Generate a plan in seconds, or start from one of the prebuilt sessions.
              </p>
              <button onClick={() => setGenOpen(true)} className="mt-4 rounded-lg bg-primary px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
                Plan a practice
              </button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="library" className="space-y-2.5">
          {PREBUILT_PRACTICES.map((p) => (
            <div key={p.id} className="rounded-xl border border-border bg-card p-4">
              <p className="font-heading text-lg font-semibold uppercase leading-tight">{p.name}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {p.duration} min · {practiceDrillCount(p)} drills · {p.players} players · Level {p.level}
              </p>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground/90">
                {p.blocks.map((b) => b.label).join(' · ')}
              </p>
              <button
                onClick={() => copyPrebuilt(p)}
                className="mt-3 w-full rounded-lg border border-primary/40 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-primary"
              >
                Use this plan
              </button>
            </div>
          ))}
        </TabsContent>
      </Tabs>

      <PracticeGeneratorDialog open={genOpen} onOpenChange={setGenOpen} onGenerate={generate} />
    </div>
  );
}