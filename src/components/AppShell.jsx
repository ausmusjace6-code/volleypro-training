import { useEffect } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { Home, Dumbbell, Target, ClipboardList, BarChart3, User, Layers, ArrowUpCircle, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/lib/store';
import { todayKey, toKey, startOfWeek, addDays } from '@/lib/date';

const ITEMS = [
  { to: '/', label: 'Home', icon: Home, mobile: true },
  { to: '/train', label: 'Train', icon: Dumbbell, mobile: true },
  { to: '/drills', label: 'Drills', icon: Target, mobile: true },
  { to: '/development', label: 'Development', icon: Layers },
  { to: '/vertical', label: 'Jump Lab', icon: ArrowUpCircle },
  { to: '/club', label: 'Club Volleyball', short: 'Club', icon: Activity, mobile: true },
  { to: '/practices', label: 'Practices', icon: ClipboardList, mobile: true },
  { to: '/progress', label: 'Progress', icon: BarChart3, mobile: true },
  { to: '/profile', label: 'Profile', icon: User, mobile: true },
];

export default function AppShell() {
  const { state } = useStore();

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'granted') return;
    const reminders = state.profile.reminders || {};
    const today = todayKey();
    const doneToday = state.completions.some((c) => toKey(c.date) === today);

    const dailyKey = `spike-reminded-${today}`;
    if (reminders.daily && !doneToday && !window.localStorage.getItem(dailyKey)) {
      const [h, m] = (reminders.time || '18:00').split(':').map(Number);
      const now = new Date();
      if (now.getHours() * 60 + now.getMinutes() >= h * 60 + m) {
        new Notification('SPIKE — time to train', { body: "Today's volleyball session is waiting." });
        window.localStorage.setItem(dailyKey, '1');
      }
    }

    const weekKey = `spike-weekly-${toKey(startOfWeek())}`;
    if (reminders.weekly && !window.localStorage.getItem(weekKey)) {
      const weekEnd = addDays(startOfWeek(), 6);
      if (toKey(new Date()) === toKey(weekEnd)) {
        new Notification('SPIKE — weekly check-in', { body: 'Review your week and plan the next one.' });
        window.localStorage.setItem(weekKey, '1');
      }
    }
  }, [state.profile.reminders, state.completions]);

  return (
    <div className="min-h-screen bg-background">
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-60 flex-col border-r border-border bg-[#0a0a0a] px-4 py-6">
        <Link to="/" className="mb-10 flex items-baseline gap-2 px-2">
          <span className="font-heading text-2xl font-bold uppercase tracking-[0.18em] text-primary">Spike</span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Performance</span>
        </Link>
        <nav className="flex flex-col gap-1">
          {ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                isActive ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60',
              )}
            >
              {({ isActive }) => (
                <>
                  <Icon className={cn('h-[18px] w-[18px]', isActive && 'text-primary')} strokeWidth={2} />
                  <span className="font-medium">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto px-2 text-[11px] leading-relaxed text-muted-foreground/70">
          Training data is stored on this device only.
        </div>
      </aside>

      <div className="lg:pl-60">
        <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-5 sm:px-6 lg:pb-12 lg:pt-8">
          <Outlet />
        </main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-[#0a0a0a]/95 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-7">
          {ITEMS.filter((item) => item.mobile).map(({ to, label, short, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => cn(
                'flex flex-col items-center gap-1 py-2.5 text-[10px] transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              {({ isActive }) => (
                <>
                  <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.4 : 1.9} />
                  <span className="tracking-wide">{short || label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}