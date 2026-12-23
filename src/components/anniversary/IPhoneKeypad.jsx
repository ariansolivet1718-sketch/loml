import { Delete, Lock } from 'lucide-react';

const DIGIT_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

const baseButtonClassName =
  'flex h-16 w-16 cursor-pointer items-center justify-center rounded-full text-2xl font-medium text-warm transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-40 sm:h-[4.5rem] sm:w-[4.5rem]';

const digitButtonClassName = `${baseButtonClassName} bg-blush shadow-[0_4px_12px_rgba(183,124,145,0.25)] hover:bg-rose/40 active:bg-rose/60`;

const iconButtonClassName = `${baseButtonClassName} bg-transparent`;

export default function IPhoneKeypad({ onDigit, onBackspace, disabled = false }) {
  return (
    <div className="flex flex-col items-center">
      <div aria-hidden="true" className="mb-4 text-mauve">
        <Lock className="h-5 w-5" strokeWidth={1.75} />
      </div>

      <div className="grid grid-cols-3 gap-x-5 gap-y-4 sm:gap-x-6" role="group" aria-label="Numeric keypad">
        {DIGIT_ROWS.flat().map((digit) => (
          <button
            key={digit}
            type="button"
            aria-label={`Digit ${digit}`}
            disabled={disabled}
            onClick={() => onDigit(digit)}
            className={digitButtonClassName}
          >
            {digit}
          </button>
        ))}

        <span aria-hidden="true" />

        <button
          type="button"
          aria-label="Digit 0"
          disabled={disabled}
          onClick={() => onDigit('0')}
          className={digitButtonClassName}
        >
          0
        </button>

        <button
          type="button"
          aria-label="Backspace"
          disabled={disabled}
          onClick={onBackspace}
          className={iconButtonClassName}
        >
          <Delete aria-hidden="true" className="h-7 w-7" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
