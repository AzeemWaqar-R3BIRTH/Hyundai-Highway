import { useEffect } from 'react';
import { X, Play, Printer, Volume2, VolumeX } from 'lucide-react';
import { SECTIONS, type SectionMeta } from '../data/proposalData';

interface SectionDrawerProps {
  open: boolean;
  onClose: () => void;
  currentIndex: number;
  onSelectSection: (index: number) => void;
  onReplayIntro: () => void;
  onPrintPdf: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const GROUPS: SectionMeta['chapterGroup'][] = [
  'Context',
  'Production',
  'Verticals & Growth',
  'Investment',
];

export function SectionDrawer({
  open,
  onClose,
  currentIndex,
  onSelectSection,
  onReplayIntro,
  onPrintPdf,
  soundEnabled,
  onToggleSound,
}: SectionDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Proposal navigation menu"
    >
      <div
        className="absolute inset-0 bg-[#02060D]/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative flex h-full w-full max-w-md flex-col bg-[#06111F] text-white shadow-2xl pb-[env(safe-area-inset-bottom)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="font-display text-lg font-semibold tracking-tight text-white">
              Proposal Contents
            </h2>
            <p className="mt-0.5 text-xs text-white/60">
              Jump directly to any section · Hyundai Highway × Rex Media
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Utility Actions */}
        <div className="border-b border-white/10 px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onReplayIntro();
              }}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-white/40 whitespace-nowrap shrink-0"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              Replay Intro
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-white/40 whitespace-nowrap shrink-0"
              aria-label={soundEnabled ? 'Mute sound cues' : 'Enable sound cues'}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#00AAD2]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
              )}
              {soundEnabled ? 'Audio On' : 'Audio Off'}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onPrintPdf();
              }}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-white/40 whitespace-nowrap shrink-0"
            >
              <Printer className="h-3 w-3" aria-hidden="true" />
              Print / PDF
            </button>
          </div>
        </div>

        {/* All Sections List */}
        <nav aria-label="Proposal sections directory" className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {GROUPS.map((group) => {
            const items = SECTIONS.map((s, idx) => ({ ...s, idx })).filter(
              (s) => s.chapterGroup === group
            );
            return (
              <div key={group}>
                <h3 className="mb-2.5 text-xs font-semibold text-[#7FD3E8]">{group}</h3>
                <ul className="divide-y divide-white/8 border-y border-white/8">
                  {items.map((item) => {
                    const isActive = item.idx === currentIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectSection(item.idx);
                            onClose();
                          }}
                          className={`flex w-full min-h-[44px] items-center justify-between gap-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'text-white'
                              : 'text-white/70 hover:text-white'
                          }`}
                        >
                          <div className="flex items-baseline gap-3 min-w-0">
                            <span
                              className={`font-mono-num text-xs shrink-0 ${
                                isActive ? 'text-[#00AAD2] font-semibold' : 'text-white/40'
                              }`}
                            >
                              {item.number}
                            </span>
                            <span className="truncate text-sm font-medium">{item.title}</span>
                          </div>
                          {isActive && (
                            <span className="text-[11px] font-medium text-[#00AAD2] whitespace-nowrap shrink-0">
                              Reading
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>
      </aside>
    </div>
  );
}
