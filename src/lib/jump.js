// Jump measurements are stored in centimetres.
// Jump height = maximum touch height − standing reach.

export function summarizeTest(test) {
  const reach = Number(test.standingReach) || 0;
  const standingTouch = Number(test.standingTouch) || 0;
  const approachTouch = Number(test.approachTouch) || 0;
  return {
    standing: reach && standingTouch ? Math.round((standingTouch - reach) * 10) / 10 : null,
    approach: reach && approachTouch ? Math.round((approachTouch - reach) * 10) / 10 : null,
    touch: Math.max(standingTouch, approachTouch) || null,
  };
}

export function personalBests(tests) {
  const best = { standing: null, approach: null, touch: null, reach: null };
  (tests || []).forEach((test) => {
    const { standing, approach, touch } = summarizeTest(test);
    if (standing !== null && (best.standing === null || standing > best.standing)) best.standing = standing;
    if (approach !== null && (best.approach === null || approach > best.approach)) best.approach = approach;
    if (touch !== null && (best.touch === null || touch > best.touch)) best.touch = touch;
    if (test.standingReach && (best.reach === null || test.standingReach > best.reach)) best.reach = test.standingReach;
  });
  return best;
}

export function sortedTests(tests) {
  return [...(tests || [])].sort((a, b) => new Date(a.date) - new Date(b.date));
}

export function seriesFor(tests) {
  return sortedTests(tests).map((test) => {
    const { standing, approach } = summarizeTest(test);
    return {
      label: new Date(test.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      standing,
      approach,
    };
  });
}