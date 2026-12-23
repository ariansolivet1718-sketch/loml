import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useState } from 'react';
import DatePlannerPage from '../src/pages/DatePlannerPage';
import useDateSelection from '../src/hooks/useDateSelection';

function Harness() {
  const selection = useDateSelection();
  return <DatePlannerPage selection={selection} onBack={() => {}} />;
}

describe('DatePlannerPage', () => {
  it('navigates steps and preserves selections', async () => {
    render(<Harness />);

    expect(screen.getByRole('heading', { name: "Then let's make a little plan. ♡" })).toBeInTheDocument();
    expect(screen.getByText('When would you like to see me?')).toBeInTheDocument();

    // pick a future date (15th of current/next month view) by clicking next month then a day
    fireEvent.click(screen.getByRole('button', { name: 'Next month' }));
    const dayButtons = screen.getAllByRole('button').filter((b) => /^\d+$/.test(b.textContent || ''));
    fireEvent.click(dayButtons[10]);

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('What time works best for you?')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '6:00 PM' }));

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('What would you like us to do?')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Coffee Date/i }));

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('Does this feel right?')).toBeInTheDocument();
    expect(screen.getByText('♡ OUR LITTLE DATE')).toBeInTheDocument();
    expect(screen.getByText('6:00 PM')).toBeInTheDocument();
    expect(screen.getByText('Coffee Date')).toBeInTheDocument();

    // edit and ensure values persist
    fireEvent.click(screen.getByRole('button', { name: 'Change my choices' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('button', { name: '6:00 PM' })).toHaveAttribute('aria-pressed', 'true');

    // go to confirm and confirm
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    fireEvent.click(screen.getByRole('button', { name: 'Confirm our date ♡' }));
    expect(screen.getByRole('heading', { name: "It's a date! ♡" })).toBeInTheDocument();
  });
});
