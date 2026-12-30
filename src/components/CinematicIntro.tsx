import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/proposalData';
import { HyundaiLogoLockup, RexLogoLockup } from './BrandLockups';
import { automotiveAudio } from '../utils/audio';

interface CinematicIntroProps {
  websiteRevealRef: RefObject<HTMLDivElement | null>;
  onComplete: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

interface SpinningWheelProps {
  wheelRef: RefObject<HTMLImageElement | null>;
  leftPercent: number;
  topPercent: number;
  sizePercentHeight: number;
  scaleX: number;
  tiltDeg: number;
  driving: boolean;
}

function SpinningWheel({
  wheelRef,
  leftPercent,
  topPercent,
  sizePercentHeight,
  scaleX,
  tiltDeg,
  driving,
}: SpinningWheelProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute aspect-square ${
        driving ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        left: `${leftPercent}%`,
        top: `${topPercent}%`,
        height: `${sizePercentHeight}%`,
        transform: `translate(-50%, -50%) rotate(${tiltDeg}deg) scaleX(${scaleX}) translateZ(0)`,
        transition: 'opacity 140ms ease-out',
        backfaceVisibility: 'hidden',
      }}
    >
      {/* Dark inner brake/barrel backing completely conceals static spokes while spinning */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle at center, #0E131B 0%, #090D14 55%, #05070B 100%)',
        }}
      />
      {/* Actual 2024 Hyundai Sonata N Line diamond-cut alloy wheel driven by continuous rAF physics */}
      <div className="relative h-full w-full overflow-hidden rounded-full">
        <img
          ref={wheelRef}
          src={MEDIA_ASSETS.sonataWheelRim}
          alt=""
          draggable={false}
          className="h-full w-full select-none object-cover"
          style={{
            willChange: 'transform',
            transform: 'rotate(0deg) translateZ(0)',
            backfaceVisibility: 'hidden',
          }}
        />
      </div>
    </div>
  );
}

