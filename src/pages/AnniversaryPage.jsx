import AnniversaryGate from '../components/anniversary/AnniversaryGate';

export default function AnniversaryPage({ onSuccess }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream">
      <AnniversaryGate onSuccess={onSuccess} />
    </div>
  );
}
