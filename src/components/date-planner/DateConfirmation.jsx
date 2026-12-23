import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart, Copy, Check } from 'lucide-react';
import { ACTIVITY_OPTIONS } from '../../data/dateActivities';
import { formatDisplayDate, fromISODate } from '../../utils/dateHelpers';

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

function activityLabel(selection) {
  if (selection.activity === 'custom') return selection.customActivity || 'Custom activity';
  return ACTIVITY_OPTIONS.find((a) => a.id === selection.activity)?.label || '';
}

export default function DateConfirmation({ selection, onCopy }) {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const dateText = selection.date ? formatDisplayDate(fromISODate(selection.date)) : '';
  const activity = activityLabel(selection);
  const summaryText = `Our Little Date\nDate: ${dateText}\nTime: ${selection.time || ''}\nActivity: ${activity}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      onCopy?.();
    } catch {
      setCopied(false);
      onCopy?.();
    }
  };

  return (
    <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="w-full max-w-xl rounded-[2rem] border border-rose/20 bg-white/85 p-6 text-center shadow-[0_14px_36px_rgba(112,84,91,0.1)] sm:p-8">
      <motion.div
        animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.08, 1] }}
        transition={reduceMotion ? { duration: 0 } : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush text-rose"
      >
        <Heart aria-hidden="true" className="h-7 w-7" fill="currentColor" />
      </motion.div>
      <p className="mt-5 font-body text-sm font-semibold tracking-[0.25em] text-mauve">♡ OUR LITTLE DATE</p>
      <h2 className="mt-3 font-heading text-4xl text-warm">It&apos;s a date! ♡</h2>
      <p className="mt-4 font-body text-base leading-8 text-warm/85">
        I&apos;ll be looking forward to spending time with you. No pressure, no expectations. Just us, taking things one step at a time.
      </p>

      <div className="mt-6 space-y-3 rounded-2xl bg-cream/80 p-5 text-left">
        <p className="font-body text-sm text-warm"><span className="font-semibold text-mauve">Date:</span> {dateText}</p>
        <p className="font-body text-sm text-warm"><span className="font-semibold text-mauve">Time:</span> {selection.time}</p>
        <p className="font-body text-sm text-warm"><span className="font-semibold text-mauve">Activity:</span> {activity}</p>
        {selection.note ? <p className="font-body text-sm text-warm"><span className="font-semibold text-mauve">Note:</span> {selection.note}</p> : null}
      </div>

      <button type="button" onClick={handleCopy} className={`mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-rose/40 bg-white px-5 font-body text-sm font-semibold text-warm transition duration-200 hover:bg-blush/40 ${focusRing}`}>
        {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
        {copied ? 'Copied!' : 'Copy date details'}
      </button>

      <div className="mt-8 flex justify-center">
        <img
          src="https://media1.tenor.com/m/X666gOTjGwYAAAAC/sappy-seals-sappy.gif"
          alt="Sappy Seals uwu celebration"
          width="498"
          height="498"
          loading="lazy"
          className="aspect-square w-full max-w-xs rounded-2xl object-contain"
        />
      </div>
    </motion.div>
  );
}
