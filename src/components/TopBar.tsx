import { Menu } from 'lucide-react';

interface TopBarProps {
  currentSectionIndex: number;
  scrollProgress: number;
  isDarkTheme: boolean;
  onNavigate: (index: number) => void;
  onOpenMenu: () => void;
}

const PRIMARY_LINKS = [
  { label: 'Overview', index: 1 },
  { label: 'Production', index: 5 },
  { label: 'Funnel', index: 7 },
  { label: 'Roadmap', index: 10 },
  { label: 'Scope', index: 13 },
];

/**
 * Strict 3-Zone Top Bar Contract:
 * [Single-line brand wordmark] — [5 single-line nav links] — [1 primary action]
 */
export function TopBar({
  currentSectionIndex,
  scrollProgress,
  isDarkTheme,
  onNavigate,
  onOpenMenu,
}: TopBarProps) {
  return (
    <header
      className={`no-print sticky top-0 z-40 h-16 w-full shrink-0 border-b transition-colors duration-300 ${
        isDarkTheme
          ? 'border-white/10 bg-[#040C17]/95 text-white backdrop-blur-md'
          : 'border-[#D5DEE8] bg-white/95 text-[#002C5F] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate(0)}
          className={`font-display text-sm font-semibold tracking-[-0.015em] whitespace-nowrap shrink-0 truncate max-w-[68vw] transition-colors duration-300 hover:opacity-80 sm:text-lg ${
            isDarkTheme ? 'text-white' : 'text-[#002C5F]'
          }`}
        >
          Hyundai Highway × Rex Media
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary sections" className="hidden items-center gap-7 lg:flex">
          {PRIMARY_LINKS.map((link) => {
            const active =
              (link.index === 1 && currentSectionIndex >= 1 && currentSectionIndex <= 4) ||
              (link.index === 5 && currentSectionIndex >= 5 && currentSectionIndex <= 6) ||
              (link.index === 7 && currentSectionIndex >= 7 && currentSectionIndex <= 9) ||
              (link.index === 10 && currentSectionIndex >= 10 && currentSectionIndex <= 12) ||
              (link.index === 13 && currentSectionIndex >= 13);
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => onNavigate(link.index)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isDarkTheme
                    ? active
                      ? 'text-white'
                      : 'text-white/65 hover:text-white'
                    : active
                      ? 'text-[#002C5F]'
                      : 'text-[#4A5D72] hover:text-[#002C5F]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[2px] h-[2px] transition-opacity duration-200 ${
                    isDarkTheme ? 'bg-[#00AAD2]' : 'bg-[#002C5F]'
                  } ${active ? 'opacity-100' : 'opacity-0'}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <button
          type="button"
          onClick={onOpenMenu}
          className={`inline-flex min-h-[40px] items-center gap-2 px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:px-4 ${
            isDarkTheme
              ? 'bg-white text-[#002C5F] hover:bg-[#E6F4F9]'
              : 'bg-[#002C5F] text-white hover:bg-[#003E82]'
          }`}
          aria-label="Open proposal navigation menu"
        >
          <Menu className="h-3.5 w-3.5" aria-hidden="true" />
          Sections
        </button>
      </div>

      {/* Continuous Scroll Reading Progress Bar */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] ${
          isDarkTheme ? 'bg-white/5' : 'bg-transparent'
        }`}
      >
        <div
          className="h-full w-full origin-left bg-[#00AAD2] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>
    </header>
  );
}
