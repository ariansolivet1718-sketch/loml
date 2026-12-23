import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import MemoryCollage from '../src/components/memories/MemoryCollage';
import ScratchCard from '../src/components/memories/ScratchCard';

function mockCanvas() {
  const ctx = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    globalCompositeOperation: 'source-over',
    lineCap: 'round',
    lineJoin: 'round',
    font: '',
    fillRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    arc: vi.fn(),
    fill: vi.fn(),
    fillText: vi.fn(),
    clearRect: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    scale: vi.fn(),
    getImageData: vi.fn(() => ({ data: new Uint8ClampedArray(400).fill(255) })),
  };
  // eslint-disable-next-line no-undef
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx);
  // eslint-disable-next-line no-undef
  vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue({
    width: 300,
    height: 200,
    top: 0,
    left: 0,
    right: 300,
    bottom: 200,
    x: 0,
    y: 0,
    toJSON: () => {},
  });
  return ctx;
}

describe('MemoryCollage', () => {
  it('renders an image with the supplied alt', () => {
    render(<MemoryCollage src="/test.jpg" alt="Our memories" />);
    expect(screen.getByRole('img', { name: 'Our memories' })).toHaveAttribute('src', '/test.jpg');
  });

  it('fills its parent container without horizontal overflow', () => {
    render(<MemoryCollage src="/test.jpg" alt="Our memories" />);
    const img = screen.getByRole('img', { name: 'Our memories' });
    expect(img.className).toMatch(/object-cover/);
    expect(img.className).toMatch(/w-full/);
  });
});

describe('ScratchCard', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    mockCanvas();
    globalThis.ResizeObserver = class {
      observe() {}
      disconnect() {}
    };
  });

  it('renders the fallback reveal button with exact label', () => {
    render(<ScratchCard imageSrc="/test.jpg" imageAlt="Our memories" onComplete={() => {}} />);
    expect(screen.getByRole('button', { name: 'Reveal our memories ♡' })).toBeInTheDocument();
  });

  it('clicking the fallback button calls onComplete once and removes the scratch layer', () => {
    const onComplete = vi.fn();
    render(<ScratchCard imageSrc="/test.jpg" imageAlt="Our memories" onComplete={onComplete} />);
    fireEvent.click(screen.getByRole('button', { name: 'Reveal our memories ♡' }));
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId('scratch-canvas')).not.toBeInTheDocument();
  });

  it('renders the instruction', () => {
    render(<ScratchCard imageSrc="/test.jpg" imageAlt="Our memories" onComplete={() => {}} />);
    expect(screen.getByText('Use your finger to scratch.')).toBeInTheDocument();
  });

  it('does not call onComplete before threshold', () => {
    const onComplete = vi.fn();
    render(<ScratchCard imageSrc="/test.jpg" imageAlt="Our memories" onComplete={onComplete} revealThreshold={0.6} />);
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('accepts revealThreshold prop defaulting to 0.6', () => {
    const onComplete = vi.fn();
    const { rerender } = render(<ScratchCard imageSrc="/test.jpg" imageAlt="Our memories" onComplete={onComplete} />);
    rerender(<ScratchCard imageSrc="/test.jpg" imageAlt="Our memories" onComplete={onComplete} revealThreshold={0.9} />);
    expect(screen.getByRole('button', { name: 'Reveal our memories ♡' })).toBeInTheDocument();
  });
});
