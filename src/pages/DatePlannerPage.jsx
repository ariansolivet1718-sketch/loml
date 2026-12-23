import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import DateCalendar from '../components/date-planner/DateCalendar';
import TimeSelector from '../components/date-planner/TimeSelector';
import ActivitySelector from '../components/date-planner/ActivitySelector';
import DateSummary from '../components/date-planner/DateSummary';
import DateConfirmation from '../components/date-planner/DateConfirmation';
import ProgressIndicator from '../components/ui/ProgressIndicator';

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

export default function DatePlannerPage({ selection, onBack }) {
  const [step, setStep] = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const reduceMotion = useReducedMotion();

  const {
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    selectedActivity,
    setSelectedActivity,
    customActivity,
    setCustomActivity,
    note,
    setNote,
    selection: currentSelection,
  } = selection;

  const canNext =
    (step === 1 && Boolean(selectedDate)) ||
    (step === 2 && Boolean(selectedTime)) ||
    (step === 3 && Boolean(selectedActivity) && (selectedActivity !== 'custom' || customActivity.trim())) ||
    step === 4;

  const next = () => setStep((s) => Math.min(4, s + 1));
  const prev = () => {
    if (step === 1) {
      onBack?.();
      return;
    }
    setStep((s) => Math.max(1, s - 1));
  };

  if (confirmed) {
    return (
      <section className="min-h-screen w-full bg-cream px-6 py-10 sm:py-14">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
          <DateConfirmation selection={currentSelection} onCopy={() => {}} />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen w-full bg-cream px-6 py-10 sm:py-14">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p className="font-body text-sm font-medium tracking-[0.25em] text-mauve">A LITTLE PLAN</p>
        <h1 className="mt-4 font-heading text-4xl leading-tight text-warm sm:text-5xl">Then let&apos;s make a little plan. ♡</h1>
        <p className="mt-4 max-w-xl font-body text-base leading-7 text-warm/80">How about we spend some time together? You get to choose.</p>

        <div className="mt-8 w-full max-w-md">
          <ProgressIndicator current={step} total={4} label="Plan steps" />
        </div>

        <motion.div
          key={step}
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 0.3, ease: 'easeOut' }}
          className="mt-10 flex w-full flex-col items-center"
        >
          {step === 1 ? (
            <div className="flex w-full flex-col items-center">
              <p className="mb-5 font-body text-lg text-warm">When would you like to see me?</p>
              <DateCalendar
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                onClearDate={() => setSelectedDate(null)}
              />
            </div>
          ) : null}

          {step === 2 ? (
            <div className="flex w-full flex-col items-center">
              <p className="mb-5 font-body text-lg text-warm">What time works best for you?</p>
              <TimeSelector
                selectedTime={selectedTime}
                onSelectTime={setSelectedTime}
                onCustomTime={setSelectedTime}
              />
            </div>
          ) : null}

          {step === 3 ? (
            <div className="flex w-full flex-col items-center">
              <p className="mb-5 font-body text-lg text-warm">What would you like us to do?</p>
              <ActivitySelector
                selectedActivity={selectedActivity}
                onSelectActivity={setSelectedActivity}
                customActivity={customActivity}
                onCustomActivityChange={setCustomActivity}
              />
              <label className="mt-6 block w-full max-w-3xl text-left font-body text-sm font-medium text-warm" htmlFor="plan-note">
                A little note (optional)
              </label>
              <input
                id="plan-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Anything you'd like me to know..."
                className={`mt-2 min-h-12 w-full max-w-3xl rounded-2xl border border-blush bg-white/80 px-4 py-3 font-body text-warm ${focusRing}`}
              />
            </div>
          ) : null}

          {step === 4 ? (
            <div className="flex w-full flex-col items-center">
              <p className="mb-5 font-body text-lg text-warm">Does this feel right?</p>
              <DateSummary
                selection={currentSelection}
                onEdit={() => setStep(1)}
                onConfirm={() => setConfirmed(true)}
              />
            </div>
          ) : null}
        </motion.div>

        <div className="mt-10 flex w-full max-w-md items-center justify-between gap-4">
          <button type="button" onClick={prev} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-blush px-5 font-body text-sm font-semibold text-warm transition hover:bg-blush/50 ${focusRing}`}>
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            {step === 1 ? 'Back' : 'Previous'}
          </button>
          {step < 4 ? (
            <button type="button" onClick={next} disabled={!canNext} className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 font-body text-sm font-semibold text-white transition ${focusRing} ${canNext ? 'cursor-pointer bg-rose hover:bg-mauve' : 'cursor-not-allowed bg-rose/40'}`}>
              Next
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          ) : <div />}
        </div>
      </div>
    </section>
  );
}
