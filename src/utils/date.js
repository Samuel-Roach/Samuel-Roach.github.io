export function formatRange(start, end) {
  const startLabel = formatMonth(start);
  const endLabel = end === 'present' ? 'Present' : formatMonth(end);
  return `${startLabel} — ${endLabel}`;
}

export function formatMonth(value) {
  if (!value) return '';
  const [year, month] = value.split('-');
  if (!month) return year;
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
}
