import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import InteractiveWelcome from '../src/components/welcome/InteractiveWelcome';
import { WELCOME_MESSAGES } from '../src/data/welcomeMessages';

function clickContinue() {
  const button = screen.queryByRole('button', { name: 'Continue' }) || screen.getByRole('button', { name: "Let's begin ♡" });
  fireEvent.click(button);
}

describe('InteractiveWelcome', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts on the first sentence', () => {
    render(<InteractiveWelcome onComplete={vi.fn()} />);

    expect(screen.getByText(WELCOME_MESSAGES[0].text)).toBeInTheDocument();
    expect(screen.getByText('1 / 7')).toBeInTheDocument();
  });

  it('clicking Continue advances one sentence at a time', () => {
    render(<InteractiveWelcome onComplete={vi.fn()} />);

    clickContinue();
    expect(screen.getByText(WELCOME_MESSAGES[1].text)).toBeInTheDocument();

    clickContinue();
    expect(screen.getByText(WELCOME_MESSAGES[2].text)).toBeInTheDocument();
    expect(screen.getByText('3 / 7')).toBeInTheDocument();
  });

  it('clicking Back returns without resetting the completed progress', () => {
    render(<InteractiveWelcome onComplete={vi.fn()} />);

    clickContinue();
    clickContinue();
    expect(screen.getByText(WELCOME_MESSAGES[2].text)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(screen.getByText(WELCOME_MESSAGES[1].text)).toBeInTheDocument();
    expect(screen.getByText('2 / 7')).toBeInTheDocument();

    clickContinue();
    expect(screen.getByText(WELCOME_MESSAGES[2].text)).toBeInTheDocument();
    expect(screen.getByText('3 / 7')).toBeInTheDocument();
  });

  it('does not call onComplete before the last sentence', () => {
    const onComplete = vi.fn();
    render(<InteractiveWelcome onComplete={onComplete} />);

    for (let step = 0; step < WELCOME_MESSAGES.length - 2; step += 1) {
      clickContinue();
    }

    expect(screen.getByText(WELCOME_MESSAGES[WELCOME_MESSAGES.length - 2].text)).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('clicking through all seven sentences calls onComplete exactly once', () => {
    const onComplete = vi.fn();
    render(<InteractiveWelcome onComplete={onComplete} />);

    for (let step = 0; step < WELCOME_MESSAGES.length; step += 1) {
      clickContinue();
    }

    expect(screen.getByText(WELCOME_MESSAGES[WELCOME_MESSAGES.length - 1].text)).toBeInTheDocument();
    expect(onComplete).toHaveBeenCalledTimes(1);

    clickContinue();

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('does not auto-advance on a timer', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<InteractiveWelcome onComplete={onComplete} />);

    act(() => {
      vi.advanceTimersByTime(10000);
    });

    expect(screen.getByText(WELCOME_MESSAGES[0].text)).toBeInTheDocument();
    expect(screen.getByText('1 / 7')).toBeInTheDocument();
    expect(onComplete).not.toHaveBeenCalled();
  });
});
