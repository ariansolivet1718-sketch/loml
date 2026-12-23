import { CalendarDays, Clock, Heart } from 'lucide-react';
import { ACTIVITY_OPTIONS } from '../../data/dateActivities';
import { formatDisplayDate, fromISODate } from '../../utils/dateHelpers';

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

function activityLabel(selection) {
  if (selection.activity === 'custom') return selection.customActivity || 'Custom activity';
  return ACTIVITY_OPTIONS.find((a) => a.id === selection.activity)?.label || 'Not selected yet';
}

export default function DateSummary({ selection, onEdit, onConfirm }) {
  const canConfirm = Boolean(selection.date && selection.time && selection.activity && (selection.activity !== 'custom' || selection.customActivity.trim()));
  const dateText = selection.date ? formatDisplayDate(fromISODate(selection.date)) : 'Choose a date';

  return (
    <div className="w-full max-w-xl rounded-[2rem] border border-blush/70 bg-white/80 p-6 shadow-[0_12px_32px_rgba(112,84,91,0.08)] sm:p-8">
      <p className="text-center font-body text-sm font-semibold tracking-[0.25em] text-mauve">♡ OUR LITTLE DATE</p>
      <div className="mt-6 space-y-4">
        <div className="flex items-start gap-3 rounded-2xl bg-cream/80 p-4">
          <CalendarDays aria-hidden="true" className="mt-0.5 h-5 w-5 text-rose" />
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-wide text-mauve">Date</p>
            <p className="font-body text-base text-warm">{dateText}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-2xl bg-cream/80 p-4">
          <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 text-rose" />
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-wide text-mauve">Time</p>
            <p className="font-body text-base text-warm">{selection.time || 'Choose a time'}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-2xl bg-cream/80 p-4">
          <Heart aria-hidden="true" className="mt-0.5 h-5 w-5 text-rose" />
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-wide text-mauve">Activity</p>
            <p className="font-body text-base text-warm">{activityLabel(selection)}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onEdit} className={`min-h-12 cursor-pointer rounded-full border border-rose/40 bg-transparent px-6 font-body text-base font-semibold text-warm transition duration-200 hover:bg-blush/40 ${focusRing}`}>
          Change my choices
        </button>
        <button type="button" onClick={onConfirm} disabled={!canConfirm} className={`min-h-12 rounded-full px-6 font-body text-base font-semibold text-white transition duration-200 ${focusRing} ${canConfirm ? 'cursor-pointer bg-rose hover:bg-mauve shadow-[0_10px_24px_rgba(112,84,91,0.16)]' : 'cursor-not-allowed bg-rose/40'}`}>
          Confirm our date ♡
        </button>
      </div>
    </div>
  );
}
