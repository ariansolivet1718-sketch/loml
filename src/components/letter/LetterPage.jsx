import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { LETTER_CTA, LETTER_PARAGRAPHS, LETTER_SIGNATURE_LINES, LETTER_TITLE } from '../../data/letterContent';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

export default function LetterPageContent({ onNext }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="min-h-screen w-full bg-cream px-6 py-10 sm:py-14">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <p className="font-body text-sm font-medium tracking-[0.25em] text-mauve">A NOTE FROM ME</p>
        <h1 className="mt-4 font-heading text-4xl leading-tight text-warm sm:text-5xl">{LETTER_TITLE}</h1>
        <div className="mt-10 w-full rounded-[2rem] border border-blush/70 bg-white/70 px-6 py-8 shadow-[0_12px_40px_rgba(112,84,91,0.08)] sm:px-10 sm:py-10">
          <div data-testid="letter-content" className="mx-auto max-w-2xl space-y-6 text-left">
            {LETTER_PARAGRAPHS.map((paragraph, index) => (
              <motion.p
                key={paragraph}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0.1 : 0.35, delay: reduceMotion ? 0 : index * 0.08, ease: 'easeOut' }}
                className="font-body text-base leading-8 text-warm sm:text-lg"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.35, delay: reduceMotion ? 0 : 0.45 }}
            className="mt-10 border-t border-blush/80 pt-8 text-left"
          >
            <p className="font-decorative text-2xl text-mauve">{LETTER_SIGNATURE_LINES[0]}</p>
            <p className="mt-2 font-decorative text-3xl italic text-warm">{LETTER_SIGNATURE_LINES[1]}</p>
            <Heart aria-hidden="true" className="mt-4 h-5 w-5 text-rose" fill="currentColor" />
          </motion.div>
        </div>

        <button
          type="button"
          onClick={onNext}
          className={`mt-10 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-rose px-7 py-3 font-body text-base font-semibold text-white shadow-[0_10px_28px_rgba(112,84,91,0.18)] transition duration-200 ease-out hover:bg-mauve ${focusRing}`}
        >
          {LETTER_CTA}
          <ArrowRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
