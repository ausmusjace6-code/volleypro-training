import { EXERCISE_MAP } from '@/data/exercises';
import { DRILLS } from '@/data/drills';
import { FOCUS_PLANS, FOCUS_LABELS } from '@/data/focusPlans';

const DRILL_MAP = DRILLS.reduce((acc, d) => {
  acc[d.id] = d;
  return acc;
}, {});

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Elite'];

const SETS_DELTA = { Beginner: -1, Intermediate: 0, Advanced: 1, Elite: 1 };
const JUMP_CAP = { Beginner: 4, Intermediate: 6, Advanced: 8, Elite: 9 };
const DIFFICULTY_INDEX = { Beginner: 1, Intermediate: 2, Advanced: 3, Elite: 4 };

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) % 100000;
  return h;
}

function parseReps(reps) {
  const match = String(reps).match(/[\d.]+/);
  const num = match ? parseFloat(match[0]) : 10;
  return /sec/i.test(String(reps)) ? Math.min(num, 90) : num * 3;
}

export function estimateItemSeconds(item) {
  if (item.minutes) return item.minutes * 60;
  const sets = item.sets || 1;
  return sets * (parseReps(item.reps) + (item.rest || 45));
}

export function workoutMinutes(workout) {
  const seconds = workout.blocks.reduce(
    (sum, block) => sum + block.items.reduce((s, item) => s + estimateItemSeconds(item), 0),
    0,
  );
  return Math.max(5, Math.round(seconds / 60 / 5) * 5);
}

function exerciseItem(id, setsDelta) {
  const ex = EXERCISE_MAP[id];
  if (!ex) return null;
  return {
    key: `ex-${id}-${Math.random().toString(36).slice(2, 7)}`,
    kind: 'exercise',
    refId: id,
    name: ex.name,
    sets: Math.max(1, ex.sets + setsDelta),
    reps: ex.reps,
    rest: ex.rest,
    target: ex.targets.join(' · '),
    cues: ex.technique,
    tips: [ex.tip, `Easier: ${ex.easier}`, `Harder: ${ex.harder}`].filter(Boolean),
    jumpLoad: ex.jumpLoad,
    difficulty: ex.difficulty,
  };
}

function drillItem(id) {
  const d = DRILL_MAP[id];
  if (!d) return null;
  return {
    key: `dr-${id}-${Math.random().toString(36).slice(2, 7)}`,
    kind: 'drill',
    refId: id,
    name: d.name,
    sets: d.sets,
    reps: d.reps,
    rest: 45,
    minutes: d.duration,
    target: d.skill,
    cues: d.instructions,
    tips: d.tips,
    jumpLoad: 0,
    difficulty: d.difficulty,
  };
}

export function buildItem(refId, setsDelta = 0) {
  return exerciseItem(refId, setsDelta) || drillItem(refId);
}

