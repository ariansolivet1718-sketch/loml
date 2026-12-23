import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function PageTransition({ children, className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={typeof children?.key === 'string' || typeof children?.key === 'number' ? children.key : undefined}
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
        transition={{ duration: reduceMotion ? 0.1 : 0.35, ease: 'easeOut' }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
