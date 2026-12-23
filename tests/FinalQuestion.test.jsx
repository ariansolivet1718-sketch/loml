import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import FinalQuestion from '../src/components/final/FinalQuestion';

describe('FinalQuestion', () => {
  it('renders heading and supporting message', () => {
    render(<FinalQuestion onYes={() => {}} onNotYet={() => {}} />);
    expect(screen.getByRole('heading', { name: 'Would you give us another chance?' })).toBeInTheDocument();
    expect(screen.getByText("I'm not asking us to go back to how things were. I'm asking if we could build something better, with more understanding, patience, and love.")).toBeInTheDocument();
  });

  it('renders option labels', () => {
    render(<FinalQuestion onYes={() => {}} onNotYet={() => {}} />);
    expect(screen.getByRole('button', { name: "I'd like to try again ♡" })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'I need more time' })).toBeInTheDocument();
  });

  it('clicking YES reveals continue and calls onYes after continue', () => {
    const onYes = vi.fn();
    render(<FinalQuestion onYes={onYes} onNotYet={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: "I'd like to try again ♡" }));
    expect(onYes).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: "Let's make a little plan ♡" }));
    expect(onYes).toHaveBeenCalledTimes(1);
  });

  it('clicking NOT YET calls onNotYet once and shows respectful response', () => {
    const onNotYet = vi.fn();
    render(<FinalQuestion onYes={() => {}} onNotYet={onNotYet} />);
    fireEvent.click(screen.getByRole('button', { name: 'I need more time' }));
    expect(onNotYet).toHaveBeenCalledTimes(1);
    expect(screen.getByText("That's okay. Take all the time you need. I respect your feelings, and I'm grateful you took the time to read my letter.")).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: "Let's make a little plan ♡" })).not.toBeInTheDocument();
  });

  it('both options are visible and keyboard reachable at the same time', () => {
    render(<FinalQuestion onYes={() => {}} onNotYet={() => {}} />);
    const yes = screen.getByRole('button', { name: "I'd like to try again ♡" });
    const notYet = screen.getByRole('button', { name: 'I need more time' });
    expect(yes).toBeVisible();
    expect(notYet).toBeVisible();
    yes.focus();
    expect(document.activeElement).toBe(yes);
    notYet.focus();
    expect(document.activeElement).toBe(notYet);
  });

  it('does not redirect before selection', () => {
    const onYes = vi.fn();
    const onNotYet = vi.fn();
    render(<FinalQuestion onYes={onYes} onNotYet={onNotYet} />);
    expect(onYes).not.toHaveBeenCalled();
    expect(onNotYet).not.toHaveBeenCalled();
  });
});
