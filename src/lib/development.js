import { DEV_AREAS, POSITION_MAP, ALL_POSITION_IDS } from '@/data/positions';
import { addDays, toKey } from './date';

// Which development areas a completed session feeds.
const FOCUS_TO_AREAS = {
  vertical: ['jump', 'approach', 'power'],
  hitting_technique: ['hitting', 'approach', 'jump'],
  core_power: ['strength', 'power', 'conditioning'],
  stamina: ['conditioning', 'defense'],
  passing_serve: ['passing', 'serving'],
  skills_conditioning: ['ball', 'defense', 'conditioning'],
  mobility: ['mobility'],
  full_body: ['strength', 'conditioning'],
  practice: ['ball', 'hitting', 'defense'],
};

const LEGACY_POSITION_MAP = {
  'Outside Hitter': 'outside',
  Opposite: 'opposite',
  'Middle Blocker': 'middle',
  Setter: 'setter',
  Libero: 'libero',
  'Defensive Specialist': 'libero',
};

export function selectedPositionIds(profile) {
  const saved = Array.isArray(profile?.positions) ? profile.positions.filter((id) => POSITION_MAP[id]) : [];
  if (saved.length) return saved;
  const legacy = LEGACY_POSITION_MAP[profile?.position];
  if (legacy) return [legacy];
  return ALL_POSITION_IDS;
}

export function selectedPositions(profile) {
  return selectedPositionIds(profile).map((id) => POSITION_MAP[id]).filter(Boolean);
}

export function areaCounts(completions, days = null) {
  const cutoff = days ? toKey(addDays(new Date(), -days)) : null;
  const counts = {};
  (completions || []).forEach((entry) => {
    if (cutoff && toKey(entry.date) < cutoff) return;
    const areas = FOCUS_TO_AREAS[entry.focus] || FOCUS_TO_AREAS.full_body;
    areas.forEach((area) => {
      counts[area] = (counts[area] || 0) + 1;
    });
  });
  return counts;
}

export function areaBalance(completions, days = 30) {
  const counts = areaCounts(completions, days);
  const max = Math.max(1, ...Object.values(counts));
  return DEV_AREAS.map((area) => ({
    ...area,
    count: counts[area.id] || 0,
    pct: Math.round(((counts[area.id] || 0) / max) * 100),
  })).sort((a, b) => b.count - a.count);
}