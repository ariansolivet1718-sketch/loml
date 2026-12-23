import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import AnniversaryPage from './pages/AnniversaryPage';
import WelcomePage from './pages/WelcomePage';
import LetterPage from './pages/LetterPage';
import MemoriesPage from './pages/MemoriesPage';
import FinalQuestionPage from './pages/FinalQuestionPage';
import DatePlannerPage from './pages/DatePlannerPage';
import useDateSelection from './hooks/useDateSelection';

const PAGE = {
  ANNIVERSARY: 0,
  WELCOME: 1,
  LETTER: 2,
  MEMORIES: 3,
  FINAL: 4,
  PLANNER: 5,
};

export default function App() {
  const [page, setPage] = useState(PAGE.ANNIVERSARY);
  const [notYetSelected, setNotYetSelected] = useState(false);
  const dateSelection = useDateSelection();
  const reduceMotion = useReducedMotion();

  const goTo = (nextPage) => setPage(nextPage);
  const handleAnniversarySuccess = () => goTo(PAGE.WELCOME);
  const handleWelcomeComplete = () => goTo(PAGE.LETTER);
  const handleLetterNext = () => goTo(PAGE.MEMORIES);
  const handleMemoriesNext = () => goTo(PAGE.FINAL);
  const handleYes = () => goTo(PAGE.PLANNER);
  const handleNotYet = () => setNotYetSelected(true);
  const handlePlannerBack = () => goTo(PAGE.FINAL);

  let content = null;
  if (page === PAGE.ANNIVERSARY) content = <AnniversaryPage onSuccess={handleAnniversarySuccess} />;
  if (page === PAGE.WELCOME) content = <WelcomePage onComplete={handleWelcomeComplete} />;
  if (page === PAGE.LETTER) content = <LetterPage onNext={handleLetterNext} />;
  if (page === PAGE.MEMORIES) content = <MemoriesPage onNext={handleMemoriesNext} />;
  if (page === PAGE.FINAL) content = <FinalQuestionPage onYes={handleYes} onNotYet={handleNotYet} />;
  if (page === PAGE.PLANNER) content = <DatePlannerPage selection={dateSelection} onBack={handlePlannerBack} />;

  return (
    <main className="min-h-screen bg-cream font-body text-warm" data-not-yet={notYetSelected ? 'true' : 'false'}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={page}
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
          transition={{ duration: reduceMotion ? 0.1 : 0.35, ease: 'easeOut' }}
        >
          {content}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
