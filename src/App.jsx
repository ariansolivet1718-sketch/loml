import { useState } from 'react';
import AnniversaryPage from './pages/AnniversaryPage';
import WelcomePage from './pages/WelcomePage';
import LetterPage from './pages/LetterPage';
import MemoriesPage from './pages/MemoriesPage';

export default function App() {
  const [page, setPage] = useState(0);

  const advanceFromAnniversary = () => {
    setPage(1);
  };

  const advanceFromWelcome = () => {
    setPage(2);
  };

  const advanceFromLetter = () => {
    setPage(3);
  };

  const advanceFromMemories = () => {
    setPage(4);
  };

  if (page === 0) {
    return (
      <main className="min-h-screen bg-cream font-body text-warm">
        <AnniversaryPage onSuccess={advanceFromAnniversary} />
      </main>
    );
  }

  if (page === 1) {
    return (
      <main className="min-h-screen bg-cream font-body text-warm">
        <WelcomePage onComplete={advanceFromWelcome} />
      </main>
    );
  }

  if (page === 2) {
    return (
      <main className="min-h-screen bg-cream font-body text-warm">
        <LetterPage onNext={advanceFromLetter} />
      </main>
    );
  }

  if (page === 3) {
    return (
      <main className="min-h-screen bg-cream font-body text-warm">
        <MemoriesPage onNext={advanceFromMemories} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream font-body text-warm">
      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="font-heading text-4xl leading-tight sm:text-5xl">OUR LITTLE STORY ♡</h1>
      </div>
    </main>
  );
}
