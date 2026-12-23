import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import IPhoneKeypad from '../src/components/anniversary/IPhoneKeypad';

describe('IPhoneKeypad', () => {
  it('renders digits 0-9 with accessible names', () => {
    render(<IPhoneKeypad onDigit={vi.fn()} onBackspace={vi.fn()} />);

    for (let digit = 0; digit <= 9; digit += 1) {
      expect(screen.getByRole('button', { name: `Digit ${digit}` })).toBeInTheDocument();
    }
  });

  it('calls onDigit when a digit is clicked', () => {
    const onDigit = vi.fn();
    render(<IPhoneKeypad onDigit={onDigit} onBackspace={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: 'Digit 5' }));

    expect(onDigit).toHaveBeenCalledTimes(1);
    expect(onDigit).toHaveBeenCalledWith('5');
  });

  it('calls onBackspace when the backspace button is clicked', () => {
    const onBackspace = vi.fn();
    render(<IPhoneKeypad onDigit={vi.fn()} onBackspace={onBackspace} />);

    fireEvent.click(screen.getByRole('button', { name: /backspace/i }));

    expect(onBackspace).toHaveBeenCalledTimes(1);
  });

  it('disables controls when disabled is true', () => {
    render(<IPhoneKeypad onDigit={vi.fn()} onBackspace={vi.fn()} disabled />);

    expect(screen.getByRole('button', { name: 'Digit 1' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Digit 0' })).toBeDisabled();
    expect(screen.getByRole('button', { name: /backspace/i })).toBeDisabled();
  });
});
