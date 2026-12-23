import { useRef, useState } from 'react';
import { WELCOME_MESSAGES } from '../../data/welcomeMessages';
import SentenceScreen from './SentenceScreen';

export default function InteractiveWelcome({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const completedRef = useRef(false);
  const total = WELCOME_MESSAGES.length;
  const isLast = currentIndex === total - 1;

  const handleNext = () => {
    if (completedRef.current) {
      return;
    }

    if (isLast) {
      completedRef.current = true;
      onComplete();
      return;
    }

    setCurrentIndex((current) => Math.min(current + 1, total - 1));
  };

  const handlePrevious = () => {
    setCurrentIndex((current) => Math.max(current - 1, 0));
  };

  return (
    <SentenceScreen
      message={WELCOME_MESSAGES[currentIndex].text}
      index={currentIndex}
      total={total}
      onNext={handleNext}
      onPrevious={handlePrevious}
      isLast={isLast}
    />
  );
}
