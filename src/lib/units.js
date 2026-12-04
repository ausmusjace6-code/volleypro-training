export const CM_PER_IN = 2.54;

export const unitLabel = (units) => (units === 'imperial' ? 'in' : 'cm');

// Measurements are stored in centimetres; the UI converts on the way in and out.
export function cmToDisplay(cm, units) {
  if (cm === null || cm === undefined || cm === '') return '';
  const value = units === 'imperial' ? cm / CM_PER_IN : cm;
  return Math.round(value * 10) / 10;
}

export function displayToCm(value, units) {
  const number = Number(value);
  if (!number && number !== 0) return null;
  return units === 'imperial' ? Number((number * CM_PER_IN).toFixed(2)) : number;
}

export function formatLength(cm, units, withUnit = true) {
  if (cm === null || cm === undefined || Number.isNaN(cm)) return '—';
  const shown = cmToDisplay(cm, units);
  return withUnit ? `${shown} ${unitLabel(units)}` : `${shown}`;
}