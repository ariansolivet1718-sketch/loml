import { useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDisplayDate, fromISODate, isPastDate, toISODate } from '../../utils/dateHelpers';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

function monthLabel(date) {
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(date);
}

export default function DateCalendar({ selectedDate, onSelectDate, onClearDate }) {
  const today = new Date();
  const selected = selectedDate ? fromISODate(selectedDate) : null;
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const cells = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const items = [];
    for (let i = 0; i < firstDay; i += 1) items.push(null);
    for (let day = 1; day <= daysInMonth; day += 1) items.push(new Date(year, month, day));
    return items;
  }, [viewDate]);

  const goPrev = () => setViewDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  const goNext = () => setViewDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));

  return (
    <div className="w-full max-w-md rounded-[2rem] border border-blush/70 bg-white/80 p-5 shadow-[0_10px_28px_rgba(112,84,91,0.06)]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-warm">
          <CalendarDays aria-hidden="true" className="h-5 w-5 text-rose" />
          <h3 className="font-heading text-2xl">Choose a day</h3>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous month" onClick={goPrev} className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-blush text-warm transition hover:bg-blush/50 ${focusRing}`}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Next month" onClick={goNext} className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-blush text-warm transition hover:bg-blush/50 ${focusRing}`}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <p className="mt-4 text-center font-body text-sm font-semibold tracking-wide text-mauve">{monthLabel(viewDate)}</p>

      <div className="mt-4 grid grid-cols-7 gap-2 text-center">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-1 font-body text-xs font-semibold text-warm/60">{day}</div>
        ))}
        {cells.map((date, index) => {
          if (!date) return <div key={`empty-${index}`} aria-hidden="true" />;
          const iso = toISODate(date);
          const disabled = isPastDate(date, today);
          const isSelected = selectedDate === iso;
          return (
            <button
              key={iso}
              type="button"
              aria-label={formatDisplayDate(date)}
              aria-pressed={isSelected}
              disabled={disabled}
              onClick={() => onSelectDate(iso)}
              className={`min-h-11 rounded-2xl font-body text-sm transition duration-200 ${focusRing} ${
                isSelected
                  ? 'bg-rose text-white shadow-[0_8px_20px_rgba(112,84,91,0.18)]'
                  : disabled
                    ? 'cursor-not-allowed text-warm/30'
                    : 'cursor-pointer text-warm hover:bg-blush/60'
              }`}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="font-body text-sm text-warm/75">
          {selected ? `Selected: ${formatDisplayDate(selected)}` : 'No date selected yet'}
        </p>
        {selectedDate ? (
          <button type="button" onClick={onClearDate} className={`cursor-pointer rounded-full px-3 py-2 font-body text-sm font-semibold text-mauve underline decoration-blush underline-offset-4 ${focusRing}`}>
            Clear date
          </button>
        ) : null}
      </div>
    </div>
  );
}
