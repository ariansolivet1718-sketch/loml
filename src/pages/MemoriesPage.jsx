import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ScratchCard from '../components/memories/ScratchCard';
import collageImage from '../assets/images/memory-collage.jpg';

const collageModules = import.meta.glob('../assets/images/collage/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const collageImages = Object.entries(collageModules)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([, url]) => url);

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

export default function MemoriesPage({ onNext }) {
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section className="min-h-screen w-full bg-cream px-6 py-10 sm:py-14">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <p className="font-body text-sm font-medium tracking-[0.25em] text-mauve">OUR MEMORIES</p>
        <h1 className="mt-4 max-w-2xl font-heading text-4xl leading-tight text-warm sm:text-5xl">
          There&apos;s something I want you to remember...
        </h1>
        <p className="mt-5 max-w-xl font-body text-base leading-7 text-warm/80 sm:text-lg">
          Some memories are too precious to keep hidden. Scratch to reveal them. ♡
        </p>

        <div className="mt-10 w-full">
          <ScratchCard
            imageSrc={collageImage}
            imageAlt="A collage of our memories together"
            images={collageImages}
            onComplete={() => setRevealed(true)}
          />
        </div>

        {revealed ? (
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.35, ease: 'easeOut' }}
            className="mt-8 max-w-xl"
          >
            <p className="font-body text-lg leading-8 text-warm">
              No matter where life takes us, I&apos;ll always be grateful for these moments.
            </p>
            <p className="mt-3 font-body text-base leading-7 text-mauve">
              These memories will always have a special place in my heart. ♡
            </p>
            <button
              type="button"
              onClick={onNext}
              className={`mt-8 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-rose px-7 py-3 font-body text-base font-semibold text-white shadow-[0_10px_28px_rgba(112,84,91,0.18)] transition duration-200 ease-out hover:bg-mauve ${focusRing}`}
            >
              Can I ask you something? ♡
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
