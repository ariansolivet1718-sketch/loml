import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SentenceScreen from '../src/components/welcome/SentenceScreen';
import { WELCOME_INSTRUCTION } from '../src/data/welcomeMessages';

function renderScreen(overrides = {}) {
  const props = {
    message: 'A supplied sentence.',
    index: 0,
    total: 7,
    onNext: vi.fn(),
    onPrevious: vi.fn(),
    isLast: false,
    ...overrides,
  };
  render(<SentenceScreen {...props} />);
  return props;
}

describe('SentenceScreen', () => {
  it('renders the supplied message', () => {
    renderScreen();

    expect(screen.getByText('A supplied sentence.')).toBeInTheDocument();
  });

  it('displays progress as 1 / 7 style text', () => {
    renderScreen();

    expect(screen.getByText('1 / 7')).toBeInTheDocument();
  });

  it('updates progress for later screens', () => {
    renderScreen({ index: 2 });

    expect(screen.getByText('3 / 7')).toBeInTheDocument();
  });

  it('calls onNext when the Continue button is clicked', () => {
    const props = renderScreen();

    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));

    expect(props.onNext).toHaveBeenCalledTimes(1);
  });

  it('calls onNext when the content area is clicked', () => {
    const props = renderScreen();

    fireEvent.click(screen.getByText('A supplied sentence.'));

    expect(props.onNext).toHaveBeenCalledTimes(1);
  });

  it('calls onPrevious when the Back button is clicked', () => {
    const props = renderScreen({ index: 2 });

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));

    expect(props.onPrevious).toHaveBeenCalledTimes(1);
  });

  it('hides Previous on the first screen', () => {
    renderScreen({ index: 0 });

    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument();
  });

  it('shows the exact WELCOME_INSTRUCTION on the first screen', () => {
    renderScreen({ index: 0 });

    expect(screen.getByText(WELCOME_INSTRUCTION)).toBeInTheDocument();
  });

  it('does not show the instruction after the first screen', () => {
    renderScreen({ index: 1 });

    expect(screen.queryByText(WELCOME_INSTRUCTION)).not.toBeInTheDocument();
  });
});
