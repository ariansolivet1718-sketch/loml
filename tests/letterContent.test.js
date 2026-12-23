import { describe, expect, it } from 'vitest';
import { LETTER_CTA, LETTER_PARAGRAPHS, LETTER_SIGNATURE_LINES, LETTER_TITLE } from '../src/data/letterContent';

describe('letterContent', () => {
  it('has the exact title', () => {
    expect(LETTER_TITLE).toBe('A Short Letter From My Heart');
  });

  it('contains all five specification paragraphs in order', () => {
    expect(LETTER_PARAGRAPHS).toEqual([
      "I don't know if this letter will change anything, but there's something I've been wanting to tell you.",
      "I know things didn't turn out the way we hoped, and I know we both have things we could have done differently. But despite everything, what we shared still means so much to me.",
      'I miss you, I miss us, and I miss the little things that once made me happy. I\'m not asking us to forget what happened or pretend that everything was perfect.',
      "I just want to ask if there's still a chance for us to try again. Not to go back to how things were, but to build something better, with more understanding, patience, and love.",
      'I still choose you, but I also respect whatever your heart decides.',
    ]);
  });

  it('has the exact signature lines', () => {
    expect(LETTER_SIGNATURE_LINES).toEqual([
      'With all my heart,',
      'Someone who still cares about you. ♡',
    ]);
  });

  it('has the exact CTA', () => {
    expect(LETTER_CTA).toBe("There's one more thing... ♡");
  });
});
