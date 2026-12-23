import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Clock3, ArrowRight } from 'lucide-react';

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

export default function FinalQuestion({ onYes, onNotYet }) {
  const [choice, setChoice] = useState(null);
  const reduceMotion = useReducedMotion();

  const handleNotYet = () => {
    setChoice('not-yet');
    onNotYet();
  };

  const handleYes = () => {
    setChoice('yes');
  };

  return (
    <section className="min-h-screen w-full bg-cream px-6 py-10 sm:py-14">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl flex-col items-center justify-center text-center">
        <p className="font-body text-sm font-medium tracking-[0.25em] text-mauve">ONE LAST QUESTION</p>
        <h1 className="mt-4 max-w-2xl font-heading text-4xl leading-tight text-warm sm:text-5xl">
          Would you give us another chance?
        </h1>
        <p className="mt-6 max-w-2xl font-body text-base leading-8 text-warm/85 sm:text-lg">
          I&apos;m not asking us to go back to how things were. I&apos;m asking if we could build something better, with more understanding, patience, and love.
        </p>

        {choice === null ? (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.35, ease: 'easeOut' }}
            className="mt-10 grid w-full max-w-2xl gap-4 sm:grid-cols-2"
          >
            <button
              type="button"
              aria-label="I'd like to try again ♡"
              onClick={handleYes}
              className={`group min-h-44 cursor-pointer rounded-[2rem] border border-rose/30 bg-white/80 p-6 text-left shadow-[0_12px_32px_rgba(112,84,91,0.08)] transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-blush/40 ${focusRing}`}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blush text-rose">
                <Heart aria-hidden="true" className="h-6 w-6" fill="currentColor" />
              </span>
              <span className="mt-5 block font-heading text-2xl text-warm">I&apos;d like to try again ♡</span>
              <span className="mt-2 block font-body text-sm leading-6 text-warm/75">One small step, together.</span>
            </button>

            <button
              type="button"
              aria-label="I need more time"
              onClick={handleNotYet}
              className={`group min-h-44 cursor-pointer rounded-[2rem] border border-blush bg-cream p-6 text-left shadow-[0_8px_24px_rgba(112,84,91,0.05)] transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white ${focusRing}`}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-mauve border border-blush">
                <Clock3 aria-hidden="true" className="h-6 w-6" />
              </span>
              <span className="mt-5 block font-heading text-2xl text-warm">I need more time</span>
              <span className="mt-2 block font-body text-sm leading-6 text-warm/75">Your feelings matter to me.</span>
            </button>
          </motion.div>
        ) : null}

        {choice === 'yes' ? (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.35, ease: 'easeOut' }}
            className="mt-10 w-full max-w-xl rounded-[2rem] border border-rose/20 bg-white/80 px-6 py-8 shadow-[0_12px_32px_rgba(112,84,91,0.08)]"
          >
            <motion.div
              animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.08, 1] }}
              transition={reduceMotion ? { duration: 0 } : { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush text-rose"
            >
              <Heart aria-hidden="true" className="h-7 w-7" fill="currentColor" />
            </motion.div>
            <p className="mt-6 font-body text-lg leading-8 text-warm">
              I&apos;m really glad you said yes. Let&apos;s make a new memory, one step at a time. ♡
            </p>
            <button
              type="button"
              onClick={onYes}
              className={`mt-8 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-rose px-7 py-3 font-body text-base font-semibold text-white shadow-[0_10px_28px_rgba(112,84,91,0.18)] transition duration-200 ease-out hover:bg-mauve ${focusRing}`}
            >
              Let&apos;s make a little plan ♡
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </motion.div>
        ) : null}

        {choice === 'not-yet' ? (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.35, ease: 'easeOut' }}
            className="mt-10 w-full max-w-xl rounded-[2rem] border border-blush bg-white/75 px-6 py-8 shadow-[0_10px_28px_rgba(112,84,91,0.06)]"
          >
            <p className="font-body text-lg leading-8 text-warm">
              That&apos;s okay. Take all the time you need. I respect your feelings, and I&apos;m grateful you took the time to read my letter.
            </p>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
