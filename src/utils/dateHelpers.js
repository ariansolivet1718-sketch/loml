const ANNIVERSARY_PATTERN = /^\d{8}$/;

export function isValidAnniversaryInput(value) {
  return typeof value === 'string' && ANNIVERSARY_PATTERN.test(value);
}

export function matchesAnniversary(value, expected) {
  if (!isValidAnniversaryInput(value) || !isValidAnniversaryInput(expected)) {
    return false;
  }

  return value === expected;
}
