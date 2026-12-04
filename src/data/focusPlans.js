// Focus blueprints for the daily workout generator.
// Each focus has 3 variants so the same focus does not feel identical week to week.
export const FOCUS_LABELS = {
  vertical: 'Vertical Jump',
  hitting_power: 'Hitting Power',
  hitting_technique: 'Hitting Technique',
  stamina: 'Stamina & Conditioning',
  speed_agility: 'Speed & Agility',
  core_power: 'Core & Upper Body',
  mobility: 'Recovery & Mobility',
  injury_prevention: 'Injury Prevention',
  full_body: 'Full Body Volleyball',
  passing_serve: 'Passing & Serving',
  skills_conditioning: 'Skills & Conditioning',
};

export const FOCUS_PLANS = {
  vertical: {
    title: 'Explosive Vertical',
    objective: 'Build lower-body power and clean landing mechanics to add height on your jump.',
    warmup: ['mob-cat-cow', 'mob-leg-swing', 'bw-jumping-jacks', 'bw-high-knees'],
    cooldown: ['mob-hip-flexor', 'mob-hamstring', 'mob-9090'],
    variants: [
      ['bw-squat-jump', 'bw-split-squat', 'bw-broad-jump', 'bw-calf-raise', 'bw-sl-glute-bridge', 'bw-pogo'],
      ['bw-pogo', 'bw-squat-jump', 'bw-reverse-lunge', 'bw-skater-hop', 'bw-glute-bridge', 'app-broadjump-stick'],
      ['bw-split-jump', 'bw-squat-jump', 'bw-wall-sit', 'bw-sl-balance', 'bw-broad-jump', 'pre-knee-taps'],
    ],
  },
  hitting_power: {
    title: 'Hitting Power',
    objective: 'Develop shoulder strength, arm speed and rotational power behind your swing.',
    warmup: ['mob-arm-circles', 'mob-thoracic', 'bw-jumping-jacks', 'pre-wall-shoulder'],
    cooldown: ['pre-ytw', 'mob-thoracic', 'mob-hamstring'],
    variants: [
      ['bw-pushup', 'bw-pike-pushup', 'bw-russian-twist', 'bw-plank', 'spk-wrist-snap', 'pre-ytw'],
      ['bw-pike-pushup', 'bw-superman', 'bw-side-plank', 'bw-bear-crawl', 'spk-wall-contact', 'spk-wrist-snap'],
      ['bw-pushup', 'bw-russian-twist', 'bw-hollow-hold', 'bw-plank', 'spk-standing-swing', 'pre-wall-shoulder'],
    ],
  },
  hitting_technique: {
    title: 'Hitting Technique',
    objective: 'Sharpen arm swing mechanics, approach timing and contact point.',
    warmup: ['mob-arm-circles', 'mob-thoracic', 'bw-jumping-jacks', 'app-rhythm-clap'],
    cooldown: ['mob-hip-flexor', 'mob-9090', 'mob-hamstring'],
    variants: [
      ['spk-standing-swing', 'spk-wall-contact', 'app-three-step', 'spk-wrist-snap', 'bc-wall-alternate'],
      ['spk-arm-path', 'app-four-step', 'spk-self-toss-hit', 'bc-toss-catch', 'pre-wall-shoulder'],
      ['spk-wall-contact', 'app-swing-jump', 'spk-wrist-snap', 'app-broadjump-stick', 'bc-wall-alternate'],
    ],
  },
  stamina: {
    title: 'Volleyball Stamina',
    objective: 'Build repeat-effort endurance for long rallies and long matches.',
    warmup: ['mob-cat-cow', 'mob-leg-swing', 'bw-jumping-jacks', 'bw-high-knees'],
    cooldown: ['mob-hamstring', 'mob-hip-flexor', 'bw-plank'],
    variants: [
      ['bw-burpee', 'bw-mountain-climber', 'bw-skater-hop', 'bw-high-knees', 'def-lateral-shuffle', 'bw-jumping-jacks'],
      ['bw-mountain-climber', 'bw-bear-crawl', 'bw-burpee', 'pas-reaction-wall', 'bw-wall-sit', 'bw-jumping-jacks'],
      ['bw-high-knees', 'bw-mountain-climber', 'def-reaction-cue', 'bw-burpee', 'bw-skater-hop', 'bw-plank'],
    ],
  },
  speed_agility: {
    title: 'Speed & Agility',
    objective: 'Improve first-step quickness, lateral movement and defensive reaction.',
    warmup: ['mob-ankle-rock', 'mob-leg-swing', 'bw-jumping-jacks', 'bw-high-knees'],
    cooldown: ['mob-hip-flexor', 'bw-sl-balance', 'mob-hamstring'],
    variants: [
      ['bw-shuffle', 'def-lateral-shuffle', 'def-reaction-cue', 'bw-skater-hop', 'pre-knee-taps', 'bw-mountain-climber'],
      ['def-reaction-cue', 'bw-shuffle', 'def-low-dig-stance', 'bw-skater-hop', 'bw-sl-balance', 'bw-high-knees'],
      ['blk-lateral-footwork', 'bw-shuffle', 'def-lateral-shuffle', 'pre-knee-taps', 'bw-mountain-climber', 'app-broadjump-stick'],
    ],
  },
  core_power: {
    title: 'Core & Upper Body',
    objective: 'Build the trunk stability and upper-body strength that hold your swing together.',
    warmup: ['mob-cat-cow', 'mob-arm-circles', 'mob-thoracic', 'pre-wall-shoulder'],
    cooldown: ['pre-ytw', 'mob-thoracic', 'mob-hip-flexor'],
    variants: [
      ['bw-pushup', 'bw-plank', 'bw-dead-bug', 'bw-side-plank', 'bw-bird-dog', 'bw-superman'],
      ['bw-pike-pushup', 'bw-hollow-hold', 'bw-russian-twist', 'bw-side-plank', 'bw-bear-crawl', 'pre-ytw'],
      ['bw-pushup', 'bw-dead-bug', 'bw-plank', 'bw-russian-twist', 'bw-glute-bridge', 'bw-bird-dog'],
    ],
  },
  mobility: {
    title: 'Recovery & Mobility',
    objective: 'Restore range of motion, release tight hips and shoulders, and recover for the next session.',
    warmup: ['mob-cat-cow', 'mob-arm-circles', 'mob-leg-swing'],
    cooldown: ['mob-hamstring', 'pre-ytw', 'bw-plank'],
    variants: [
      ['mob-9090', 'mob-hip-flexor', 'mob-ankle-rock', 'mob-thoracic', 'mob-hamstring', 'bw-sl-balance'],
      ['mob-ankle-rock', 'mob-9090', 'mob-thoracic', 'mob-hamstring', 'mob-hip-flexor', 'mob-cat-cow'],
      ['mob-hip-flexor', 'mob-9090', 'mob-arm-circles', 'mob-thoracic', 'bw-sl-balance', 'mob-hamstring'],
    ],
  },
  injury_prevention: {
    title: 'Joint Armour',
    objective: 'Strengthen knees, ankles and shoulders so hard landings and long seasons stay pain-free.',
    warmup: ['mob-cat-cow', 'mob-ankle-rock', 'mob-arm-circles', 'bw-jumping-jacks'],
    cooldown: ['mob-hamstring', 'pre-ytw', 'mob-hip-flexor'],
    variants: [
      ['pre-knee-taps', 'bw-sl-balance', 'bw-sl-glute-bridge', 'pre-wall-shoulder', 'bw-glute-bridge', 'bw-calf-raise'],
      ['bw-calf-raise', 'pre-knee-taps', 'bw-bird-dog', 'bw-sl-balance', 'bw-superman', 'pre-ytw'],
      ['bw-sl-glute-bridge', 'pre-knee-taps', 'bw-calf-raise', 'bw-bird-dog', 'pre-wall-shoulder', 'bw-sl-balance'],
    ],
  },
  full_body: {
    title: 'Full Body Volleyball',
    objective: 'A balanced full-body session hitting every quality that matters on court.',
    warmup: ['mob-cat-cow', 'mob-arm-circles', 'bw-jumping-jacks', 'mob-leg-swing'],
    cooldown: ['mob-hamstring', 'mob-hip-flexor', 'pre-ytw'],
    variants: [
      ['bw-squat-jump', 'bw-pushup', 'bw-reverse-lunge', 'bw-plank', 'bw-mountain-climber', 'bw-skater-hop'],
      ['bw-split-squat', 'bw-pike-pushup', 'bw-glute-bridge', 'bw-dead-bug', 'bw-burpee', 'bw-calf-raise'],
      ['bw-squat', 'bw-pushup', 'bw-sl-glute-bridge', 'bw-side-plank', 'bw-squat-jump', 'bw-high-knees'],
    ],
  },
  passing_serve: {
    title: 'Serve & Pass Control',
    objective: 'Lock in platform control, serve accuracy and the footwork that supports both.',
    warmup: ['mob-arm-circles', 'mob-ankle-rock', 'bw-jumping-jacks', 'pas-posture-hold'],
    cooldown: ['mob-thoracic', 'mob-hamstring', 'pre-ytw'],
    variants: [
      ['pas-wall-platform', 'srv-toss-repeat', 'srv-standing-float', 'pas-self-toss-pass', 'srv-target-wall'],
      ['pas-platform-angle', 'srv-contact-height', 'pas-reaction-wall', 'srv-toss-repeat', 'set-hand-shape'],
      ['pas-wall-platform', 'srv-standing-float', 'def-reaction-cue', 'pas-platform-angle', 'srv-target-wall'],
    ],
  },
  skills_conditioning: {
    title: 'Skills & Conditioning',
    objective: 'Touch-heavy skill work finished with volleyball-specific conditioning.',
    warmup: ['mob-arm-circles', 'mob-ankle-rock', 'bw-jumping-jacks', 'app-rhythm-clap'],
    cooldown: ['mob-hamstring', 'mob-hip-flexor', 'bw-plank'],
    variants: [
      ['bc-wall-alternate', 'spk-wall-contact', 'pas-wall-platform', 'bw-mountain-climber', 'bw-burpee', 'bw-wall-sit'],
      ['bc-set-pass-combo', 'app-four-step', 'set-wall-setting', 'bw-high-knees', 'bw-skater-hop', 'bw-plank'],
      ['bc-wall-forearm', 'spk-self-toss-hit', 'pas-self-toss-pass', 'bw-mountain-climber', 'bw-jumping-jacks', 'bw-squat-jump'],
    ],
  },
};

export const FOCUS_KEYS = Object.keys(FOCUS_PLANS);