export function generateWorkout({ profile, dateKey, focus }) {
  const plan = FOCUS_PLANS[focus] || FOCUS_PLANS.full_body;
  const level = profile?.skillLevel || 'Intermediate';
  const delta = SETS_DELTA[level] ?? 0;
  const cap = JUMP_CAP[level] ?? 6;
  const target = Math.min(45, Math.max(15, profile?.preferredDuration || 30));
  const seed = hash(`${dateKey}-${focus}-${level}`);
  const variant = plan.variants[seed % plan.variants.length];

  const short = target <= 15;
  const long = target >= 40;

  const warmupIds = plan.warmup.slice(0, short ? 2 : 3);
  const cooldownIds = plan.cooldown.slice(0, short ? 2 : 3);

  const warmup = warmupIds.map((id) => buildItem(id, 0)).filter(Boolean);
  const cooldown = cooldownIds.map((id) => buildItem(id, 0)).filter(Boolean);

  let jumpUsed = [...warmup, ...cooldown].reduce((s, i) => s + (i.jumpLoad || 0), 0);
  const maxMain = short ? 5 : 6;
  const main = [];
  const overflow = [];
  let usedSec = [...warmup, ...cooldown].reduce((s, i) => s + estimateItemSeconds(i), 0);
  const budgetSec = target * 60;

  // Keep the same variant ordering but rotate the start point for variety.
  const rotated = variant.slice(seed % variant.length).concat(variant.slice(0, seed % variant.length));
  for (const id of rotated) {
    if (main.length >= maxMain) break;
    const item = buildItem(id, delta);
    if (!item) continue;
    if ((item.jumpLoad || 0) > 0 && jumpUsed + item.jumpLoad > cap) continue;
    const seconds = estimateItemSeconds(item);
    if (main.length >= 3 && usedSec + seconds > budgetSec + 60) {
      overflow.push(item);
      continue;
    }
    jumpUsed += item.jumpLoad || 0;
    main.push(item);
    usedSec += seconds;
    if (main.length >= 3 && usedSec >= budgetSec - 60) break;
  }

  // Always deliver at least four working exercises.
  for (const item of overflow) {
    if (main.length >= 4) break;
    main.push(item);
  }

  // Spread high-impact items apart so jumping is never back-to-back.
  const ordered = [];
  const heavy = main.filter((i) => (i.jumpLoad || 0) >= 2);
  const light = main.filter((i) => (i.jumpLoad || 0) < 2);
  while (heavy.length || light.length) {
    if (light.length) ordered.push(light.shift());
    if (heavy.length) ordered.push(heavy.shift());
  }

  const blocks = [
    { id: 'warmup', label: 'Warm-up', type: 'warmup', items: warmup },
    { id: 'main', label: 'Main Work', type: 'main', items: ordered },
    { id: 'cooldown', label: 'Cool-down', type: 'cooldown', items: cooldown },
  ];

  const workout = {
    id: `gen-${dateKey}-${focus}`,
    source: 'generated',
    dateKey,
    focus,
    title: plan.title,
    objective: plan.objective,
    difficulty: level,
    blocks,
    createdAt: new Date().toISOString(),
  };
  workout.minutes = workoutMinutes(workout);

  // If the session lands well short of the requested length, add working sets to
  // the lower-impact movements (never to the heavy jump work).
  let guard = 0;
  while (target >= 30 && workout.minutes < target - 6 && guard < 2) {
    guard += 1;
    for (const item of ordered) {
      if (!item.minutes && (item.jumpLoad || 0) <= 1) item.sets += 1;
    }
    workout.minutes = workoutMinutes(workout);
  }

  return workout;
}

export function customToWorkout(custom) {
  const items = (custom.items || [])
    .map((raw) => {
      const base = buildItem(raw.refId, 0);
      if (!base) return null;
      return {
        ...base,
        key: `cw-${raw.refId}-${Math.random().toString(36).slice(2, 7)}`,
        sets: raw.sets || base.sets,
        reps: raw.reps || base.reps,
        rest: raw.rest ?? base.rest,
        minutes: raw.minutes || base.minutes,
      };
    })
    .filter(Boolean);
  const workout = {
    id: custom.id,
    source: 'custom',
    focus: custom.focus || 'full_body',
    title: custom.name,
    objective: custom.objective || 'Your own custom session.',
    difficulty: custom.difficulty || 'Intermediate',
    blocks: [{ id: 'main', label: 'Session', type: 'main', items }],
    createdAt: new Date().toISOString(),
  };
  workout.minutes = workoutMinutes(workout);
  return workout;
}

export function drillsToWorkout(drills, title = 'Drill Session') {
  const items = drills.map((d) => drillItem(d.id)).filter(Boolean);
  const workout = {
    id: `drills-${Date.now()}`,
    source: 'custom',
    logType: 'drill',
    focus: 'full_body',
    title,
    objective: 'Focused skill work from your saved drills.',
    difficulty: 'Intermediate',
    blocks: [{ id: 'main', label: 'Drills', type: 'main', items }],
    createdAt: new Date().toISOString(),
  };
  workout.minutes = workoutMinutes(workout);
  return workout;
}

export function focusLabel(focus) {
  return FOCUS_LABELS[focus] || 'Training';
}

export function levelIndex(level) {
  return DIFFICULTY_INDEX[level] || 2;
}