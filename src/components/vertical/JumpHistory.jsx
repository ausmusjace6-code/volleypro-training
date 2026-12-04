import { Trash2 } from 'lucide-react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatDate } from '@/lib/date';
import { formatLength } from '@/lib/units';
import { seriesFor, summarizeTest } from '@/lib/jump';

export default function JumpHistory({ tests, units, onDelete }) {
  const series = seriesFor(tests);
  const rows = [...series].length
    ? [...(tests || [])].sort((a, b) => new Date(b.date) - new Date(a.date))
    : [];

  if (!rows.length) {
    return (
      <section className="rounded-xl border border-dashed border-border py-10 text-center">
        <p className="text-[12.5px] font-medium">No jump tests yet</p>
        <p className="mx-auto mt-1 max-w-xs text-[11.5px] text-muted-foreground">
          Record a test to start your history, set a personal best and see the trend.
        </p>
      </section>
    );
  }

  return (
    <div className="space-y-3">
      <section className="rounded-xl border border-border bg-card p-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Jump trend</h2>
        <div className="mt-3 h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
              <CartesianGrid stroke="hsl(0 0% 16%)" strokeDasharray="2 4" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: 'hsl(0 0% 58%)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'hsl(0 0% 58%)' }} axisLine={false} tickLine={false} width={44} />
              <Tooltip
                contentStyle={{ background: '#121212', border: '1px solid #2a2a2a', borderRadius: 8, fontSize: 11 }}
                labelStyle={{ color: '#a1a1a1' }}
              />
              <Line type="monotone" dataKey="approach" name="Approach" stroke="hsl(76 100% 54%)" strokeWidth={2} dot={{ r: 2.5 }} connectNulls />
              <Line type="monotone" dataKey="standing" name="Standing" stroke="hsl(175 60% 45%)" strokeWidth={2} dot={{ r: 2.5 }} strokeDasharray="4 3" connectNulls />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-1 flex items-center gap-3 text-[10.5px] text-muted-foreground">
          <span className="flex items-center gap-1"><span className="h-1.5 w-4 rounded-full bg-primary" /> Approach jump</span>
          <span className="flex items-center gap-1"><span className="h-1.5 w-4 rounded-full bg-chart-2" /> Standing jump</span>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <h2 className="border-b border-border px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Test history
        </h2>
        <ul className="divide-y divide-border">
          {rows.map((test) => {
            const { standing, approach, touch } = summarizeTest(test);
            return (
              <li key={test.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-[12px] font-medium">{formatDate(test.date)}</p>
                  <p className="text-[11px] text-muted-foreground">
                    Reach {formatLength(test.standingReach, units)} · Touch {formatLength(touch, units)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="num-display text-[12px] text-primary">{formatLength(approach, units)}</p>
                    <p className="text-[10px] text-muted-foreground">approach</p>
                  </div>
                  <div className="text-right">
                    <p className="num-display text-[12px]">{formatLength(standing, units)}</p>
                    <p className="text-[10px] text-muted-foreground">standing</p>
                  </div>
                  <button
                    onClick={() => onDelete(test.id)}
                    aria-label="Delete test"
                    className="text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}