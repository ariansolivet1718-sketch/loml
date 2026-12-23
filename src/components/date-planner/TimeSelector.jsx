import { Clock } from 'lucide-react';
import { DEFAULT_TIME_OPTIONS } from '../../data/dateActivities';

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

export default function TimeSelector({ selectedTime, onSelectTime, onCustomTime }) {
  const isPreset = selectedTime && DEFAULT_TIME_OPTIONS.includes(selectedTime);

  return (
    <div className="w-full max-w-md">
      <div className="flex items-center gap-2 text-warm">
        <Clock aria-hidden="true" className="h-5 w-5 text-rose" />
        <h3 className="font-heading text-2xl">Pick a time</h3>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {DEFAULT_TIME_OPTIONS.map((time) => {
          const selected = selectedTime === time;
          return (
            <button
              key={time}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectTime(time)}
              className={`min-h-12 cursor-pointer rounded-2xl border px-4 py-3 font-body text-sm font-semibold transition duration-200 ${focusRing} ${
                selected ? 'border-rose bg-rose text-white shadow-[0_8px_20px_rgba(112,84,91,0.16)]' : 'border-blush bg-white/80 text-warm hover:bg-blush/50'
              }`}
            >
              {time}
            </button>
          );
        })}
      </div>

      <label className="mt-6 block font-body text-sm font-medium text-warm" htmlFor="custom-time">
        Choose another time
      </label>
      <input
        id="custom-time"
        type="time"
        value={!isPreset && selectedTime ? selectedTime : ''}
        onChange={(e) => onCustomTime(e.target.value)}
        className={`mt-2 min-h-12 w-full rounded-2xl border border-blush bg-white/80 px-4 py-3 font-body text-warm ${focusRing}`}
      />
    </div>
  );
}
