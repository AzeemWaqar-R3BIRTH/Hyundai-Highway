import { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, RotateCcw } from 'lucide-react';

interface ScratchRevealRetainerProps {
  amountLabel?: string;
  periodLabel?: string;
  note?: string;
}

/**
 * Interactive brushed-metallic scratch-to-reveal card for the monthly retainer.
 * Uses pointer events + touch-action:none for smooth mouse and touch scratching.
 */
export function ScratchRevealRetainer({
  amountLabel = 'PKR 800,000',
  periodLabel = 'per month',
  note = 'All core deliverables listed in the scope table are included under one monthly retainer.',
}: ScratchRevealRetainerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokesRef = useRef(0);

  const [revealed, setRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);

    // Sleek brushed metallic Hyundai-navy / steel silver foil gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#0C2340');
    grad.addColorStop(0.28, '#1B3A5E');
    grad.addColorStop(0.5, '#2A4E73');
    grad.addColorStop(0.75, '#142F4F');
    grad.addColorStop(1, '#08172B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle diagonal metallic sheen band
    const sheen = ctx.createLinearGradient(0, 0, width, height * 0.65);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.45, 'rgba(127,211,232,0.14)');
    sheen.addColorStop(0.52, 'rgba(255,255,255,0.22)');
    sheen.addColorStop(0.6, 'rgba(127,211,232,0.1)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    // Fine brushed lines
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let y = 0; y < height; y += 4) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
      ctx.stroke();
    }

    // Subtle inset hairline border
    ctx.strokeStyle = 'rgba(127,211,232,0.38)';
    ctx.lineWidth = 1;
    ctx.strokeRect(8.5, 8.5, width - 17, height - 17);

    // Cyan horizon bar accent
    const accentW = Math.min(84, width * 0.28);
    ctx.fillStyle = '#00AAD2';
    ctx.fillRect((width - accentW) / 2, height * 0.34 - 16, accentW, 2);

    // Centered crisp prompt typography
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 18px "Space Grotesk", "Inter", system-ui, sans-serif';
    ctx.fillText('Scratch to Reveal', width / 2, height * 0.45);

    ctx.fillStyle = '#7FD3E8';
    ctx.font = '500 11px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText('DRAG TO UNCOVER MONTHLY RETAINER', width / 2, height * 0.62);
  }, []);

  useEffect(() => {
    paintFoil();
    const handleResize = () => {
      if (!revealed) {
        paintFoil();
        setScratchPercent(0);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [paintFoil, revealed]);

  const measureScratched = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    // Sample every 12th pixel stride for fast, zero-jank computation
    const data = ctx.getImageData(0, 0, width, height).data;
    const stride = 12 * 4;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += stride) {
      total += 1;
      if (data[i] < 128) cleared += 1;
    }
    const pct = total > 0 ? Math.round((cleared / total) * 100) : 0;
    setScratchPercent(pct);
    if (pct >= 40) {
      setRevealed(true);
    }
  }, [revealed]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const eraseAt = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 46;
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();

    // Soft circular stamp on tap
    ctx.beginPath();
    ctx.arc(to.x, to.y, 23, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e);
    lastPointRef.current = pt;
    eraseAt(pt, pt);
    strokesRef.current += 1;
    measureScratched();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    const pt = getLocalPoint(e);
    const prev = lastPointRef.current ?? pt;
    eraseAt(prev, pt);
    lastPointRef.current = pt;
    strokesRef.current += 1;
    if (strokesRef.current % 5 === 0) {
      measureScratched();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureScratched();
  };

  const handleReset = () => {
    setRevealed(false);
    setScratchPercent(0);
    strokesRef.current = 0;
    window.requestAnimationFrame(() => paintFoil());
  };

  return (
    <div>
      {/* Scratch Surface */}
      <div
        ref={containerRef}
        className="relative h-[168px] w-full overflow-hidden border border-[#00AAD2]/40 bg-[#040C17] select-none"
      >
        {/* Revealed Pricing Underneath */}
        <div
          aria-live="polite"
          className="flex h-full w-full flex-col items-center justify-center px-5 text-center"
        >
          <p className="font-mono-num text-[11px] tracking-[0.14em] text-[#7FD3E8]">
            MONTHLY RETAINER
          </p>
          <p className="mt-1.5 font-display text-[clamp(2rem,3.4vw,2.65rem)] font-semibold leading-none tracking-[-0.02em] text-white">
            {amountLabel}
          </p>
          <p className="mt-2 font-mono-num text-xs text-white/65">{periodLabel}</p>
        </div>

        {/* Interactive Metallic Foil Canvas */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          aria-label="Scratch off foil to reveal the monthly retainer price"
          className={`no-print absolute inset-0 h-full w-full cursor-crosshair touch-none transition-opacity duration-500 ${
            revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      {/* Caption & Accessible Controls */}
      <div className="no-print mt-3 flex items-center justify-between gap-3 text-[11px] text-white/65">
        {!revealed ? (
          <>
            <span className="font-mono-num">
              {scratchPercent > 0 ? `${scratchPercent}% scratched` : 'Interactive foil card'}
            </span>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="inline-flex items-center gap-1 font-medium text-[#7FD3E8] underline decoration-[#7FD3E8]/40 underline-offset-4 transition-colors hover:text-white"
            >
              <Eye className="h-3 w-3" aria-hidden="true" />
              Reveal instantly
            </button>
          </>
        ) : (
          <>
            <span className="text-[#7FD3E8]">Package unlocked</span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 font-medium text-white/70 transition-colors hover:text-white"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset foil
            </button>
          </>
        )}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-white/75">{note}</p>
    </div>
  );
}
