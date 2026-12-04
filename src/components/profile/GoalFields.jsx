import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function GoalFields({ form, set }) {
  return (
    <div className="mt-4 space-y-3 border-t border-border pt-3.5">
      <div>
        <Label className="stat-label">This season&apos;s goals</Label>
        <Textarea
          value={form.seasonGoals || ''}
          onChange={(e) => set('seasonGoals', e.target.value)}
          placeholder="e.g. Start every match, pass 2.2 or better, add 3 cm to my approach jump"
          className="mt-1 min-h-[68px] bg-background text-[12.5px]"
        />
      </div>
      <div>
        <Label className="stat-label">Long-term goals</Label>
        <Textarea
          value={form.longTermGoals || ''}
          onChange={(e) => set('longTermGoals', e.target.value)}
          placeholder="e.g. Play club volleyball next season and train for a starting spot"
          className="mt-1 min-h-[68px] bg-background text-[12.5px]"
        />
      </div>
      <p className="text-[10.5px] text-muted-foreground">You can change these any time during the season.</p>
    </div>
  );
}