import { last12WeeksHeatmap } from '@/lib/stats';

export default function ConsistencyHeatmap({ completions }) {
  const cells = last12WeeksHeatmap(completions);
  const weeks = [];
  for (let i = 0; i < 12; i += 1) weeks.push(cells.slice(i * 7, i * 7 + 7));

  return (
    <div>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((cell) => (
              <div
                key={cell.key}
                title={cell.key}
                className={cell.active ? 'h-3 w-3 rounded-sm bg-primary' : 'h-3 w-3 rounded-sm bg-secondary'}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
        <span>{cells.length} days</span>
        <span className="ml-auto flex items-center gap-1">
          Less <span className="h-2.5 w-2.5 rounded-sm bg-secondary" />
          <span className="h-2.5 w-2.5 rounded-sm bg-primary" /> More
        </span>
      </div>
    </div>
  );
}