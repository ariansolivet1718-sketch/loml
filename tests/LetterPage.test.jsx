import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import LetterPage from '../src/pages/LetterPage';
import { LETTER_CTA, LETTER_PARAGRAPHS, LETTER_SIGNATURE_LINES, LETTER_TITLE } from '../src/data/letterContent';

describe('LetterPage', () => {
  it('renders the title and all paragraphs', () => {
    render(<LetterPage onNext={() => {}} />);

    expect(screen.getByRole('heading', { name: LETTER_TITLE })).toBeInTheDocument();
    LETTER_PARAGRAPHS.forEach((paragraph) => {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    });
  });

  it('renders the signature', () => {
    render(<LetterPage onNext={() => {}} />);
    LETTER_SIGNATURE_LINES.forEach((line) => {
      expect(screen.getByText(line)).toBeInTheDocument();
    });
  });

  it('renders the CTA button with the exact label', () => {
    render(<LetterPage onNext={() => {}} />);
    expect(screen.getByRole('button', { name: LETTER_CTA })).toBeInTheDocument();
  });

  it('calls onNext once when CTA is clicked', () => {
    const onNext = vi.fn();
    render(<LetterPage onNext={onNext} />);
    fireEvent.click(screen.getByRole('button', { name: LETTER_CTA }));
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it('gives paragraphs a comfortable reading-width container', () => {
    render(<LetterPage onNext={() => {}} />);
    const content = screen.getByTestId('letter-content');
    expect(content.className).toMatch(/max-w-/);
  });
});
