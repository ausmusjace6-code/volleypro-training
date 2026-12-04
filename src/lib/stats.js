import { toKey, todayKey, addDays, startOfWeek, lastNDays, DAY_KEYS } from './date';

export const XP_VALUES = { workout: 60, drill: 18, practice: 90, record: 15 };

export const LEVEL_TITLES = [
  'Rookie', 'Prospect', 'Developmental', 'Starter', 'Rotation Player',
  'All-Conference', 'All-State', 'Team MVP', 'Elite', 'Pro',
];

export function levelFromXp(xp) {
  const level = Math.floor(xp / 400) + 1;
  const into = xp % 400;
  return {
    level,
    into,
    needed: 400,
    pct: Math.round((into / 400) * 100),
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
  };
}

export function completionDates(completions) {
  return [...new Set(completions.map((c) => toKey(c.date)))].sort();
}

export function currentStreak(completions) {
  const dates = new Set(completionDates(completions));
  if (!dates.size) return 0;
  let cursor = new Date();
  if (!dates.has(toKey(cursor))) {
    cursor = addDays(cursor, -1);
    if (!dates.has(toKey(cursor))) return 0;
  }
  let streak = 0;
  while (dates.has(toKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function bestStreak(completions) {
  const dates = completionDates(completions);
  let best = 0;
  let run = 0;
  let prev = null;
  dates.forEach((d) => {
    if (prev && toKey(addDays(new Date(prev), 1)) === d) run += 1;
    else run = 1;
    best = Math.max(best, run);
    prev = d;
  });
  return best;
}

export function statsFor(state) {
  const completions = state.completions || [];
  const weekStart = startOfWeek();
  const weekKeys = DAY_KEYS.map((_, i) => toKey(addDays(weekStart, i)));
  const thisWeek = completions.filter((c) => weekKeys.includes(toKey(c.date)));

  const byType = (t) => completions.filter((c) => c.type === t);
  const minutes = completions.reduce((s, c) => s + (c.minutes || 0), 0);

  const activeDays = new Set(completionDates(completions));
  const trainingDays = state.profile?.trainingDays?.length || 1;
  const elapsedDays = DAY_KEYS.filter((d) => {
    const idx = DAY_KEYS.indexOf(d);
    return idx <= DAY_KEYS.indexOf(DAY_KEYS[(new Date().getDay() + 6) % 7]) && state.profile?.trainingDays?.includes(d);
  }).length;

  const categoryCounts = {};
  completions.forEach((c) => {
    const key = c.focus || c.category || 'other';
    categoryCounts[key] = (categoryCounts[key] || 0) + 1;
  });

  return {
    total: completions.length,
    workouts: byType('workout').length,
    drills: byType('drill').length,
    practices: byType('practice').length,
    minutes,
    streak: currentStreak(completions),
    bestStreak: bestStreak(completions),
    activeDays: activeDays.size,
    weekCount: thisWeek.length,
    weekTarget: trainingDays,
    weekElapsed: elapsedDays,
    weekMinutes: thisWeek.reduce((s, c) => s + (c.minutes || 0), 0),
    weekKeys,
    thisWeek,
    categoryCounts,
    level: levelFromXp(state.xp || 0),
  };
}

export function weeklySeries(completions, weeks = 6) {
  const start = startOfWeek();
  const out = [];
  for (let i = weeks - 1; i >= 0; i -= 1) {
    const ws = addDays(start, -7 * i);
    const keys = DAY_KEYS.map((_, d) => toKey(addDays(ws, d)));
    const items = completions.filter((c) => keys.includes(toKey(c.date)));
    out.push({
      label: i === 0 ? 'This wk' : `${ws.getMonth() + 1}/${ws.getDate()}`,
      sessions: items.length,
      minutes: items.reduce((s, c) => s + (c.minutes || 0), 0),
    });
  }
  return out;
}

export function dailySeries(completions, days = 28) {
  const keys = lastNDays(days);
  return keys.map((k) => {
    const items = completions.filter((c) => toKey(c.date) === k);
    return {
      key: k,
      label: k.slice(5),
      minutes: items.reduce((s, c) => s + (c.minutes || 0), 0),
      sessions: items.length,
    };
  });
}

export function last12WeeksHeatmap(completions) {
  const active = new Set(completionDates(completions));
  const start = addDays(startOfWeek(), -7 * 11);
  return Array.from({ length: 84 }, (_, i) => {
    const key = toKey(addDays(start, i));
    return { key, active: active.has(key) };
  });
}

export function todayStatus(state) {
  const key = todayKey();
  const done = (state.completions || []).filter((c) => toKey(c.date) === key);
  return { done: done.length > 0, count: done.length };
}

export const ACHIEVEMENTS = [
  { id: 'first-step', name: 'First Step', desc: 'Complete your first session', xp: 0, check: (s) => s.total >= 1 },
  { id: 'five-sessions', name: 'Getting Consistent', desc: 'Complete 5 sessions', xp: 0, check: (s) => s.total >= 5 },
  { id: 'twenty', name: 'Twenty Club', desc: 'Complete 20 sessions', xp: 0, check: (s) => s.total >= 20 },
  { id: 'fifty', name: 'Half Century', desc: 'Complete 50 sessions', xp: 0, check: (s) => s.total >= 50 },
  { id: 'streak-3', name: 'Three in a Row', desc: 'Reach a 3-day streak', xp: 0, check: (s) => s.bestStreak >= 3 },
  { id: 'streak-7', name: 'Week Locked In', desc: 'Reach a 7-day streak', xp: 0, check: (s) => s.bestStreak >= 7 },
  { id: 'streak-14', name: 'Two Weeks Strong', desc: 'Reach a 14-day streak', xp: 0, check: (s) => s.bestStreak >= 14 },
  { id: 'full-week', name: 'Perfect Week', desc: 'Hit every training day in one week', xp: 0, check: (s) => s.weekTarget > 0 && s.weekCount >= s.weekTarget },
  { id: 'first-practice', name: 'Coach Mode', desc: 'Complete a practice session', xp: 0, check: (s) => s.practices >= 1 },
  { id: 'drill-10', name: 'Skill Grinder', desc: 'Complete 10 drills', xp: 0, check: (s) => s.drills >= 10 },
  { id: 'minutes-300', name: 'Five Hours In', desc: 'Train for 300 total minutes', xp: 0, check: (s) => s.minutes >= 300 },
  { id: 'minutes-1000', name: 'Thousand Minute Club', desc: 'Train for 1,000 total minutes', xp: 0, check: (s) => s.minutes >= 1000 },
  { id: 'level-5', name: 'Level 5', desc: 'Reach player level 5', xp: 0, check: (s) => s.level.level >= 5 },
  { id: 'level-10', name: 'Level 10', desc: 'Reach player level 10', xp: 0, check: (s) => s.level.level >= 10 },
  { id: 'tested', name: 'Measured', desc: 'Log your first test result', xp: 0, check: (s) => (s.recordsLogged || 0) >= 1 },
  { id: 'improved', name: 'Proof of Work', desc: 'Beat a previous test result', xp: 0, check: (s) => (s.improvements || 0) >= 1 },
];

export function unlockedAchievements(stats, records) {
  const metricMap = {};
  (records || []).forEach((r) => {
    metricMap[r.metric] = (metricMap[r.metric] || 0) + 1;
  });
  const improvements = (records || []).filter((r) => r.delta && r.delta > 0).length;
  const full = {
    ...stats,
    recordsLogged: (records || []).length,
    improvements,
  };
  return ACHIEVEMENTS.map((a) => ({ ...a, unlocked: a.check(full) }));
}

export function dailyChallenge(state) {
  const key = todayKey();
  const todayItems = (state.completions || []).filter((c) => toKey(c.date) === key);
  const options = [
    { id: 'session', label: 'Complete any training session', target: 1, progress: todayItems.length, xp: 40 },
    { id: 'minutes', label: 'Train for 20 minutes today', target: 20, progress: todayItems.reduce((s, c) => s + (c.minutes || 0), 0), xp: 40 },
    { id: 'drills', label: 'Log two skill drills today', target: 2, progress: todayItems.filter((c) => c.type === 'drill').length, xp: 40 },
  ];
  const pick = options[key.split('-').reduce((a, b) => a + Number(b), 0) % options.length];
  return { ...pick, done: pick.progress >= pick.target };
}

export function weeklyChallenge(state, stats) {
  const target = Math.max(1, stats.weekTarget);
  return {
    label: `Complete ${target} session${target === 1 ? '' : 's'} this week`,
    target,
    progress: stats.weekCount,
    done: stats.weekCount >= target,
    xp: 150,
  };
}