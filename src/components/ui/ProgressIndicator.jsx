export default function ProgressIndicator({ current, total, label }) {
  return (
    <div className="w-full max-w-md">
      <div className="flex items-center justify-between font-body text-xs font-semibold tracking-wide text-mauve">
        <span>{label || 'Progress'}</span>
        <span>{current} / {total}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-blush/60">
        <div className="h-2 rounded-full bg-rose transition-all duration-300" style={{ width: `${Math.min(100, (current / total) * 100)}%` }} />
      </div>
    </div>
  );
}
