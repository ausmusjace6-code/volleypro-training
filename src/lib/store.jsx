import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_STATE, clearState, loadState, saveState } from './storage';
import { statsFor, XP_VALUES } from './stats';
import { todayKey } from './date';

const StoreContext = createContext(null);

const uid = (prefix = 'id') => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export function StoreProvider({ children }) {
  const [state, setState] = useState(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const patch = useCallback((updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      return next;
    });
  }, []);

  const updateProfile = useCallback((fields) => {
    patch((prev) => ({
      ...prev,
      onboarded: true,
      profile: { ...prev.profile, ...fields },
    }));
  }, [patch]);

  const logCompletion = useCallback((entry) => {
    patch((prev) => {
      const completion = {
        id: uid('log'),
        date: new Date().toISOString(),
        type: entry.type,
        refId: entry.refId || null,
        title: entry.title || 'Session',
        focus: entry.focus || null,
        minutes: Math.round(entry.minutes || 0),
        rating: entry.rating || null,
        exercisesDone: entry.exercisesDone || 0,
        exercisesSkipped: entry.exercisesSkipped || 0,
      };
      const gained = entry.xp ?? (XP_VALUES[entry.type] || 20) + Math.round(completion.minutes / 2);
      return {
        ...prev,
        xp: (prev.xp || 0) + gained,
        completions: [...prev.completions, completion],
      };
    });
  }, [patch]);

  const addRecord = useCallback((metric, value, unit) => {
    patch((prev) => {
      const previous = [...prev.records]
        .filter((r) => r.metric === metric)
        .sort((a, b) => new Date(b.date) - new Date(a.date))[0];
      const delta = previous ? Number((value - previous.value).toFixed(2)) : null;
      return {
        ...prev,
        xp: (prev.xp || 0) + XP_VALUES.record,
        records: [
          ...prev.records,
          { id: uid('rec'), metric, value, unit, delta, date: new Date().toISOString() },
        ],
      };
    });
  }, [patch]);

  const deleteRecord = useCallback((id) => {
    patch((prev) => ({ ...prev, records: prev.records.filter((r) => r.id !== id) }));
  }, [patch]);

  const addJumpTest = useCallback((test) => {
    patch((prev) => ({
      ...prev,
      xp: (prev.xp || 0) + XP_VALUES.record,
      jumpTests: [
        ...(prev.jumpTests || []),
        { ...test, id: uid('jump'), date: new Date().toISOString() },
      ],
    }));
  }, [patch]);

  const deleteJumpTest = useCallback((id) => {
    patch((prev) => ({ ...prev, jumpTests: (prev.jumpTests || []).filter((t) => t.id !== id) }));
  }, [patch]);

  const toggleFavourite = useCallback((drillId) => {
    patch((prev) => ({
      ...prev,
      favourites: prev.favourites.includes(drillId)
        ? prev.favourites.filter((id) => id !== drillId)
        : [...prev.favourites, drillId],
    }));
  }, [patch]);

  const saveCustomWorkout = useCallback((workout) => {
    patch((prev) => {
      const exists = prev.customWorkouts.some((w) => w.id === workout.id);
      return {
        ...prev,
        customWorkouts: exists
          ? prev.customWorkouts.map((w) => (w.id === workout.id ? workout : w))
          : [...prev.customWorkouts, { ...workout, id: workout.id || uid('cw') }],
      };
    });
  }, [patch]);

  const deleteCustomWorkout = useCallback((id) => {
    patch((prev) => ({
      ...prev,
      customWorkouts: prev.customWorkouts.filter((w) => w.id !== id),
      schedule: Object.fromEntries(
        Object.entries(prev.schedule).map(([day, v]) => [
          day,
          v.customWorkoutId === id ? { type: 'training', focus: v.focus || 'full_body' } : v,
        ]),
      ),
    }));
  }, [patch]);

  const savePractice = useCallback((practice) => {
    patch((prev) => {
      const exists = prev.practices.some((p) => p.id === practice.id);
      return {
        ...prev,
        practices: exists
          ? prev.practices.map((p) => (p.id === practice.id ? practice : p))
          : [...prev.practices, { ...practice, id: practice.id || uid('pr') }],
      };
    });
    return practice.id;
  }, [patch]);

  const deletePractice = useCallback((id) => {
    patch((prev) => ({ ...prev, practices: prev.practices.filter((p) => p.id !== id) }));
  }, [patch]);

  const completePractice = useCallback((practice) => {
    patch((prev) => ({
      ...prev,
      practices: prev.practices.map((p) =>
        p.id === practice.id
          ? { ...p, completedDates: [...(p.completedDates || []), todayKey()] }
          : p,
      ),
    }));
    logCompletion({
      type: 'practice',
      refId: practice.id,
      title: practice.name,
      focus: 'practice',
      minutes: practice.duration,
    });
  }, [patch, logCompletion]);

  const updateSchedule = useCallback((day, fields) => {
    patch((prev) => {
      const schedule = { ...prev.schedule, [day]: { ...prev.schedule[day], ...fields } };
      const trainingDays = Object.keys(schedule).filter((d) => schedule[d]?.type === 'training');
      return {
        ...prev,
        schedule,
        profile: { ...prev.profile, trainingDays },
      };
    });
  }, [patch]);

  const setWorkoutCache = useCallback((workout) => {
    patch((prev) => ({ ...prev, workoutCache: workout }));
  }, [patch]);

  const addCustomDrill = useCallback((drill) => {
    patch((prev) => ({ ...prev, customDrills: [...prev.customDrills, { ...drill, id: uid('cd') }] }));
  }, [patch]);

  const resetProgress = useCallback(() => {
    clearState();
    setState({ ...DEFAULT_STATE });
  }, []);

  const exportData = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importData = useCallback((json) => {
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object') throw new Error('Invalid backup file');
    setState({
      ...DEFAULT_STATE,
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      schedule: { ...DEFAULT_STATE.schedule, ...(parsed.schedule || {}) },
    });
  }, []);

  const stats = useMemo(() => statsFor(state), [state]);

  const value = useMemo(() => ({
    state,
    stats,
    patch,
    updateProfile,
    logCompletion,
    addRecord,
    deleteRecord,
    addJumpTest,
    deleteJumpTest,
    toggleFavourite,
    saveCustomWorkout,
    deleteCustomWorkout,
    savePractice,
    deletePractice,
    completePractice,
    updateSchedule,
    setWorkoutCache,
    addCustomDrill,
    resetProgress,
    exportData,
    importData,
  }), [
    state, stats, patch, updateProfile, logCompletion, addRecord, deleteRecord, addJumpTest,
    deleteJumpTest, toggleFavourite,
    saveCustomWorkout, deleteCustomWorkout, savePractice, deletePractice, completePractice,
    updateSchedule, setWorkoutCache, addCustomDrill, resetProgress, exportData, importData,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}