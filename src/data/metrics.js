export const METRICS = [
  { id: 'vertical', label: 'Vertical jump', unit: 'cm', step: 0.5, better: 'up' },
  { id: 'approach_jump', label: 'Approach jump', unit: 'cm', step: 0.5, better: 'up' },
  { id: 'standing_reach', label: 'Standing reach', unit: 'cm', step: 0.5, better: 'up' },
  { id: 'serve_accuracy', label: 'Serve accuracy', unit: '%', step: 1, better: 'up' },
  { id: 'passing', label: 'Passing consistency', unit: '%', step: 1, better: 'up' },
  { id: 'setting', label: 'Setting consistency', unit: '%', step: 1, better: 'up' },
  { id: 'pushups', label: 'Push-up max', unit: 'reps', step: 1, better: 'up' },
  { id: 'plank', label: 'Plank duration', unit: 'sec', step: 1, better: 'up' },
];

export const METRIC_MAP = METRICS.reduce((acc, m) => {
  acc[m.id] = m;
  return acc;
}, {});