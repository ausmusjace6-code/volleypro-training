import { cn } from '@/lib/utils';

const SKILLS = ['Serving', 'Passing', 'Setting', 'Hitting', 'Blocking', 'Defense', 'Ball control', 'Footwork', 'Jumping', 'Conditioning'];

const GROUPS = [
  { field: 'strongestSkills', label: 'Strongest skills' },
  { field: 'weakestSkills', label: 'Weakest skills' },
  { field: 'improveSkills', label: 'Want to improve' },
];

export default function SkillFields({ form, toggleList }) {
  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Skill check</h2>
      <div className="mt-3 space-y-3">
        {GROUPS.map((group) => (
          <div key={group.field}>
            <p className="text-[11px] text-muted-foreground">{group.label}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {SKILLS.map((skill) => (
                <button
                  key={skill}
                  onClick={() => toggleList(group.field, skill)}
                  className={cn(
                    'rounded-full border px-2.5 py-1 text-[10.5px] transition-colors',
                    (form[group.field] || []).includes(skill)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-muted-foreground',
                  )}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}