import { PRACTICE_DRILLS, PRACTICE_CATEGORIES } from '@/data/practiceLibrary';

const CAT_LABEL = PRACTICE_CATEGORIES.reduce((acc, c) => {
  acc[c.id] = c.label;
  return acc;
}, {});

function makeRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) % 100000;
  return h || 7;
}

const SEGMENTS = [
  { id: 'warmup', label: 'Warm-up', weight: 0.15, cats: ['warmup'] },
  { id: 'ball_control', label: 'Ball Control', weight: 0.12, cats: ['ball_control', 'passing'] },
  { id: 'technical', label: 'Technical Focus', weight: 0.24, cats: [] },
  { id: 'position', label: 'Position Specific', weight: 0.1, cats: ['hitting', 'passing', 'setting', 'blocking', 'defense', 'serving', 'serve_receive'] },
  { id: 'team', label: 'Team Drills', weight: 0.16, cats: ['team', 'transition', 'defense', 'serve_receive'] },
  { id: 'game', label: 'Competitive Games', weight: 0.16, cats: ['game'] },
  { id: 'cooldown', label: 'Cool-down', weight: 0.07, cats: ['cooldown'] },
];

export const PRACTICE_FOCUS_OPTIONS = [
  'serving', 'serve_receive', 'passing', 'setting', 'hitting', 'blocking', 'defense', 'transition', 'team', 'conditioning', 'game',
];

export function segmentBudgets(duration) {
  const totalUnits = Math.round(duration / 5);
  const includePosition = totalUnits >= 10;
  const segments = SEGMENTS.filter((s) => includePosition || s.id !== 'position');
  const weightSum = segments.reduce((s, x) => s + x.weight, 0);

  const alloc = segments.map((s) => {
    const raw = (s.weight / weightSum) * totalUnits;
    return { ...s, raw, units: Math.max(1, Math.floor(raw)) };
  });

  let total = alloc.reduce((s, x) => s + x.units, 0);
  while (total < totalUnits) {
    const target = [...alloc].sort((a, b) => (b.raw - b.units) - (a.raw - a.units))[0];
    target.units += 1;
    total += 1;
  }
  while (total > totalUnits) {
    const target = [...alloc]
      .filter((a) => a.units > 1)
      .sort((a, b) => (a.raw - a.units) - (b.raw - b.units))[0];
    if (!target) break;
    target.units -= 1;
    total -= 1;
  }
  return alloc.map((a) => ({ ...a, minutes: a.units * 5 }));
}

function fillBlock(pool, minutes, rng, used) {
  const picks = [];
  let remaining = minutes;
  let guard = 0;
  while (remaining > 0 && guard < 30) {
    guard += 1;
    const fresh = pool.filter((d) => d.duration <= remaining && !used.has(d.id));
    const candidates = fresh.length ? fresh : pool.filter((d) => d.duration <= remaining);
    if (!candidates.length) break;
    const exact = candidates.filter((d) => d.duration === remaining);
    const list = exact.length ? exact : candidates;
    const choice = list[Math.floor(rng() * list.length)];
    used.add(choice.id);
    picks.push({ ...choice, duration: choice.duration });
    remaining -= choice.duration;
  }
  if (remaining > 0 && picks.length) {
    picks[picks.length - 1] = {
      ...picks[picks.length - 1],
      duration: picks[picks.length - 1].duration + remaining,
    };
    remaining = 0;
  }
  if (!picks.length && pool.length) {
    picks.push({ ...pool[0], duration: minutes });
  }
  return picks;
}

export function generatePractice(options) {
  const {
    duration = 60,
    players = 12,
    courts = 1,
    level = 2,
    focus = [],
    position = '',
    name = '',
  } = options;

  const seed = hashString(`${duration}-${players}-${level}-${focus.join(',')}-${position}-${name}`);
  const rng = makeRng(seed);
  const budgets = segmentBudgets(duration);
  const focusCats = focus.length ? focus : ['hitting', 'passing', 'setting'];
  const used = new Set();

  const blocks = budgets.map((segment) => {
    const cats = segment.id === 'technical' ? focusCats : segment.cats;
    let pool = PRACTICE_DRILLS.filter(
      (d) => cats.includes(d.category) && d.minPlayers <= Math.max(players, 1) && d.level <= level + 1,
    );
    if (!pool.length) {
      pool = PRACTICE_DRILLS.filter((d) => cats.includes(d.category));
    }
    if (!pool.length) pool = PRACTICE_DRILLS.filter((d) => d.category === 'ball_control');
    const drills = fillBlock(pool, segment.minutes, rng, used);
    return {
      id: `${segment.id}-${Math.random().toString(36).slice(2, 6)}`,
      segment: segment.id,
      label: segment.label,
      minutes: segment.minutes,
      drills,
    };
  });

  const focusLabels = (focus.length ? focus : ['hitting', 'passing', 'setting'])
    .map((f) => CAT_LABEL[f] || f);
  const autoName = `${duration}-Minute ${focusLabels.slice(0, 2).join(' + ')} Practice`;

  return {
    id: `pr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: name || autoName,
    duration,
    players,
    courts,
    level,
    focus: focus.length ? focus : ['hitting', 'passing', 'setting'],
    position,
    blocks,
    completedDates: [],
    createdAt: new Date().toISOString(),
  };
}

export function practiceTotal(practice) {
  return (practice.blocks || []).reduce(
    (sum, b) => sum + b.drills.reduce((s, d) => s + (d.duration || 0), 0),
    0,
  );
}

export function practiceDrillCount(practice) {
  return (practice.blocks || []).reduce((sum, b) => sum + b.drills.length, 0);
}

export function resequence(practice, blockId, from, to) {
  const blocks = practice.blocks.map((b) => {
    if (b.id !== blockId) return b;
    const drills = [...b.drills];
    const [moved] = drills.splice(from, 1);
    drills.splice(to, 0, moved);
    return { ...b, drills };
  });
  return { ...practice, blocks };
}

const PREBUILT_SOURCES = [
  { key: 'full-team-90', name: 'Full Team Practice', duration: 90, players: 14, courts: 1, level: 2, focus: ['serving', 'passing', 'hitting', 'defense'], position: '' },
  { key: 'serve-pass-60', name: 'Serving & Passing Session', duration: 60, players: 10, courts: 1, level: 2, focus: ['serving', 'serve_receive', 'passing'], position: '' },
  { key: 'hitting-45', name: 'Hitting Clinic', duration: 45, players: 8, courts: 1, level: 3, focus: ['hitting', 'setting'], position: 'Outside Hitter' },
  { key: 'defense-75', name: 'Defensive Systems', duration: 75, players: 12, courts: 1, level: 3, focus: ['defense', 'blocking', 'transition'], position: 'Libero' },
  { key: 'beginner-60', name: 'Beginner Fundamentals', duration: 60, players: 14, courts: 2, level: 1, focus: ['passing', 'setting', 'serving'], position: '' },
  { key: 'prematch-30', name: 'Pre-Match Activation', duration: 30, players: 12, courts: 1, level: 2, focus: ['serving', 'passing'], position: '' },
];

export const PREBUILT_PRACTICES = PREBUILT_SOURCES.map((src) => {
  const practice = generatePractice(src);
  return { ...practice, id: `prebuilt-${src.key}`, prebuilt: true };
});