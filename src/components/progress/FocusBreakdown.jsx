import { focusLabel } from '@/lib/workoutGenerator';

export default function FocusBreakdown({ categoryCounts }) {
  const entries = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...entries.map(([, n]) => n));

  if (!entries.length) {
    return (
      <p className="py-6 text-center text-[11.5px] text-muted-foreground">
        Complete a session to see how your training is distributed.
      </p>
    );
  }

  return (
    <div className="space-y-2.5">
      {entries.map(([key, count]) => (
        <div key={key}>
          <div className="flex items-center justify-between text-[11.5px]">
            <span>{key === 'practice' ? 'Practice sessions' : focusLabel(key)}</span>
            <span className="num-display text-muted-foreground">{count}</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-primary/80" style={{ width: `${(count / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}