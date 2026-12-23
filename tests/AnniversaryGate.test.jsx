import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import AnniversaryGate from '../src/components/anniversary/AnniversaryGate';
import { ANNIVERSARY_DISPLAY, ANNIVERSARY_INPUT, ANNIVERSARY_MESSAGE } from '../src/data/config';

function enterDigits(digits) {
  digits.split('').forEach((digit) => {
    fireEvent.click(screen.getByRole('button', { name: `Digit ${digit}` }));
  });
}

describe('AnniversaryGate', () => {
  it('shows the heading and supporting text', () => {
    render(<AnniversaryGate onSuccess={() => {}} />);

    expect(screen.getByRole('heading', { name: 'What is our anniversary?' })).toBeInTheDocument();
    expect(screen.getByText('A little memory only we know...')).toBeInTheDocument();
  });

  it('shows masked placeholders', () => {
    render(<AnniversaryGate onSuccess={() => {}} />);
    expect(screen.getByLabelText(`Anniversary date entry, 0 of ${ANNIVERSARY_INPUT.length} digits entered`)).toBeInTheDocument();
    expect(screen.queryByText(ANNIVERSARY_DISPLAY)).not.toBeInTheDocument();
  });

  it('calls onSuccess after entering the configured value', async () => {
    vi.useFakeTimers();
    const onSuccess = vi.fn();
    render(<AnniversaryGate onSuccess={onSuccess} />);

    enterDigits(ANNIVERSARY_INPUT);
    await vi.advanceTimersByTimeAsync(900);

    expect(onSuccess).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it('shows a gentle error and does not call onSuccess for an incorrect full value', async () => {
    vi.useFakeTimers();
    const onSuccess = vi.fn();
    render(<AnniversaryGate onSuccess={onSuccess} />);

    const wrong = ANNIVERSARY_INPUT.slice(0, -1) + (ANNIVERSARY_INPUT.endsWith('9') ? '8' : '9');
    enterDigits(wrong);
    await vi.advanceTimersByTimeAsync(20);

    expect(onSuccess).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toHaveTextContent("That date doesn’t look familiar. Try again. ♡");
    vi.useRealTimers();
  });

  it('never shows success with fewer digits than required', () => {
    const onSuccess = vi.fn();
    render(<AnniversaryGate onSuccess={onSuccess} />);

    enterDigits(ANNIVERSARY_INPUT.slice(0, -1));

    expect(onSuccess).not.toHaveBeenCalled();
    expect(screen.queryByText(ANNIVERSARY_MESSAGE)).not.toBeInTheDocument();
  });

  it('backspace removes the last entered digit', () => {
    render(<AnniversaryGate onSuccess={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: 'Digit 9' }));
    expect(screen.getByLabelText(`Anniversary date entry, 1 of ${ANNIVERSARY_INPUT.length} digits entered`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /backspace/i }));

    expect(screen.getByLabelText(`Anniversary date entry, 0 of ${ANNIVERSARY_INPUT.length} digits entered`)).toBeInTheDocument();
  });
});
