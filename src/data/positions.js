// Development areas and position-specific training programs.
// Every area maps to a real generated session focus so "train this" always works.

export const DEV_AREAS = [
  { id: 'approach', label: 'Approach footwork' },
  { id: 'hitting', label: 'Hitting technique' },
  { id: 'power', label: 'Hitting power' },
  { id: 'serving', label: 'Serving' },
  { id: 'passing', label: 'Passing & serve receive' },
  { id: 'setting', label: 'Setting' },
  { id: 'blocking', label: 'Blocking' },
  { id: 'defense', label: 'Defense & movement' },
  { id: 'ball', label: 'Ball control' },
  { id: 'jump', label: 'Vertical jump' },
  { id: 'strength', label: 'Strength & core' },
  { id: 'conditioning', label: 'Conditioning & stamina' },
  { id: 'mobility', label: 'Mobility & recovery' },
];

export const AREA_LABELS = DEV_AREAS.reduce((acc, area) => {
  acc[area.id] = area.label;
  return acc;
}, {});

export const POSITIONS = [
  {
    id: 'outside',
    name: 'Outside Hitter',
    short: 'OH',
    blurb: 'Left-pin attacker with a six-rotation passing load.',
    keyFocus: 'hitting_technique',
    areas: [
      { label: 'Approach mechanics', area: 'approach', focus: 'vertical', note: 'Three- and four-step rhythms with a consistent penultimate step.' },
      { label: 'Hitting power', area: 'power', focus: 'core_power', note: 'Hip and core rotation feeding a full-speed arm swing.' },
      { label: 'Cross-court hitting technique', area: 'hitting', focus: 'hitting_technique', note: 'Attacking the deep cross corner around a cross block.' },
      { label: 'Line hitting technique', area: 'hitting', focus: 'hitting_technique', note: 'Wrist and shoulder control to hit the line on demand.' },
      { label: 'High-ball attacking', area: 'hitting', focus: 'hitting_technique', note: 'Balanced, repeatable swings on out-of-system high balls.' },
      { label: 'Passing consistency', area: 'passing', focus: 'passing_serve', note: 'Platform angle and posture against hard-driven serves.' },
      { label: 'Serve receive', area: 'passing', focus: 'passing_serve', note: 'Reading the server early and holding your lane.' },
      { label: 'Defensive movement', area: 'defense', focus: 'stamina', note: 'Short reaction steps and coverage behind the block.' },
      { label: 'Transition footwork', area: 'defense', focus: 'skills_conditioning', note: 'Block-to-attack and dig-to-approach transitions.' },
      { label: 'Jump endurance', area: 'jump', focus: 'vertical', note: 'Repeating quality jumps deep into a long match.' },
    ],
  },
  {
    id: 'opposite',
    name: 'Opposite',
    short: 'OPP',
    blurb: 'Right-pin attacker and block anchor on the right side.',
    keyFocus: 'core_power',
    areas: [
      { label: 'Right-side attacking', area: 'hitting', focus: 'hitting_technique', note: 'Attacking from the right pin with the block reading cross.' },
      { label: 'Blocking footwork', area: 'blocking', focus: 'vertical', note: 'Closing the block on the right pin without drifting late.' },
      { label: 'Hitting power', area: 'power', focus: 'core_power', note: 'Explosive swings from a deep, balanced gather.' },
      { label: 'Defensive positioning', area: 'defense', focus: 'stamina', note: 'Court position after a serve and behind the block.' },
      { label: 'Back-row attacking', area: 'hitting', focus: 'hitting_technique', note: 'Attacking from behind the ten-foot line without a net touch.' },
      { label: 'Serving', area: 'serving', focus: 'passing_serve', note: 'Aggressive serving that pressures the opposing left pin.' },
      { label: 'Transition movement', area: 'defense', focus: 'skills_conditioning', note: 'Turning a block or dig into a second-tempo swing.' },
    ],
  },
  {
    id: 'middle',
    name: 'Middle Blocker',
    short: 'MB',
    blurb: 'Net defence and first-tempo attack in the centre of the court.',
    keyFocus: 'vertical',
    areas: [
      { label: 'Blocking footwork', area: 'blocking', focus: 'vertical', note: 'Lateral shuffle and cross-step to close the block.' },
      { label: 'Lateral movement', area: 'blocking', focus: 'vertical', note: 'Staying square and balanced while moving along the net.' },
      { label: 'Blocking timing', area: 'blocking', focus: 'vertical', note: 'Reading the set and jumping with the hitter, not before.' },
      { label: 'Quick attacking', area: 'hitting', focus: 'hitting_technique', note: 'One- and two-foot quick tempo swings in front of the setter.' },
      { label: 'First-tempo attacking', area: 'hitting', focus: 'hitting_technique', note: 'Hitting on the setter’s hands with a fast arm.' },
      { label: 'Explosive jumping', area: 'jump', focus: 'vertical', note: 'Short ground contact and a full second jump.' },
      { label: 'Reading the setter', area: 'blocking', focus: 'vertical', note: 'Watching the setter’s hands and the pass to pick your jump.' },
      { label: 'Transition movement', area: 'defense', focus: 'skills_conditioning', note: 'Block, land, and transition to attack without wasted steps.' },
    ],
  },
  {
    id: 'setter',
    name: 'Setter',
    short: 'S',
    blurb: 'Runs the offence and controls the tempo of every rally.',
    keyFocus: 'skills_conditioning',
    areas: [
      { label: 'Hand positioning', area: 'setting', focus: 'skills_conditioning', note: 'Fingers spread, thumbs up, ball shaped before it arrives.' },
      { label: 'Setting consistency', area: 'setting', focus: 'skills_conditioning', note: 'The same clean contact on every set, in every rally.' },
      { label: 'Footwork', area: 'setting', focus: 'skills_conditioning', note: 'Getting your feet to the ball before your hands.' },
      { label: 'Ball location accuracy', area: 'setting', focus: 'skills_conditioning', note: 'Hitting the antenna line and the pin every time.' },
      { label: 'Jump setting', area: 'setting', focus: 'vertical', note: 'Jump setting to speed up the attack without losing control.' },
      { label: 'Decision-making', area: 'setting', focus: 'skills_conditioning', note: 'Reading the block and choosing the best available hitter.' },
      { label: 'Setting from imperfect passes', area: 'setting', focus: 'skills_conditioning', note: 'Delivering a hittable ball from a bad pass.' },
      { label: 'Defensive positioning', area: 'defense', focus: 'stamina', note: 'Defence at the net and dropping into your defensive spot.' },
      { label: 'Communication', area: 'setting', focus: 'skills_conditioning', note: 'Calling the play early and loud enough for the whole team.' },
    ],
  },
  {
    id: 'libero',
    name: 'Libero',
    short: 'L',
    blurb: 'Serve receive and floor defence specialist.',
    keyFocus: 'passing_serve',
    areas: [
      { label: 'Passing consistency', area: 'passing', focus: 'passing_serve', note: 'Repeatable platform and quiet upper body on every contact.' },
      { label: 'Serve receive', area: 'passing', focus: 'passing_serve', note: 'Reading the toss and getting stopped before the serve arrives.' },
      { label: 'Defensive reactions', area: 'defense', focus: 'stamina', note: 'Reacting to the attack instead of guessing early.' },
      { label: 'Reading attackers', area: 'defense', focus: 'stamina', note: 'Reading the arm and shoulders to get an early step.' },
      { label: 'Lateral movement', area: 'defense', focus: 'stamina', note: 'Low, balanced movement in both directions.' },
      { label: 'Ball control', area: 'ball', focus: 'skills_conditioning', note: 'Keeping every second contact playable.' },
      { label: 'Emergency setting', area: 'setting', focus: 'skills_conditioning', note: 'Giving your team a third contact when the setter takes the first ball.' },
      { label: 'Defensive positioning', area: 'defense', focus: 'stamina', note: 'Aligning with the block and adjusting to the hitter’s angle.' },
      { label: 'Court awareness', area: 'ball', focus: 'skills_conditioning', note: 'Knowing where the open space is before the ball comes.' },
    ],
  },
];

export const POSITION_MAP = POSITIONS.reduce((acc, position) => {
  acc[position.id] = position;
  return acc;
}, {});

export const ALL_POSITION_IDS = POSITIONS.map((p) => p.id);