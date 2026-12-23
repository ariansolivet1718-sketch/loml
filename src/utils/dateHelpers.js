const ANNIVERSARY_PATTERN = /^\d{4}(\d{4})?$/;

export function isValidAnniversaryInput(value) {
  return typeof value === 'string' && ANNIVERSARY_PATTERN.test(value);
}

export function matchesAnniversary(value, expected) {
  if (!isValidAnniversaryInput(value) || !isValidAnniversaryInput(expected)) {
    return false;
  }

  return value === expected;
}

export function formatDisplayDate(date) {
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())),
  );
}

export function isPastDate(date, today = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return d < t;
}

export function addDays(date, days) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);
  return next;
}

export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function fromISODate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}
