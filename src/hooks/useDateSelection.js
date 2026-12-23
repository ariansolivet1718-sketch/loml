import { useCallback, useMemo, useState } from 'react';

const initial = {
  selectedDate: null,
  selectedTime: null,
  selectedActivity: null,
  customActivity: '',
  note: '',
};

export default function useDateSelection(initialState = {}) {
  const [selectedDate, setSelectedDate] = useState(initialState.selectedDate ?? initial.selectedDate);
  const [selectedTime, setSelectedTime] = useState(initialState.selectedTime ?? initial.selectedTime);
  const [selectedActivity, setSelectedActivity] = useState(initialState.selectedActivity ?? initial.selectedActivity);
  const [customActivity, setCustomActivity] = useState(initialState.customActivity ?? initial.customActivity);
  const [note, setNote] = useState(initialState.note ?? initial.note);

  const resetSelections = useCallback(() => {
    setSelectedDate(initial.selectedDate);
    setSelectedTime(initial.selectedTime);
    setSelectedActivity(initial.selectedActivity);
    setCustomActivity(initial.customActivity);
    setNote(initial.note);
  }, []);

  const selection = useMemo(
    () => ({
      date: selectedDate,
      time: selectedTime,
      activity: selectedActivity,
      customActivity,
      note,
    }),
    [selectedDate, selectedTime, selectedActivity, customActivity, note],
  );

  return {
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
    resetSelections,
    selection,
  };
}
