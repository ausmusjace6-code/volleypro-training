export const ROUTINE_TITLE = 'Volleyball Flexibility Routine';
export const ROUTINE_SUBTITLE = '15U–18U · Move better · Jump better · Stay healthy';
export const ROUTINE_HOW_TO = [
  'Hold 20–30 sec',
  '1–2 rounds/side',
  'No bouncing',
  'Tension is OK, sharp pain is not',
];
export const ROUTINE_SAFETY = 'STOP if you feel sharp pain, pinching, numbness or joint pain. Tell a coach.';

export const ROUTINE = [
  {
    id: 'hip-flexors',
    name: 'Hip Flexors',
    subtitle: 'Lunge + Reach',
    seconds: 30,
    sides: 2,
    duration: '20–30 sec/side',
    steps: [
      'Step into a long lunge and drop the back knee.',
      'Keep your chest tall and gently push your hips forward.',
      'Reach the arm on the back-leg side overhead.',
    ],
  },
  {
    id: 'quads',
    name: 'Quads',
    subtitle: 'Heel to Butt',
    seconds: 30,
    sides: 2,
    duration: '20–30 sec/side',
    steps: [
      'Lie on your side or stomach.',
      'Grab your ankle and gently pull your heel toward your butt.',
      'Keep your knees close together.',
    ],
  },
  {
    id: 'hamstrings',
    name: 'Hamstrings',
    subtitle: 'Straight-Leg Hinge',
    seconds: 30,
    sides: 2,
    duration: '20–30 sec/side',
    steps: [
      'Put one foot forward with the knee almost straight, toes up.',
      'Push your hips back.',
      'Bring your chest toward your thigh.',
    ],
  },
  {
    id: 'calves',
    name: 'Calves',
    subtitle: 'Wall Calf Stretch',
    seconds: 30,
    sides: 2,
    duration: '20–30 sec/side',
    steps: [
      'Hands on a wall, step one foot back.',
      'Keep that heel down and the knee straight.',
      'Lean forward until you feel the calf stretch.',
    ],
  },
  {
    id: 'glutes',
    name: 'Glutes',
    subtitle: 'Seated Glute Stretch',
    seconds: 30,
    sides: 2,
    duration: '20–30 sec/side',
    steps: [
      'Sit down and cross one leg over the other.',
      'Pull the bent knee toward your chest.',
      'Stay tall through your back.',
    ],
  },
  {
    id: 'groin',
    name: 'Groin / Adductors',
    subtitle: 'Side-Lunge Stretch',
    seconds: 30,
    sides: 2,
    duration: '20–30 sec/side',
    steps: [
      'Take a wide stance.',
      'Bend one knee and shift your hips toward that side.',
      'Keep the other leg straight.',
    ],
  },
  {
    id: 'abs',
    name: 'Abs / Front of Core',
    subtitle: 'Press-Up Stretch',
    seconds: 30,
    sides: 1,
    duration: '20–30 sec',
    steps: [
      'Lie on your stomach with hands under your shoulders.',
      'Slowly lift your chest while keeping your hips down.',
      "Don't force your low back.",
    ],
  },
  {
    id: 'low-back',
    name: 'Low Back',
    subtitle: 'Mobility Trio',
    seconds: 30,
    sides: 1,
    duration: '20–30 sec each',
    steps: [
      'Lying rotation: let the knees fall side to side, slow and easy.',
      'Cat-Cow: arch and round the spine with your breath.',
      "Child's Pose: sit back to your heels and reach long.",
    ],
  },
  {
    id: 'rear-shoulder',
    name: 'Back of Shoulder',
    subtitle: 'Sleeper Stretch',
    seconds: 30,
    sides: 2,
    duration: '20–30 sec/side',
    steps: [
      'Lie on your side with the bottom elbow bent 90°.',
      'Gently guide the forearm toward the floor.',
      'Stop as soon as you feel the back of the shoulder stretch.',
    ],
  },
  {
    id: 'chest',
    name: 'Chest / Front Shoulder',
    subtitle: 'Post Stretch',
    seconds: 30,
    sides: 2,
    duration: '20–30 sec/side',
    steps: [
      'Put your forearm against a wall or post around shoulder height.',
      'Slowly turn your body away.',
      'Stop when you feel the chest and front shoulder stretch.',
    ],
  },
];

export const ROUTINE_SECONDS = ROUTINE.reduce((sum, s) => sum + s.seconds * s.sides, 0);
export const ROUTINE_MINUTES = Math.round(ROUTINE_SECONDS / 60);