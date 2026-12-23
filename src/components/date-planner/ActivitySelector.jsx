import { Coffee, Utensils, Film, Sunset, Footprints, IceCreamCone, Sparkles, Heart } from 'lucide-react';
import { ACTIVITY_OPTIONS } from '../../data/dateActivities';

const ICONS = { Coffee, Utensils, Film, Sunset, Footprints, IceCreamCone, Sparkles, Heart };
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

export default function ActivitySelector({ selectedActivity, onSelectActivity, customActivity, onCustomActivityChange }) {
  return (
    <div className="w-full max-w-3xl">
      <h3 className="font-heading text-2xl text-warm">Choose an activity</h3>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {ACTIVITY_OPTIONS.map((option) => {
          const Icon = ICONS[option.icon] || Heart;
          const selected = selectedActivity === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectActivity(option.id)}
              className={`cursor-pointer rounded-[1.5rem] border p-5 text-left transition duration-200 ${focusRing} ${
                selected ? 'border-rose bg-rose text-white shadow-[0_10px_24px_rgba(112,84,91,0.16)]' : 'border-blush bg-white/80 text-warm hover:bg-blush/40'
              }`}
            >
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${selected ? 'bg-white/20 text-white' : 'bg-blush text-rose'}`}>
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="mt-4 block font-heading text-2xl">{option.label}</span>
              <span className={`mt-2 block font-body text-sm leading-6 ${selected ? 'text-white/90' : 'text-warm/75'}`}>{option.description}</span>
            </button>
          );
        })}
      </div>

      <label className="mt-6 block font-body text-sm font-medium text-warm" htmlFor="custom-activity">
        Or tell me what you have in mind
      </label>
      <input
        id="custom-activity"
        type="text"
        value={customActivity}
        onChange={(e) => {
          onCustomActivityChange(e.target.value);
          if (e.target.value.trim()) onSelectActivity('custom');
        }}
        placeholder="A cozy picnic, museum day..."
        className={`mt-2 min-h-12 w-full rounded-2xl border border-blush bg-white/80 px-4 py-3 font-body text-warm ${focusRing}`}
      />
    </div>
  );
}
