import { useEffect, useRef, useState } from 'react';
import { ANNIVERSARY_DISPLAY, ANNIVERSARY_INPUT, ANNIVERSARY_MESSAGE } from '../../data/config';
import { matchesAnniversary } from '../../utils/dateHelpers';
import IPhoneKeypad from './IPhoneKeypad';
import UnlockAnimation from './UnlockAnimation';

const ERROR_MESSAGE = 'That date doesn’t look familiar. Try again. ♡';
const EXPECTED_LENGTH = ANNIVERSARY_INPUT.length;
const DISPLAY_DIGITS = ANNIVERSARY_DISPLAY.replace(/\D/g, '');
const SLOT_COUNT = DISPLAY_DIGITS.length || EXPECTED_LENGTH;
const SUCCESS_DELAY_MS = 800;
const ERROR_CLEAR_DELAY_MS = 600;

function formatDisplay(enteredDigits) {
  const digits = Array.from({ length: SLOT_COUNT }, (_, index) => (enteredDigits[index] ? '●' : '○'));

  if (SLOT_COUNT === 4) {
    return `${digits.slice(0, 2).join(' ')}   ${digits.slice(2, 4).join(' ')}`;
  }

  return `${digits.slice(0, 2).join(' ')}   ${digits.slice(2, 4).join(' ')}   ${digits.slice(4, 8).join(' ')}`;
}

export default function AnniversaryGate({ onSuccess }) {
  const [enteredDigits, setEnteredDigits] = useState('');
  const [error, setError] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const timersRef = useRef([]);
  const errorTimerRef = useRef(null);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const schedule = (callback, delayMs) => {
    const timer = window.setTimeout(callback, delayMs);
    timersRef.current.push(timer);
    return timer;
  };

  const cancelErrorClear = () => {
    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
  };

  const handleDigit = (digit) => {
    if (unlocked || enteredDigits.length >= EXPECTED_LENGTH) {
      return;
    }

    if (error) {
      setError('');
      cancelErrorClear();
    }

    const nextDigits = enteredDigits + digit;
    setEnteredDigits(nextDigits);

    if (nextDigits.length !== EXPECTED_LENGTH) {
      return;
    }

    if (matchesAnniversary(nextDigits, ANNIVERSARY_INPUT)) {
      setUnlocked(true);
      schedule(() => onSuccess(), SUCCESS_DELAY_MS);
    } else {
      setError(ERROR_MESSAGE);
      errorTimerRef.current = schedule(() => setEnteredDigits(''), ERROR_CLEAR_DELAY_MS);
    }
  };

  const handleBackspace = () => {
    if (unlocked) {
      return;
    }

    if (error) {
      setError('');
      cancelErrorClear();
    }

    setEnteredDigits((current) => current.slice(0, -1));
  };

  return (
    <section className="flex w-full max-w-md flex-col items-center px-6 py-10 text-center">
      <UnlockAnimation visible={unlocked} />

      <h1 className="mt-4 font-heading text-3xl leading-tight text-warm sm:text-4xl">
        What is our anniversary?
      </h1>
      <p className="mt-3 font-body text-base text-warm/70">A little memory only we know...</p>

      <div
        aria-label={`Anniversary date entry, ${enteredDigits.length} of ${EXPECTED_LENGTH} digits entered`}
        className="mt-8 rounded-full border border-blush bg-white px-8 py-3 font-heading text-2xl tracking-[0.2em] text-warm shadow-[0_8px_24px_rgba(112,84,91,0.08)]"
      >
        {formatDisplay(enteredDigits)}
      </div>

      <div aria-live="polite" className="mt-4 flex min-h-6 items-center justify-center">
        {unlocked ? (
          <p className="font-body text-base font-medium text-mauve">{ANNIVERSARY_MESSAGE}</p>
        ) : error ? (
          <p role="alert" className="font-body text-sm text-mauve">
            {error}
          </p>
        ) : null}
      </div>

      <div className="mt-6">
        <IPhoneKeypad onDigit={handleDigit} onBackspace={handleBackspace} disabled={unlocked} />
      </div>
    </section>
  );
}
