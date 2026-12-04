import { Moon, Dumbbell, HeartPulse } from 'lucide-react';
import { DAY_KEYS, DAY_LONG } from '@/lib/date';
import { FOCUS_KEYS, FOCUS_LABELS } from '@/data/focusPlans';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/lib/store';

export default function ScheduleEditor() {
  const { state, updateSchedule } = useStore();

  const valueFor = (day) => {
    const slot = state.schedule[day] || {};
    if (slot.customWorkoutId) return `custom:${slot.customWorkoutId}`;
    if (slot.type === 'rest') return 'rest';
    if (slot.type === 'recovery') return 'recovery';
    return `focus:${slot.focus || 'full_body'}`;
  };

  const apply = (day, value) => {
    if (value === 'rest') return updateSchedule(day, { type: 'rest', focus: null, customWorkoutId: null });
    if (value === 'recovery') return updateSchedule(day, { type: 'recovery', focus: 'mobility', customWorkoutId: null });
    if (value.startsWith('custom:')) {
      return updateSchedule(day, { type: 'training', focus: 'full_body', customWorkoutId: value.slice(7) });
    }
    return updateSchedule(day, { type: 'training', focus: value.slice(6), customWorkoutId: null });
  };

  return (
    <div className="divide-y divide-border">
      {DAY_KEYS.map((day) => {
        const slot = state.schedule[day] || {};
        return (
          <div key={day} className="flex items-center gap-3 py-2.5">
            <span className="w-8 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{day}</span>
            <span className="hidden w-24 text-[12px] sm:block">{DAY_LONG[day]}</span>
            <div className="flex-1">
              <Select value={valueFor(day)} onValueChange={(v) => apply(day, v)}>
                <SelectTrigger className="h-9 w-full border-border bg-background/50 text-[12px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rest">
                    <span className="flex items-center gap-2"><Moon className="h-3.5 w-3.5" /> Rest day</span>
                  </SelectItem>
                  <SelectItem value="recovery">
                    <span className="flex items-center gap-2"><HeartPulse className="h-3.5 w-3.5" /> Recovery & mobility</span>
                  </SelectItem>
                  {FOCUS_KEYS.map((key) => (
                    <SelectItem key={key} value={`focus:${key}`}>{FOCUS_LABELS[key]}</SelectItem>
                  ))}
                  {state.customWorkouts.map((w) => (
                    <SelectItem key={w.id} value={`custom:${w.id}`}>
                      <span className="flex items-center gap-2"><Dumbbell className="h-3.5 w-3.5" /> {w.name}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {slot.type === 'rest' ? (
              <span className="hidden text-[11px] text-muted-foreground sm:block">Recover</span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}