import { describe, expect, it } from 'vitest';
import { isValidAnniversaryInput, matchesAnniversary } from '../src/utils/dateHelpers';

describe('isValidAnniversaryInput', () => {
  it('returns false for an empty string', () => {
    expect(isValidAnniversaryInput('')).toBe(false);
  });

  it('returns false for fewer than 8 digits', () => {
    expect(isValidAnniversaryInput('12345')).toBe(false);
  });

  it('returns true for exactly 8 digits', () => {
    expect(isValidAnniversaryInput('12345678')).toBe(true);
  });
});

describe('matchesAnniversary', () => {
  it('returns true when the value matches the expected anniversary', () => {
    expect(matchesAnniversary('12345678', '12345678')).toBe(true);
  });

  it('returns false when the value differs from the expected anniversary', () => {
    expect(matchesAnniversary('12345677', '12345678')).toBe(false);
  });

  it('returns false when the value is shorter than the expected anniversary', () => {
    expect(matchesAnniversary('123456', '12345678')).toBe(false);
  });
});
