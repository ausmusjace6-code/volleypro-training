export const STORAGE_KEY = 'spike-training-v1';

export const DEFAULT_STATE = {
  version: 1,
  onboarded: false,
  profile: {
    name: '',
    avatar: null,
    age: '',
    heightCm: '',
    weightKg: '',
    position: 'All-Around',
    dominantHand: 'Right',
    skillLevel: 'Intermediate',
    experience: '1-3 years',
    goals: ['Vertical jump', 'Ball control'],
    trainingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    preferredDuration: 30,
    reminders: { daily: false, weekly: false, time: '18:00' },
    positions: ['outside'],
    secondaryPosition: '',
    competitiveLevel: 'Club',
    seasonGoals: '',
    longTermGoals: '',
    intensity: 'Moderate',
    strongestSkills: [],
    weakestSkills: [],
    improveSkills: [],
    units: 'metric',
    jumpProgram: null,
    jumpProgramStart: null,
  },
  xp: 0,
  completions: [],
  favourites: [],
  customWorkouts: [],
  customDrills: [],
  practices: [],
  records: [],
  jumpTests: [],
  schedule: {
    Mon: { type: 'training', focus: 'vertical' },
    Tue: { type: 'training', focus: 'hitting_technique' },
    Wed: { type: 'training', focus: 'stamina' },
    Thu: { type: 'training', focus: 'passing_serve' },
    Fri: { type: 'training', focus: 'core_power' },
    Sat: { type: 'training', focus: 'skills_conditioning' },
    Sun: { type: 'recovery', focus: 'mobility' },
  },
  workoutCache: null,
};

export function loadState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      schedule: { ...DEFAULT_STATE.schedule, ...(parsed.schedule || {}) },
    };
  } catch (e) {
    return DEFAULT_STATE;
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // storage full or unavailable — app stays usable for the session
  }
}

export function clearState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // ignore
  }
}