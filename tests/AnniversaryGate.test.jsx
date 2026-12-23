import { fireEvent, render, screen, waitFor } from '@testing-library/react';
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
    render(<AnniversaryGate onSuccess={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'What is our anniversary?' })).toBeInTheDocument();
    expect(screen.getByText('A little memory only we know...')).toBeInTheDocument();
  });

  it('shows ANNIVERSARY_DISPLAY as formatted placeholders', () => {
    render(<AnniversaryGate onSuccess={vi.fn()} />);

    expect(screen.getByText(ANNIVERSARY_DISPLAY)).toBeInTheDocument();
  });

  it('calls onSuccess after entering the configured value', async () => {
    const onSuccess = vi.fn();
    render(<AnniversaryGate onSuccess={onSuccess} />);

    enterDigits(ANNIVERSARY_INPUT);

    expect(screen.getByText(ANNIVERSARY_MESSAGE)).toBeInTheDocument();
    await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1), { timeout: 3000 });
  });

  it('shows a gentle error and does not call onSuccess for an incorrect 8-digit value', () => {
    const onSuccess = vi.fn();
    render(<AnniversaryGate onSuccess={onSuccess} />);

    const incorrect =
      ANNIVERSARY_INPUT.slice(0, -1) + (ANNIVERSARY_INPUT.endsWith('9') ? '8' : '9');
    enterDigits(incorrect);

    expect(screen.getByText('That date doesn’t look familiar. Try again. ♡')).toBeInTheDocument();
    expect(onSuccess).not.toHaveBeenCalled();
  });

  it('never shows success with fewer than 8 digits', () => {
    const onSuccess = vi.fn();
    render(<AnniversaryGate onSuccess={onSuccess} />);

    enterDigits(ANNIVERSARY_INPUT.slice(0, 7));

    expect(onSuccess).not.toHaveBeenCalled();
    expect(screen.queryByText(ANNIVERSARY_MESSAGE)).not.toBeInTheDocument();
  });

  it('backspace removes the last entered digit', () => {
    render(<AnniversaryGate onSuccess={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: 'Digit 9' }));
    expect(screen.getByText(`9${ANNIVERSARY_DISPLAY.slice(1)}`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /backspace/i }));

    expect(screen.queryByText(`9${ANNIVERSARY_DISPLAY.slice(1)}`)).not.toBeInTheDocument();
    expect(screen.getByText(ANNIVERSARY_DISPLAY)).toBeInTheDocument();
  });
});
