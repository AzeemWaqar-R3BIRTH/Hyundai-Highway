import { useState } from 'react';
import { CarFront } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/proposalData';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

/**
 * Renders the exact Hyundai Highway logo as a seamless transparent floating mark.
 * Use variant="dark" on dark backgrounds (white mark) and variant="light" on light backgrounds (navy mark).
 */
export function HyundaiLogoLockup({ className = '', size = 'md', variant = 'dark' }: LogoProps) {
  const heightClass =
    size === 'sm' ? 'h-8 w-auto' : size === 'lg' ? 'h-16 sm:h-20 w-auto' : 'h-12 sm:h-14 w-auto';
  const src = variant === 'light' ? MEDIA_ASSETS.hyundaiLogoNavy : MEDIA_ASSETS.hyundaiLogo;
  return (
    <img
      src={src}
      alt="Hyundai Highway official logo"
      referrerPolicy="no-referrer"
      className={`object-contain shrink-0 select-none ${heightClass} ${className}`}
    />
  );
}

/**
 * Renders the exact Rex Media logo as a seamless transparent floating mark.
 * Use variant="dark" on dark backgrounds (ivory mark) and variant="light" on light backgrounds (teal mark).
 */
export function RexLogoLockup({ className = '', size = 'md', variant = 'dark' }: LogoProps) {
  const heightClass =
    size === 'sm' ? 'h-6 w-auto' : size === 'lg' ? 'h-11 sm:h-13 w-auto' : 'h-8 sm:h-9 w-auto';
  const src = variant === 'light' ? MEDIA_ASSETS.rexLogoDark : MEDIA_ASSETS.rexLogo;
  return (
    <img
      src={src}
      alt="Rex Media official logo"
      referrerPolicy="no-referrer"
      className={`object-contain shrink-0 select-none ${heightClass} ${className}`}
    />
  );
}

interface AutomotiveImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  caption?: string;
  overlayGradient?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Resilient automotive media frame implementing Zero-Broken-Image fallback styling.
 */
export function AutomotiveImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  caption,
  overlayGradient,
  loading = 'eager',
}: AutomotiveImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#071324] ${containerClassName}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#001B3A] via-[#07162A] to-[#002C5F] p-6 text-center text-white/80">
          <CarFront className="h-9 w-9 text-[#00AAD2]" aria-hidden="true" />
          <p className="max-w-xs text-xs font-medium text-white/75">{alt}</p>
        </div>
      )}
      {overlayGradient && (
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${overlayGradient}`} />
      )}
      {caption && (
        <figcaption className="absolute bottom-2.5 left-3 right-3 text-[11px] leading-snug text-white/75 drop-shadow">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
