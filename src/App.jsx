import { useState } from 'react';
import AnniversaryPage from './pages/AnniversaryPage';
import WelcomePage from './pages/WelcomePage';

export default function App() {
  const [page, setPage] = useState(0);

  const advanceFromAnniversary = () => {
    setPage(1);
  };

  const advanceFromWelcome = () => {
    setPage(2);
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

  return (
    <main className="min-h-screen bg-cream font-body text-warm">
      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="font-heading text-4xl leading-tight sm:text-5xl">OUR LITTLE STORY ♡</h1>
      </div>
    </main>
  );
}
