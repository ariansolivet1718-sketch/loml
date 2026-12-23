import { describe, expect, it } from 'vitest';
import { WELCOME_INSTRUCTION, WELCOME_MESSAGES } from '../src/data/welcomeMessages';

describe('welcomeMessages', () => {
  it('contains exactly 7 messages', () => {
    expect(WELCOME_MESSAGES).toHaveLength(7);
  });

  it('has the exact first message', () => {
    expect(WELCOME_MESSAGES[0].text).toBe('Hi, you. ♡');
  });

  it('has the exact second message', () => {
    expect(WELCOME_MESSAGES[1].text).toBe("I know things haven't been easy between us lately.");
  });

  it('has all seven exact messages in order', () => {
    expect(WELCOME_MESSAGES.map((message) => message.text)).toEqual([
      'Hi, you. ♡',
      "I know things haven't been easy between us lately.",
      "But there's something I've been wanting to tell you.",
      'I made something special, just for you.',
      "It's a little collection of my thoughts and memories.",
      "I hope you'll take a moment to go through it.",
      'Ready?',
    ]);
  });

  it('has the exact last message', () => {
    expect(WELCOME_MESSAGES[WELCOME_MESSAGES.length - 1].text).toBe('Ready?');
  });

  it('has the exact welcome instruction', () => {
    expect(WELCOME_INSTRUCTION).toBe('Tap anywhere to continue.');
  });

  it('gives every message a numeric id', () => {
    WELCOME_MESSAGES.forEach((message, index) => {
      expect(message.id).toBe(index + 1);
    });
  });
});