/* Sleek left-facing executive jet vector (night-navy, brushed silver, ice-cyan) */
function ExecutiveJet() {
  return (
    <svg
      viewBox="0 0 380 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="jetFuselage" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F4FAFD" />
          <stop offset="28%" stopColor="#C8D7E4" />
          <stop offset="62%" stopColor="#3B536E" />
          <stop offset="100%" stopColor="#091525" />
        </linearGradient>
        <linearGradient id="jetWing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DCE8F2" />
          <stop offset="55%" stopColor="#4A6480" />
          <stop offset="100%" stopColor="#0C1C31" />
        </linearGradient>
        <linearGradient id="jetTail" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1B4F82" />
          <stop offset="55%" stopColor="#002C5F" />
          <stop offset="100%" stopColor="#040E1C" />
        </linearGradient>
        <linearGradient id="jetExhaust" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="22%" stopColor="#7FDDF5" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#00AAD2" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#00AAD2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="jetCockpit" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9CE8FA" />
          <stop offset="45%" stopColor="#0C2947" />
          <stop offset="100%" stopColor="#030912" />
        </linearGradient>
      </defs>

      {/* Luminous turbine exhaust plume streaming smoothly right behind the engine nacelle */}
      <ellipse cx="322" cy="68" rx="70" ry="7.5" fill="url(#jetExhaust)" />
      <ellipse cx="290" cy="68" rx="28" ry="4" fill="#E8FBFF" opacity="0.72" />

      {/* Far wing tip glimpse */}
      <path d="M168 62 L212 52 L226 54 L196 66 Z" fill="#1C3550" opacity="0.75" />

      {/* Swept vertical tail stabilizer (Hyundai Navy with silver leading edge) */}
      <path
        d="M276 58 L314 14 C317 11 322 10 326 11 L338 12 L318 62 Z"
        fill="url(#jetTail)"
      />
      <path
        d="M276 58 L314 14 C317 11 322 10 326 11"
        stroke="#B8E5F5"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Horizontal T-tailplane */}
      <path d="M306 16 L342 13 L348 16 L312 21 Z" fill="#D5E3EE" opacity="0.92" />

      {/* Primary aerodynamic fuselage */}
      <path
        d="M12 69 C28 57 52 50 86 49 L252 50 C286 50 318 55 338 64 L334 73 C316 79 286 81 248 81 L92 81 C54 81 28 76 12 69 Z"
        fill="url(#jetFuselage)"
      />

      {/* Crisp upper fuselage specular rim light */}
      <path
        d="M24 62 C44 54 66 51 94 51 L254 51 C282 51 304 54 322 59"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeOpacity="0.85"
        strokeLinecap="round"
      />

      {/* Subtle cyan livery accent stripe along fuselage */}
      <path
        d="M44 68 L286 67"
        stroke="#00AAD2"
        strokeWidth="1.6"
        strokeOpacity="0.82"
      />

      {/* Sculpted raked cockpit windshield */}
      <path
        d="M44 57 C54 52.5 68 51.5 80 52.5 L77 61.5 C66 61.5 54 61 44 57 Z"
        fill="url(#jetCockpit)"
      />

      {/* Minimalist illuminated executive cabin windows */}
      {[102, 118, 134, 150, 166, 182, 198, 214, 230].map((wx) => (
        <rect
          key={wx}
          x={wx}
          y={58.5}
          width="8.5"
          height="5"
          rx="2.4"
          fill="#DDF7FF"
          opacity="0.88"
        />
      ))}

      {/* Swept primary wing + sleek upturned winglet */}
      <path
        d="M150 69 L224 94 L256 96 L206 67 Z"
        fill="url(#jetWing)"
      />
      <path
        d="M224 94 L240 82 L256 96 Z"
        fill="#0D223B"
      />
      <path
        d="M150 69 L224 94"
        stroke="#DCEFF7"
        strokeWidth="1.3"
        strokeOpacity="0.8"
      />

      {/* Rear fuselage-mounted jet engine nacelle */}
      <path
        d="M222 61 L268 61 C275 61 279 64 279 68 C279 72 275 75 268 75 L222 75 C218 75 215 72 215 68 C215 64 218 61 222 61 Z"
        fill="#1F344D"
      />
      <ellipse cx="218" cy="68" rx="4.5" ry="6.5" fill="#070E18" stroke="#A7CBE0" strokeWidth="1" />
      <rect x="268" y="63" width="6" height="10" rx="2" fill="#0A1320" />

      {/* Subtle aviation navigation lights */}
      <circle cx="320" cy="11" r="2.8" fill="#00E0FF" />
      <circle cx="320" cy="11" r="6" fill="#00AAD2" opacity="0.35" />
      <circle cx="232" cy="94" r="2.2" fill="#7FD3E8" />
    </svg>
  );
}

