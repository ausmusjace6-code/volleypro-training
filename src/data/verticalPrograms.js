// Structured vertical jump blocks. Each week starts a real generated session
// (focus keys below exist in the training generator) and lists the qualities
// the week is built around. No program promises a specific jump gain.

export const JUMP_PROGRAMS = [
  {
    id: 'v4',
    name: '4-Week Jump Primer',
    weeks: 4,
    level: 'Beginner – intermediate',
    summary: 'Landing control, ankle stiffness and a cleaner arm swing before you add volume.',
    structure: [
      {
        n: 1,
        title: 'Landing & posture',
        focus: 'vertical',
        points: ['Land softly — hips back, knees tracking over toes.', 'Jump and stick: 3 sets of 5 with a full pause on landing.'],
        checkpoint: 'Baseline test: record standing reach, standing jump and approach jump.',
      },
      {
        n: 2,
        title: 'Ankle stiffness & arm swing',
        focus: 'vertical',
        points: ['Pogo hops for stiff, springy ankles — quiet ground contact.', 'Full arm swing every rep: back, up, finish high.'],
      },
      {
        n: 3,
        title: 'Hip strength & single-leg control',
        focus: 'core_power',
        points: ['Split squats and single-leg bridges build the push-off.', 'Single-leg landings: quiet, balanced, three seconds of control.'],
      },
      {
        n: 4,
        title: 'Power & retest',
        focus: 'vertical',
        points: ['Short, sharp jump sets with full rest between.', 'Retest with the same setup and the same measurement.'],
        checkpoint: 'Retest standing and approach jump.',
      },
    ],
  },
  {
    id: 'v8',
    name: '8-Week Jump Builder',
    weeks: 8,
    level: 'Intermediate',
    summary: 'Two blocks: four weeks of foundation and strength, then four weeks of power and peaking.',
    structure: [
      { n: 1, title: 'Foundation: landing & posture', focus: 'vertical', points: ['Soft landings, tall posture, full control.'] },
      { n: 2, title: 'Foundation: ankle stiffness', focus: 'vertical', points: ['Low-amplitude hops with minimal knee bend.', 'Keep every set crisp — quality over volume.'] },
      { n: 3, title: 'Strength: hips & calves', focus: 'core_power', points: ['Slow, controlled single-leg strength work.', 'Finish each set with two clean jumps.'] },
      { n: 4, title: 'Strength checkpoint', focus: 'core_power', points: ['Same exercises, one more quality set.', 'Keep the jumps fresh for testing.'], checkpoint: 'Mid-block test: standing and approach jump.' },
      { n: 5, title: 'Power: approach & arm swing', focus: 'vertical', points: ['Full approach jumps with a three-step rhythm.', 'Arm swing fast through the full range.'] },
      { n: 6, title: 'Power: single-leg & horizontal', focus: 'vertical', points: ['Skater hops and broad jumps for horizontal drive.', 'Land balanced on every rep, reset before the next.'] },
      { n: 7, title: 'Peak: sharp, low volume', focus: 'vertical', points: ['Half the volume, all the intent.', 'Stop a set the moment jump height drops.'] },
      { n: 8, title: 'Retest & consolidate', focus: 'vertical', points: ['Warm up fully, then test.', 'Write down what changed in your notes.'], checkpoint: 'Final test: standing and approach jump.' },
    ],
  },
  {
    id: 'v12',
    name: '12-Week Jump Development',
    weeks: 12,
    level: 'Intermediate – advanced',
    summary: 'Foundation, strength, power and a peak across twelve weeks with three testing checkpoints.',
    structure: [
      { n: 1, title: 'Foundation: landing mechanics', focus: 'vertical', points: ['Nail the landing before you chase height.'] },
      { n: 2, title: 'Foundation: ankle & foot control', focus: 'vertical', points: ['Stiff ankles, quiet contacts, tall chest.'] },
      { n: 3, title: 'Foundation: hip mobility', focus: 'mobility', points: ['Open the hips so you can reach a full jump position.', 'Mobility session — no jumping today.'] },
      { n: 4, title: 'Strength: single-leg capacity', focus: 'core_power', points: ['Single-leg strength with slow, controlled reps.'], checkpoint: 'Checkpoint 1: standing and approach jump.' },
      { n: 5, title: 'Strength: calves & hips', focus: 'core_power', points: ['Calf raises and hip bridges, full range of motion.'] },
      { n: 6, title: 'Strength: core transfer', focus: 'core_power', points: ['Core work that resists rotation, not just crunches.'] },
      { n: 7, title: 'Power: approach jump', focus: 'vertical', points: ['Approach rhythm, penultimate step, full extension.'], checkpoint: 'Checkpoint 2: approach jump.' },
      { n: 8, title: 'Power: arm swing timing', focus: 'vertical', points: ['Arm swing timed to the last two steps.'] },
      { n: 9, title: 'Power: horizontal to vertical', focus: 'vertical', points: ['Broad jumps and skater hops, then convert to vertical.'] },
      { n: 10, title: 'Peak: quality jumps only', focus: 'vertical', points: ['Fewer reps, maximum intent, full rest.'] },
      { n: 11, title: 'Peak: sharpen, stay fresh', focus: 'vertical', points: ['Short session, nothing to failure.', 'Sleep and food matter more than extra reps this week.'] },
      { n: 12, title: 'Retest & next block', focus: 'vertical', points: ['Retest, then plan the next twelve weeks around what you learned.'], checkpoint: 'Final test: standing, approach jump and max touch.' },
    ],
  },
];

export const JUMP_PROGRAM_MAP = JUMP_PROGRAMS.reduce((acc, program) => {
  acc[program.id] = program;
  return acc;
}, {});