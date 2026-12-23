import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart, Lock, LockOpen } from 'lucide-react';

export default function UnlockAnimation({ visible }) {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="flex h-16 items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        {visible ? (
          <motion.div
            key="unlocked"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.3, ease: 'easeOut' }}
            className="relative flex items-center justify-center text-mauve"
          >
            <LockOpen className="h-10 w-10" strokeWidth={1.5} />
            <motion.span
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reduceMotion ? 0.1 : 0.35, delay: reduceMotion ? 0 : 0.15, ease: 'easeOut' }}
              className="absolute -right-3 -top-2 text-rose"
            >
              <Heart className="h-5 w-5" fill="currentColor" strokeWidth={1.5} />
            </motion.span>
          </motion.div>
        ) : (
          <motion.div
            key="locked"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: reduceMotion ? 0.1 : 0.25, ease: 'easeOut' }}
            className="text-mauve"
          >
            <Lock className="h-10 w-10" strokeWidth={1.5} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
