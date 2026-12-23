import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { WELCOME_INSTRUCTION } from '../../data/welcomeMessages';

const focusRingClassName =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

export default function SentenceScreen({ message, index, total, onNext, onPrevious, isLast }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="flex min-h-screen w-full flex-col items-center bg-cream px-6 pb-10 pt-10 text-center">
      <p aria-live="polite" className="font-body text-sm font-medium tracking-[0.2em] text-mauve">
        {`${index + 1} / ${total}`}
      </p>

      <div className="flex w-full flex-1 items-center justify-center">
        <button
          type="button"
          aria-label={message}
          onClick={onNext}
          className={`w-full max-w-xl cursor-pointer rounded-3xl px-4 py-10 ${focusRingClassName}`}
        >
          <motion.span
            key={index}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.3, ease: 'easeOut' }}
            className="block font-heading text-4xl leading-tight text-warm sm:text-5xl"
          >
            {message}
          </motion.span>
          {index === 0 ? (
            <span className="mt-6 block font-body text-sm text-warm/70">{WELCOME_INSTRUCTION}</span>
          ) : null}
        </button>
      </div>

      <nav aria-label="Welcome navigation" className="flex w-full max-w-md items-center justify-between gap-4">
        {index > 0 ? (
          <button
            type="button"
            onClick={onPrevious}
            className={`flex min-h-11 cursor-pointer items-center gap-1 rounded-full border border-blush px-5 font-body text-base font-semibold text-warm transition duration-200 ease-out hover:bg-blush/60 ${focusRingClassName}`}
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            Back
          </button>
        ) : (
          <span aria-hidden="true" className="min-h-11 w-24" />
        )}

        <button
          type="button"
          onClick={onNext}
          className={`flex min-h-11 cursor-pointer items-center gap-1 rounded-full bg-rose px-6 font-body text-base font-semibold text-white shadow-[0_8px_24px_rgba(112,84,91,0.15)] transition duration-200 ease-out hover:bg-mauve ${focusRingClassName}`}
        >
          {isLast ? "Let's begin ♡" : 'Continue'}
          {isLast ? (
            <Heart aria-hidden="true" fill="currentColor" className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </nav>
    </section>
  );
}
