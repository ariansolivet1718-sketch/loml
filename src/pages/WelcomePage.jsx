import InteractiveWelcome from '../components/welcome/InteractiveWelcome';

export default function WelcomePage({ onComplete }) {
  return <InteractiveWelcome onComplete={onComplete} />;
}
