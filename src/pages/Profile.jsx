import { useEffect, useRef, useState } from 'react';
import { Save, Download, Upload, Trash2, Bell, Camera, ShieldCheck } from 'lucide-react';
import { useStore } from '@/lib/store';
import { DAY_KEYS } from '@/lib/date';
import { resizeImageFile } from '@/lib/image';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import PlayerAvatar from '@/components/PlayerAvatar';
import PositionFields from '@/components/profile/PositionFields';
import SkillFields from '@/components/profile/SkillFields';
import GoalFields from '@/components/profile/GoalFields';
import { cn } from '@/lib/utils';

const POSITIONS = ['Outside Hitter', 'Opposite', 'Middle Blocker', 'Setter', 'Libero', 'Defensive Specialist', 'All-Around'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Elite'];
const EXPERIENCE = ['Under 1 year', '1-3 years', '3-5 years', '5-8 years', '8+ years'];
const GOALS = ['Vertical jump', 'Hitting power', 'Ball control', 'Serve consistency', 'Defence', 'Setting', 'Overall fitness', 'Injury prevention', 'Team play'];

export default function Profile() {
  const { state, updateProfile, exportData, importData, resetProgress } = useStore();
  const { toast } = useToast();
  const [form, setForm] = useState(state.profile);
  const fileRef = useRef(null);
  const importRef = useRef(null);

  useEffect(() => { setForm(state.profile); }, [state.profile]);

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const toggleList = (field, value) => setForm((f) => ({
    ...f,
    [field]: f[field].includes(value) ? f[field].filter((v) => v !== value) : [...f[field], value],
  }));

  const save = () => {
    updateProfile(form);
    toast({ title: 'Profile saved', description: 'Workouts will use these settings from now on.' });
  };

  const onAvatar = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageFile(file);
      setForm((f) => ({ ...f, avatar: dataUrl }));
    } catch (err) {
      toast({ title: 'Could not read that image', variant: 'destructive' });
    }
  };

  const download = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spike-training-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: 'Backup downloaded' });
  };

  const onImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      importData(await file.text());
      toast({ title: 'Backup restored' });
    } catch (err) {
      toast({ title: 'That file could not be imported', variant: 'destructive' });
    }
    e.target.value = '';
  };

  const enableNotifications = async () => {
    if (!('Notification' in window)) {
      toast({ title: 'Notifications are not supported here', variant: 'destructive' });
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      setForm((f) => ({ ...f, reminders: { ...f.reminders, daily: true } }));
      toast({ title: 'Reminders on', description: 'You will be reminded while the app is open.' });
    } else {
      toast({ title: 'Permission denied by the browser', variant: 'destructive' });
    }
  };

  return (
    <div className="animate-fade-up space-y-4">
      <header>
        <p className="stat-label">Player</p>
        <h1 className="mt-1 font-heading text-3xl font-semibold uppercase leading-none tracking-tight">Profile</h1>
      </header>

      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-4">
          <button onClick={() => fileRef.current?.click()} className="relative" aria-label="Change profile picture">
            <PlayerAvatar name={form.name} src={form.avatar} size={64} />
            <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background text-primary">
              <Camera className="h-3 w-3" />
            </span>
          </button>
          <div className="min-w-0 flex-1">
            <Label className="stat-label">Player name</Label>
            <Input
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Your name"
              className="mt-1 h-9 bg-background"
            />
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={onAvatar} className="hidden" />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div>
            <Label className="stat-label">Age</Label>
            <Input type="number" value={form.age} onChange={(e) => set('age', e.target.value)} className="mt-1 h-9 bg-background" placeholder="16" />
          </div>
          <div>
            <Label className="stat-label">Height (cm)</Label>
            <Input type="number" value={form.heightCm} onChange={(e) => set('heightCm', e.target.value)} className="mt-1 h-9 bg-background" placeholder="183" />
          </div>
          <div>
            <Label className="stat-label">Weight (kg)</Label>
            <Input type="number" value={form.weightKg} onChange={(e) => set('weightKg', e.target.value)} className="mt-1 h-9 bg-background" placeholder="Optional" />
          </div>
          <div>
            <Label className="stat-label">Dominant hand</Label>
            <Select value={form.dominantHand} onValueChange={(v) => set('dominantHand', v)}>
              <SelectTrigger className="mt-1 h-9 bg-background"><SelectValue /></SelectTrigger>
              <SelectContent>
                {['Right', 'Left'].map((h) => <SelectItem key={h} value={h}>{h}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-2">
            <Label className="stat-label">Position</Label>
            <Select value={form.position} onValueChange={(v) => set('position', v)}>
              <SelectTrigger className="mt-1 h-9 bg-background"><SelectValue /></SelectTrigger>
              <SelectContent>
                {POSITIONS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-2">
            <Label className="stat-label">Skill level</Label>
            <Select value={form.skillLevel} onValueChange={(v) => set('skillLevel', v)}>
              <SelectTrigger className="mt-1 h-9 bg-background"><SelectValue /></SelectTrigger>
              <SelectContent>
                {LEVELS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-2">
            <Label className="stat-label">Training experience</Label>
            <Select value={form.experience} onValueChange={(v) => set('experience', v)}>
              <SelectTrigger className="mt-1 h-9 bg-background"><SelectValue /></SelectTrigger>
              <SelectContent>
                {EXPERIENCE.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Main goals</h2>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {GOALS.map((g) => (
            <button
              key={g}
              onClick={() => toggleList('goals', g)}
              className={cn(
                'rounded-full border px-2.5 py-1.5 text-[11px] transition-colors',
                form.goals.includes(g) ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground',
              )}
            >
              {g}
              </button>
              ))}
              </div>
              <GoalFields form={form} set={set} />
              </section>

              <PositionFields form={form} set={set} toggleList={toggleList} />

              <SkillFields form={form} toggleList={toggleList} />

      <section className="rounded-xl border border-border bg-card p-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Training availability</h2>
        <div className="mt-2.5 grid grid-cols-7 gap-1.5">
          {DAY_KEYS.map((d) => (
            <button
              key={d}
              onClick={() => toggleList('trainingDays', d)}
              className={cn(
                'rounded-md border py-2 text-[11px] font-medium transition-colors',
                form.trainingDays.includes(d) ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground',
              )}
            >
              {d}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[10.5px] text-muted-foreground">
          These set your weekly training target. Day-by-day focus lives in the weekly schedule on Train.
        </p>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <Label className="stat-label">Preferred workout length</Label>
            <span className="num-display text-[12px] text-primary">{form.preferredDuration} min</span>
          </div>
          <Slider
            value={[form.preferredDuration]}
            min={15}
            max={45}
            step={5}
            onValueChange={([v]) => set('preferredDuration', v)}
            className="mt-2"
          />
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <Bell className="h-3.5 w-3.5 text-primary" />
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Reminders</h2>
        </div>
        <div className="mt-3 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12.5px]">Daily workout reminder</p>
              <p className="text-[10.5px] text-muted-foreground">Fires while the app is open in your browser</p>
            </div>
            <Switch
              checked={!!form.reminders?.daily}
              onCheckedChange={(v) => {
                if (v) enableNotifications();
                else set('reminders', { ...form.reminders, daily: false });
              }}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12.5px]">Weekly progress check</p>
              <p className="text-[10.5px] text-muted-foreground">A reminder to review your week</p>
            </div>
            <Switch
              checked={!!form.reminders?.weekly}
              onCheckedChange={(v) => set('reminders', { ...form.reminders, weekly: v })}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label className="stat-label">Reminder time</Label>
            <Input
              type="time"
              value={form.reminders?.time || '18:00'}
              onChange={(e) => set('reminders', { ...form.reminders, time: e.target.value })}
              className="h-8 w-28 bg-background text-[12px]"
            />
          </div>
        </div>
      </section>

      <button
        onClick={save}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-primary-foreground"
      >
        <Save className="h-4 w-4" /> Save profile
      </button>

      <section className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Your data</h2>
        </div>
        <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">
          No account needed. Everything — profile, sessions, drills, practices and test results — is saved on this
          device only. Export a backup to move it to another device.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={download} className="flex items-center justify-center gap-1.5 rounded-lg border border-border py-2.5 text-[11px] font-medium">
            <Download className="h-3.5 w-3.5" /> Export backup
          </button>
          <button onClick={() => importRef.current?.click()} className="flex items-center justify-center gap-1.5 rounded-lg border border-border py-2.5 text-[11px] font-medium">
            <Upload className="h-3.5 w-3.5" /> Import backup
          </button>
          <input ref={importRef} type="file" accept="application/json" onChange={onImport} className="hidden" />
        </div>
        <button
          onClick={() => {
            if (window.confirm('Delete all local training data? This cannot be undone.')) {
              resetProgress();
              toast({ title: 'Local data cleared' });
            }
          }}
          className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-destructive/40 py-2.5 text-[11px] font-medium text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" /> Reset all data
        </button>
      </section>
    </div>
  );
}