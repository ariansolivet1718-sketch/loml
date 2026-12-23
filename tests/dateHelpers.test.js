import { describe, expect, it } from 'vitest';
import { isValidAnniversaryInput, matchesAnniversary } from '../src/utils/dateHelpers';

describe('dateHelpers', () => {
  it('returns false for an empty string', () => {
    expect(isValidAnniversaryInput('')).toBe(false);
  });

  it('returns false for unsupported lengths', () => {
    expect(isValidAnniversaryInput('12345')).toBe(false);
  });

  it('returns true for exactly 4 digits', () => {
    expect(isValidAnniversaryInput('1011')).toBe(true);
  });

  it('returns true for exactly 8 digits', () => {
    expect(isValidAnniversaryInput('12345678')).toBe(true);
  });
});

describe('matchesAnniversary', () => {
  it('returns true for the exact configured value', () => {
    expect(matchesAnniversary('1011', '1011')).toBe(true);
  });

  it('returns false for an incorrect value', () => {
    expect(matchesAnniversary('1012', '1011')).toBe(false);
  });

  it('returns false for a value that is too short', () => {
    expect(matchesAnniversary('101', '1011')).toBe(false);
  });
});