export function CinematicIntro({
  websiteRevealRef,
  onComplete,
  soundEnabled,
  onToggleSound,
}: CinematicIntroProps) {
  const [stage, setStage] = useState<number>(0);
  const [driving, setDriving] = useState(false);
  const [planeActive, setPlaneActive] = useState(false);
  const hasTriggeredRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const exitTimersRef = useRef<number[]>([]);

  const carRef = useRef<HTMLDivElement | null>(null);
  const frontWheelRef = useRef<HTMLImageElement | null>(null);
  const rearWheelRef = useRef<HTMLImageElement | null>(null);
  const streakRef = useRef<HTMLDivElement | null>(null);
  const planeRef = useRef<HTMLDivElement | null>(null);
  const seamRef = useRef<HTMLDivElement | null>(null);
  const cableTopRef = useRef<SVGLineElement | null>(null);
  const cableMidRef = useRef<SVGLineElement | null>(null);
  const cableBotRef = useRef<SVGLineElement | null>(null);
  const cablesWrapRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const timers: number[] = [];
    timers.push(window.setTimeout(() => setStage(1), 220)); // Seamless Horizon Lamp DRL sweeps on
    timers.push(window.setTimeout(() => setStage(2), 950)); // Lower LED headlamps ignite + beams
    timers.push(window.setTimeout(() => setStage(3), 1300)); // Studio overhead reveals Sonata N Line body
    timers.push(window.setTimeout(() => setStage(4), 1950)); // Seamless Hyundai Highway × Rex Media logos + title
    timers.push(window.setTimeout(() => setStage(5), 2550)); // Subtitle reveals

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      exitTimersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleDriveOff = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    // Ensure lamps are lit before launch even if user clicks immediately on load
    setStage((prev) => Math.max(prev, 3));

    if (soundEnabled) {
      automotiveAudio.playIgnitionSweep();
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (websiteRevealRef.current) {
        websiteRevealRef.current.style.transform = 'none';
      }
      onComplete();
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const carEl = carRef.current;
    const carRect = carEl?.getBoundingClientRect();
    const carWidth = carRect ? carRect.width : 700;
    const travelDistancePx = carRect
      ? carRect.right + carRect.width * 0.22 + 120
      : vw * 1.35;
    // Exact photographed front tire radius on 916x441 frame (~95px) for slip-free rolling
    const tireRadiusPx = Math.max(24, carWidth * (95 / 916));

    // Jet geometry matched to viewport width so it feels imposing on desktop & sleek on mobile
    const planeWidth = Math.max(190, Math.min(390, vw * 0.28));
    const towGapPx = Math.max(54, Math.min(130, vw * 0.085));
    const planeHeight = planeWidth * (120 / 380);
    // Start: website sits completely off-screen right (edgeX = vw + towGap + buffer)
    const edgeStart = vw + towGapPx + planeWidth * 0.15;
    // Finish: website locks seamlessly at left=0 (edgeX = 0) while jet clears cleanly off-screen left
    const edgeEnd = -Math.max(40, vw * 0.04);

    setDriving(true);
    setPlaneActive(true);

    // Unified C¹-smooth timeline:
    //   0ms -> 1700ms: 2024 Sonata N Line rolls smoothly off left (slip-free wheels)
    //   900ms -> 3050ms: Executive jet flies right -> left, physically towing the live website into place
    const carDuration = 1700;
    const planeStart = 900;
    const planeDuration = 2150;
    const totalDuration = planeStart + planeDuration;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;

      // 1) Sonata N Line continuous slip-free roll left
      const pCar = Math.max(0, Math.min(1, elapsed / carDuration));
      const carDistFrac = Math.pow(pCar, 2.35);
      const carDistPx = carDistFrac * travelDistancePx;
      const carTx = -carDistPx;
      const wheelAngleDeg = -((carDistPx / tireRadiusPx) * (180 / Math.PI));
      const squatWave = Math.sin(Math.min(1, pCar * 1.4) * Math.PI);
      const pitchDeg = squatWave * -0.42;
      const carTy = squatWave * 1.6;

      if (carRef.current) {
        carRef.current.style.transform = `translate3d(${carTx.toFixed(2)}px, ${carTy.toFixed(2)}px, 0) rotate(${pitchDeg.toFixed(3)}deg)`;
      }
      const wheelTransform = `rotate(${wheelAngleDeg.toFixed(2)}deg) translateZ(0)`;
      if (frontWheelRef.current) {
        frontWheelRef.current.style.transform = wheelTransform;
      }
      if (rearWheelRef.current) {
        rearWheelRef.current.style.transform = wheelTransform;
      }
      if (streakRef.current) {
        const streakOpacity = Math.sin(pCar * Math.PI) * 0.65;
        const streakScaleX = 0.6 + carDistFrac * 1.4;
        const streakTx = -carDistPx * 0.9;
        streakRef.current.style.opacity = streakOpacity.toFixed(3);
        streakRef.current.style.transform = `translate3d(${streakTx.toFixed(1)}px, 0, 0) scaleX(${streakScaleX.toFixed(3)})`;
      }

      // 2) Executive jet flies right -> left towing the live proposal website directly behind it
      if (elapsed >= planeStart) {
        const pJet = Math.max(0, Math.min(1, (elapsed - planeStart) / planeDuration));
        // Smooth ease-out-quart settle so the website arrives briskly and glides gently into place at x=0
        const jetEase = 1 - Math.pow(1 - pJet, 2.6);
        const edgeX = edgeStart + (edgeEnd - edgeStart) * jetEase;
        // Clamp the website itself to never overshoot past x = 0 while the jet continues soaring off left
        const websiteX = Math.max(0, edgeX);

        // Subtle aerodynamic altitude arc + nose pitch
        const floatY = Math.sin(pJet * Math.PI) * -14;
        const nosePitch = Math.sin(pJet * Math.PI * 2) * 1.0;
        const planeTopPx = vh * 0.44 - planeHeight / 2 + floatY;
        const planeLeftPx = edgeX - towGapPx - planeWidth;
        const tailAnchorX = planeLeftPx + planeWidth * 0.89;
        const tailAnchorY = planeTopPx + planeHeight * 0.56;

        // GPU-composited physical tow of the live website container
        if (websiteRevealRef.current) {
          websiteRevealRef.current.style.transform = `translate3d(${websiteX.toFixed(2)}px, 0, 0)`;
        }

        // Move the jet aircraft
        if (planeRef.current) {
          planeRef.current.style.opacity = '1';
          planeRef.current.style.width = `${planeWidth.toFixed(1)}px`;
          planeRef.current.style.transform = `translate3d(${planeLeftPx.toFixed(2)}px, ${planeTopPx.toFixed(2)}px, 0) rotate(${nosePitch.toFixed(3)}deg)`;
        }

        // Subtle illuminated leading edge riding the website's left border
        if (seamRef.current) {
          const seamVisible = websiteX > 1 && websiteX < vw;
          seamRef.current.style.opacity = seamVisible ? '1' : '0';
          seamRef.current.style.transform = `translate3d(${websiteX.toFixed(2)}px, 0, 0)`;
        }

        // Live taut tension cables connecting the jet tail straight to the incoming website edge
        if (cablesWrapRef.current) {
          const showCables = edgeX > -20 && tailAnchorX < vw + 40;
          cablesWrapRef.current.style.opacity = showCables ? '1' : '0';
        }
        if (cableTopRef.current) {
          cableTopRef.current.setAttribute('x1', tailAnchorX.toFixed(1));
          cableTopRef.current.setAttribute('y1', tailAnchorY.toFixed(1));
          cableTopRef.current.setAttribute('x2', websiteX.toFixed(1));
          cableTopRef.current.setAttribute('y2', '0');
        }
        if (cableMidRef.current) {
          cableMidRef.current.setAttribute('x1', tailAnchorX.toFixed(1));
          cableMidRef.current.setAttribute('y1', tailAnchorY.toFixed(1));
          cableMidRef.current.setAttribute('x2', websiteX.toFixed(1));
          cableMidRef.current.setAttribute('y2', tailAnchorY.toFixed(1));
        }
        if (cableBotRef.current) {
          cableBotRef.current.setAttribute('x1', tailAnchorX.toFixed(1));
          cableBotRef.current.setAttribute('y1', tailAnchorY.toFixed(1));
          cableBotRef.current.setAttribute('x2', websiteX.toFixed(1));
          cableBotRef.current.setAttribute('y2', String(vh));
        }
      }

      if (elapsed < totalDuration) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        if (websiteRevealRef.current) {
          websiteRevealRef.current.style.transform = 'none';
        }
        onComplete();
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [onComplete, soundEnabled, websiteRevealRef]);

  const handleSoundClick = () => {
    const next = !soundEnabled;
    onToggleSound();
    if (next) {
      window.setTimeout(() => automotiveAudio.playIgnitionSweep(), 40);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleDriveOff();
      } else if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleDriveOff, onComplete]);

  const flickerActive = stage >= 3 && !driving;

  return (
    <>
      {/* Layer 1 (z-30): Night Runway Intro Stage with 2024 Hyundai Sonata N Line */}
      <div
        data-testid="cinematic-intro"
        data-driving={driving ? 'true' : 'false'}
        data-plane-active={planeActive ? 'true' : 'false'}
        className="no-print fixed inset-0 z-30 flex h-[100dvh] w-full flex-col justify-between overflow-y-auto overflow-x-hidden bg-[#02060D] text-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
        role="region"
        aria-label="Opening sequence"
      >
        {/* Top minimal utility bar */}
        <div
          className={`relative z-20 flex shrink-0 items-center justify-between gap-3 px-4 py-2.5 sm:px-10 sm:py-3.5 transition-opacity duration-500 ${
            driving ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <span className="font-mono-num truncate text-[10px] tracking-[0.18em] text-white/55 sm:text-[11px] sm:tracking-[0.22em]">
            <span>HYUNDAI HIGHWAY</span>
            <span className="hidden sm:inline"> · 2024 SONATA N LINE</span>
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSoundClick}
              className="inline-flex min-h-[40px] items-center gap-2 border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/80 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
              aria-label={soundEnabled ? 'Mute intro sound' : 'Enable intro sound'}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#00AAD2]" aria-hidden="true" />
                  Sound On
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
                  Sound Off
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex min-h-[40px] items-center border border-white/15 px-3.5 py-2 text-xs font-medium text-white/75 transition-colors hover:border-white/40 hover:text-white whitespace-nowrap shrink-0"
            >
              Skip Intro
            </button>
          </div>
        </div>

        {/* Central 2024 Hyundai Sonata N Line Light-Up & Smooth Rolling Showcase */}
        <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-x-clip px-4 py-2 text-center sm:px-6">
          {/* Studio ambient backlight aura behind Sonata N Line */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-[40%] h-[min(420px,55dvh)] -translate-y-1/2 transition-opacity duration-1000 ${
              driving
                ? 'opacity-25'
                : stage >= 3
                  ? 'opacity-100'
                  : stage >= 1
                    ? 'opacity-45'
                    : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(ellipse 58% 46% at 50% 48%, rgba(0, 170, 210, 0.14) 0%, rgba(0, 44, 95, 0.28) 42%, rgba(2, 6, 13, 0) 76%)',
            }}
          />

          {/* Road-surface speed sheen driven directly by rAF physics */}
          <div
            ref={streakRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[56%] h-12 w-[85vw] max-w-[920px] -translate-x-1/2 rounded-full opacity-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(160, 232, 255, 0) 0%, rgba(160, 232, 255, 0.28) 40%, rgba(0, 170, 210, 0.14) 72%, rgba(0, 170, 210, 0) 100%)',
              filter: 'blur(14px)',
              willChange: 'transform, opacity',
            }}
          />

          {/* Clickable 2024 Hyundai Sonata N Line unit — constrained by BOTH viewport width and height */}
          <div
            ref={carRef}
            data-testid="sonata-car-trigger"
            role="button"
            tabIndex={0}
            aria-label="Click the 2024 Hyundai Sonata N Line to drive into the proposal"
            onClick={handleDriveOff}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                handleDriveOff();
              }
            }}
            style={{
              willChange: 'transform',
              backfaceVisibility: 'hidden',
            }}
            className={`group relative w-[min(92vw,740px,calc(43dvh*916/441))] shrink-0 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AAD2] focus-visible:ring-offset-4 focus-visible:ring-offset-[#02060D] ${
              driving
                ? 'cursor-default'
                : 'cursor-pointer transition-transform duration-500 ease-out hover:scale-[1.015]'
            }`}
          >
            {/* Floor reflection & forward headlight wash (flickers smoothly while parked) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-6 left-1/2 h-24 w-[82%] -translate-x-1/2 rounded-full transition-opacity duration-700 ${
                driving
                  ? 'opacity-100'
                  : stage >= 2
                    ? flickerActive
                      ? 'animate-sonata-beam-flicker'
                      : 'opacity-100'
                    : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(ellipse 50% 50% at 32% 45%, rgba(160, 232, 255, 0.24) 0%, rgba(0, 110, 175, 0.13) 45%, rgba(2, 6, 13, 0) 78%)',
                filter: 'blur(12px)',
              }}
            />

            {/* Isolated GPU-composited vehicle + lighting rig layer */}
            <div
              className="relative aspect-[916/441] w-full"
              style={{
                transform: 'translateZ(0)',
                backfaceVisibility: 'hidden',
              }}
            >
              <img
                src={MEDIA_ASSETS.sonataCutout}
                alt="2024 Hyundai Sonata N Line illuminating its Seamless Horizon LED light bar"
                draggable={false}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-contain ${
                  driving
                    ? ''
                    : 'transition-[filter,opacity] duration-[1200ms] ease-out group-hover:brightness-110'
                }`}
                style={{
                  opacity: stage >= 1 || driving ? 1 : 0.08,
                  filter: driving
                    ? 'brightness(1.08) contrast(1.05)'
                    : stage >= 3
                      ? 'brightness(1.04) contrast(1.04)'
                      : stage >= 2
                        ? 'brightness(0.46) contrast(1.08)'
                        : stage >= 1
                          ? 'brightness(0.18) contrast(1.12)'
                          : 'brightness(0.05) contrast(1.1)',
                }}
              />

              {/* Pixel-aligned perspective-squashed real N Line spinning alloy wheels */}
              <SpinningWheel
                wheelRef={frontWheelRef}
                leftPercent={(528 / 916) * 100}
                topPercent={(322 / 441) * 100}
                sizePercentHeight={(152 / 441) * 100}
                scaleX={44.5 / 76}
                tiltDeg={2.5}
                driving={driving}
              />
              <SpinningWheel
                wheelRef={rearWheelRef}
                leftPercent={(859 / 916) * 100}
                topPercent={(262 / 441) * 100}
                sizePercentHeight={(120 / 441) * 100}
                scaleX={29 / 60}
                tiltDeg={2.0}
                driving={driving}
              />

              {/* Sub-pixel calibrated SVG lighting rig matching viewBox="0 0 916 441" */}
              <svg
                viewBox="0 0 916 441"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                style={{ transform: 'translateZ(0)' }}
                aria-hidden="true"
              >
                <defs>
                  <filter
                    id="sonataDrlBloom"
                    filterUnits="userSpaceOnUse"
                    x="-120"
                    y="110"
                    width="680"
                    height="220"
                  >
                    <feGaussianBlur stdDeviation="5.5" result="b1" />
                    <feGaussianBlur stdDeviation="14" in="SourceGraphic" result="b2" />
                    <feMerge>
                      <feMergeNode in="b2" />
                      <feMergeNode in="b1" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter
                    id="sonataPodBloom"
                    filterUnits="userSpaceOnUse"
                    x="-120"
                    y="140"
                    width="680"
                    height="240"
                  >
                    <feGaussianBlur stdDeviation="8" result="p1" />
                    <feGaussianBlur stdDeviation="20" in="SourceGraphic" result="p2" />
                    <feMerge>
                      <feMergeNode in="p2" />
                      <feMergeNode in="p1" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter
                    id="sonataBeamSoftBlur"
                    filterUnits="userSpaceOnUse"
                    x="-360"
                    y="180"
                    width="920"
                    height="360"
                  >
                    <feGaussianBlur stdDeviation="18" />
                  </filter>
                  <linearGradient id="sonataBeamConeLeft" x1="100%" y1="0%" x2="0%" y2="85%">
                    <stop offset="0%" stopColor="#EBFBFF" stopOpacity="0.5" />
                    <stop offset="42%" stopColor="#8FDFF5" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#02060D" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="sonataBeamConeRight" x1="92%" y1="0%" x2="0%" y2="90%">
                    <stop offset="0%" stopColor="#F4FDFF" stopOpacity="0.56" />
                    <stop offset="40%" stopColor="#8FDFF5" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#02060D" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="sonataDrlColor" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#C8F2FF" stopOpacity="0.92" />
                    <stop offset="45%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="100%" stopColor="#D6F5FF" stopOpacity="0.96" />
                  </linearGradient>
                </defs>

                <g
                  filter="url(#sonataBeamSoftBlur)"
                  className={
                    driving
                      ? 'opacity-100'
                      : stage >= 2
                        ? flickerActive
                          ? 'animate-sonata-beam-flicker'
                          : 'opacity-100 transition-opacity duration-500'
                        : 'opacity-0'
                  }
                >
                  <polygon
                    points="32,238 -215,332 -135,440 48,266"
                    fill="url(#sonataBeamConeLeft)"
                    style={{ mixBlendMode: 'screen' }}
                  />
                  <polygon
                    points="382,254 12,405 180,468 408,266"
                    fill="url(#sonataBeamConeRight)"
                    style={{ mixBlendMode: 'screen' }}
                  />
                </g>

                {(stage >= 1 || driving) && (
                  <g
                    filter="url(#sonataDrlBloom)"
                    style={{ mixBlendMode: 'screen' }}
                    className={flickerActive ? 'animate-sonata-drl-flicker' : 'opacity-100'}
                  >
                    <path
                      d="M 28,203 Q 212,216 443,208"
                      stroke="#6CD4F0"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      opacity={driving ? '0.72' : '0.58'}
                      className={driving ? '' : 'animate-sonata-drl'}
                    />
                    <path
                      d="M 28,203 Q 212,216 443,208"
                      stroke="url(#sonataDrlColor)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      className={driving ? '' : 'animate-sonata-drl'}
                    />
                  </g>
                )}

                {(stage >= 2 || driving) && (
                  <g
                    filter="url(#sonataPodBloom)"
                    className={
                      driving
                        ? 'opacity-100'
                        : flickerActive
                          ? 'animate-sonata-lamp-flicker'
                          : 'animate-sonata-headlight'
                    }
                    style={{ mixBlendMode: 'screen' }}
                  >
                    <ellipse cx="382" cy="249" rx="19" ry="5.8" fill="#FFFFFF" />
                    <ellipse cx="399" cy="249" rx="9" ry="4" fill="#B5EEFF" />
                    <ellipse cx="31" cy="236" rx="11" ry="4.8" fill="#FFFFFF" />
                    <ellipse cx="44" cy="238" rx="6" ry="3.2" fill="#B5EEFF" />
                    <ellipse cx="171" cy="190" rx="22" ry="3.5" fill="#D5F4FF" opacity="0.28" />
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Seamless Floating Partnership Lockup + Reveal Copy */}
          <div
            className={`relative z-10 mt-2 flex max-w-3xl shrink-0 flex-col items-center transition-opacity duration-500 sm:mt-3 ${
              driving ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <p
              className={`mb-2.5 font-mono-num text-[11px] tracking-[0.16em] text-[#7FD3E8]/90 transition-opacity duration-700 sm:mb-3 ${
                stage >= 3 ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Click the car to drive into the proposal
            </p>

            <div
              className={`mb-3 flex items-center gap-5 transition-all duration-700 sm:mb-4 ${
                stage >= 4 ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
            >
              <HyundaiLogoLockup size="md" variant="dark" />
              <span className="h-7 w-px bg-white/25" aria-hidden="true" />
              <RexLogoLockup size="md" variant="dark" />
            </div>

            <h1
              className={`font-display text-[clamp(1.75rem,4.2vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white transition-all duration-700 ${
                stage >= 4 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              Drive the Brand Forward.
            </h1>

            <p
              className={`mt-2 max-w-xl text-sm leading-relaxed text-white/78 sm:mt-2.5 sm:text-base transition-all duration-700 ${
                stage >= 5 ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
            >
              A new direction for Hyundai Highway&rsquo;s digital presence.
              <span className="mt-0.5 block text-xs text-[#7FD3E8] sm:text-sm">
                Prepared by Rex Media · Interactive Growth Proposal
              </span>
            </p>
          </div>
        </div>

        {/* Quiet bottom cue */}
        <div
          className={`relative z-20 flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 text-[11px] text-white/50 sm:px-10 sm:py-3 transition-opacity duration-500 ${
            driving ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <span>Authorized 3S Dealership · Main Super Highway, Karachi</span>
          <span className="hidden sm:inline">Click vehicle or press Enter to drive in · Prepared by Rex Media</span>
        </div>
      </div>

      {/* Layer 3 (z-50): Executive Jet + taut tow cables + luminous leading edge unveiling the live website */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        {/* Dynamic tension cables anchored straight from jet tail to incoming website top/mid/bottom */}
        <svg
          ref={cablesWrapRef}
          className="absolute inset-0 h-full w-full opacity-0"
          style={{ willChange: 'opacity' }}
        >
          <defs>
            <linearGradient id="towCableGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E6F8FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00AAD2" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <line
            ref={cableTopRef}
            stroke="url(#towCableGlow)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <line
            ref={cableMidRef}
            stroke="url(#towCableGlow)"
            strokeWidth="1"
            strokeDasharray="6 6"
            opacity="0.55"
          />
          <line
            ref={cableBotRef}
            stroke="url(#towCableGlow)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Crisp luminous vertical seam riding the left border of the towed live website */}
        <div
          ref={seamRef}
          className="absolute top-0 bottom-0 left-0 w-[2px] opacity-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(127, 211, 232, 0.3) 0%, rgba(220, 248, 255, 0.98) 44%, rgba(0, 170, 210, 0.85) 56%, rgba(127, 211, 232, 0.3) 100%)',
            boxShadow: '0 0 28px 6px rgba(0, 170, 210, 0.52), -14px 0 38px rgba(0, 170, 210, 0.25)',
            willChange: 'transform, opacity',
          }}
        />

        {/* Sleek Executive Jet flying right-to-left */}
        <div
          ref={planeRef}
          data-testid="executive-jet"
          className="absolute left-0 top-0 opacity-0"
          style={{
            willChange: 'transform, opacity',
            backfaceVisibility: 'hidden',
          }}
        >
          <ExecutiveJet />
        </div>
      </div>
    </>
  );
}
