import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import MemoryCollage from './MemoryCollage';

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve focus-visible:ring-offset-2 focus-visible:ring-offset-cream';

export default function ScratchCard({
  imageSrc,
  imageAlt,
  images = [],
  revealThreshold = 0.6,
  onComplete,
  fallbackLabel = 'Reveal our memories ♡',
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isScratchingRef = useRef(false);
  const completedRef = useRef(false);
  const hasScratchedRef = useRef(false);
  const lastSampleRef = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();

  const finishReveal = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setRevealed(true);
    onComplete?.();
  }, [onComplete]);

  const drawCover = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || completedRef.current || hasScratchedRef.current) return;
    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#D99AA8';
    ctx.fillRect(0, 0, width, height);

    // subtle sparkles/hearts
    ctx.fillStyle = 'rgba(255,249,245,0.35)';
    for (let i = 0; i < 18; i += 1) {
      const x = (i * 67) % Math.max(1, width - 20) + 10;
      const y = (i * 53) % Math.max(1, height - 20) + 10;
      ctx.beginPath();
      ctx.arc(x, y, i % 3 === 0 ? 3 : 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,249,245,0.25)';
    for (let i = 0; i < 8; i += 1) {
      const x = (i * 97 + 30) % Math.max(1, width - 30);
      const y = (i * 71 + 20) % Math.max(1, height - 30);
      ctx.font = '16px serif';
      if (typeof ctx.fillText === 'function') ctx.fillText('♡', x, y);
    }
    ctx.restore();
  }, []);

  useEffect(() => {
    drawCover();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => drawCover());
    observer.observe(container);
    return () => observer.disconnect();
  }, [drawCover]);

  const getPoint = (event) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const scratchAt = (point) => {
    const canvas = canvasRef.current;
    if (!canvas || !point) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    hasScratchedRef.current = true;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(point.x, point.y, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const measureReveal = () => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx || canvas.width === 0 || canvas.height === 0) return 0;
    try {
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let transparent = 0;
      const total = data.length / 4;
      for (let i = 3; i < data.length; i += 16) {
        if (data[i] === 0) transparent += 1;
      }
      const sampledTotal = Math.ceil(total / 4);
      return sampledTotal === 0 ? 0 : transparent / sampledTotal;
    } catch {
      return 0;
    }
  };

  const maybeComplete = () => {
    const now = Date.now();
    if (now - lastSampleRef.current < 120) return;
    lastSampleRef.current = now;
    const ratio = measureReveal();
    if (ratio >= revealThreshold) finishReveal();
  };

  const handlePointerDown = (event) => {
    if (revealed) return;
    isScratchingRef.current = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    scratchAt(getPoint(event));
    maybeComplete();
  };

  const handlePointerMove = (event) => {
    if (!isScratchingRef.current || revealed) return;
    scratchAt(getPoint(event));
    maybeComplete();
  };

  const handlePointerUp = () => {
    isScratchingRef.current = false;
  };

  return (
    <div className="mx-auto w-full max-w-xl">
      <p className="mb-4 text-center font-body text-sm text-mauve">Use your finger to scratch.</p>
      <div ref={containerRef} className="relative min-h-[16rem] w-full overflow-hidden rounded-[2rem] border border-blush/70 bg-cream shadow-[0_16px_40px_rgba(112,84,91,0.12)]">
        <MemoryCollage src={imageSrc} alt={imageAlt} images={images} />
        {!revealed ? (
          <motion.canvas
            ref={canvasRef}
            data-testid="scratch-canvas"
            className="absolute inset-0 z-20 h-full w-full cursor-pointer touch-none"
            style={{ touchAction: 'none' }}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
            aria-label="Scratch to reveal our memories"
          />
        ) : null}
        {!revealed ? (
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
            <div className="rounded-full bg-white/20 px-5 py-2 font-body text-sm font-medium text-white backdrop-blur-[1px]">
              Scratch gently ♡
            </div>
          </div>
        ) : null}
      </div>

      {!revealed ? (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={finishReveal}
            className={`min-h-11 cursor-pointer rounded-full border border-rose/40 bg-white/70 px-6 font-body text-sm font-semibold text-warm transition duration-200 ease-out hover:bg-blush/50 ${focusRing}`}
          >
            {fallbackLabel}
          </button>
        </div>
      ) : null}
    </div>
  );
}
