import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import MemoriesPage from '../src/pages/MemoriesPage';

function mockCanvas() {
  const ctx = {
    fillStyle: '', strokeStyle: '', lineWidth: 1, globalCompositeOperation: 'source-over',
    lineCap: 'round', lineJoin: 'round', font: '', fillRect: vi.fn(), beginPath: vi.fn(), moveTo: vi.fn(),
    lineTo: vi.fn(), stroke: vi.fn(), arc: vi.fn(), fill: vi.fn(), fillText: vi.fn(), clearRect: vi.fn(), save: vi.fn(),
    restore: vi.fn(), scale: vi.fn(), getImageData: vi.fn(() => ({ data: new Uint8ClampedArray(400).fill(255) })),
  };
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx);
  vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue({
    width: 300, height: 200, top: 0, left: 0, right: 300, bottom: 200, x: 0, y: 0, toJSON: () => {},
  });
}

describe('MemoriesPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    mockCanvas();
    globalThis.ResizeObserver = class { observe() {} disconnect() {} };
  });

  it('renders heading and supporting text', () => {
    render(<MemoriesPage onNext={() => {}} />);
    expect(screen.getByRole('heading', { name: "There's something I want you to remember..." })).toBeInTheDocument();
    expect(screen.getByText('Some memories are too precious to keep hidden. Scratch to reveal them. ♡')).toBeInTheDocument();
  });

  it('reveals post-reveal copy after fallback reveal', () => {
    render(<MemoriesPage onNext={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Reveal our memories ♡' }));
    expect(screen.getByText("No matter where life takes us, I'll always be grateful for these moments.")).toBeInTheDocument();
    expect(screen.getByText('These memories will always have a special place in my heart. ♡')).toBeInTheDocument();
  });

  it('renders navigation button after reveal and calls onNext once', () => {
    const onNext = vi.fn();
    render(<MemoriesPage onNext={onNext} />);
    expect(screen.queryByRole('button', { name: 'Can I ask you something? ♡' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reveal our memories ♡' }));
    const nav = screen.getByRole('button', { name: 'Can I ask you something? ♡' });
    fireEvent.click(nav);
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
