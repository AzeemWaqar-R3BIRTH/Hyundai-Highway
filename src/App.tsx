import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { SECTIONS } from './data/proposalData';
import {
  clampSectionIndex,
  shouldAutoStartFromSearch,
} from './utils/presentation';
import { automotiveAudio } from './utils/audio';
import { CinematicIntro } from './components/CinematicIntro';
import { TopBar } from './components/TopBar';
import { SectionDrawer } from './components/SectionDrawer';
import { PartnershipModal } from './components/PartnershipModal';
import {
  Section01Cover,
  Section02Understanding,
  Section03Audit,
  Section04Opportunity,
  Section05Vision,
} from './components/sections/FoundationSections';
import {
  Section06Production,
  Section08SocialManagement,
  Section09Performance,
} from './components/sections/ProductionSections';
import {
  Section10Verticals,
  Section13HumanCentric,
} from './components/sections/VerticalsAndCampaigns';
import {
  Section14Roadmap,
  Section15AudienceAmbition,
  Section17WhyRex,
  Section18Scope,
  Section19Partnership,
} from './components/sections/GrowthAndClose';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !shouldAutoStartFromSearch(window.location.search);
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const websiteRevealRef = useRef<HTMLDivElement | null>(null);

  const total = SECTIONS.length;
  const activeMeta = SECTIONS[clampSectionIndex(currentIndex, total)];

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      automotiveAudio.setEnabled(next);
      return next;
    });
  };

  const scrollToSection = (idx: number) => {
    const clamped = clampSectionIndex(idx, total);
    setCurrentIndex(clamped);
    automotiveAudio.playSoftTick();
    const el = document.getElementById(SECTIONS[clamped].id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrintPdf = () => {
    window.setTimeout(() => {
      window.print();
    }, 100);
  };

  // Track Escape to close overlays
  useEffect(() => {
    if (showIntro) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIntro]);

  // Continuous scroll progress & Back-to-Top visibility (rAF-throttled)
  useEffect(() => {
    if (showIntro) return;
    let ticking = false;
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? scrollTop / docHeight : 0;
      setScrollProgress(Math.max(0, Math.min(1, ratio)));
      setShowBackToTop(scrollTop > 640);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [showIntro]);

  // Track currently visible section for TopBar theme + active nav underline
  useEffect(() => {
    if (showIntro) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const foundIdx = SECTIONS.findIndex((s) => s.id === visible[0].target.id);
          if (foundIdx >= 0) {
            setCurrentIndex(foundIdx);
          }
        }
      },
      {
        rootMargin: '-64px 0px -40% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [showIntro]);

  return (
    <>
      {showIntro && (
        <CinematicIntro
          websiteRevealRef={websiteRevealRef}
          onComplete={() => {
            setShowIntro(false);
            setCurrentIndex(0);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />
      )}

      <div
        ref={websiteRevealRef}
        data-testid="proposal-website"
        data-section-index={currentIndex}
        style={
          showIntro
            ? {
                transform: 'translate3d(110vw, 0, 0)',
                willChange: 'transform',
                contain: 'layout style paint',
              }
            : undefined
        }
        className={
          showIntro
            ? 'print-root pointer-events-none fixed inset-0 z-40 flex h-[100dvh] w-full flex-col overflow-hidden bg-[#040C17]'
            : 'print-root min-h-screen w-full flex flex-col bg-[#040C17]'
        }
      >
        <TopBar
          currentSectionIndex={currentIndex}
          scrollProgress={scrollProgress}
          isDarkTheme={activeMeta.theme === 'dark'}
          onNavigate={scrollToSection}
          onOpenMenu={() => setDrawerOpen(true)}
        />

      {/* Full Vertically Scrollable Editorial Website */}
      <main className="print-stack flex-1 w-full">
        <Section01Cover onJumpToScope={() => scrollToSection(13)} />
        <Section02Understanding />
        <Section03Audit />
        <Section04Opportunity />
        <Section05Vision />
        <Section06Production />
        <Section08SocialManagement />
        <Section09Performance />
        <Section10Verticals />
        <Section13HumanCentric />
        <Section14Roadmap />
        <Section15AudienceAmbition />
        <Section17WhyRex />
        <Section18Scope onOpenModal={() => setModalOpen(true)} />
        <Section19Partnership
          onOpenModal={() => setModalOpen(true)}
          onReplayIntro={() => {
            window.scrollTo({ top: 0, behavior: 'auto' });
            setShowIntro(true);
          }}
          onPrintPdf={handlePrintPdf}
        />
      </main>

      {/* Subtle Floating Back-to-Top Action (appears only after scrolling down) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="no-print fixed right-4 bottom-5 z-30 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#002C5F]/95 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-[#00AAD2] hover:text-[#020B16] hover:border-[#00AAD2] sm:right-6 sm:bottom-6 mb-[env(safe-area-inset-bottom)]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      <SectionDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        currentIndex={currentIndex}
        onSelectSection={scrollToSection}
        onReplayIntro={() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setShowIntro(true);
        }}
        onPrintPdf={handlePrintPdf}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

        <PartnershipModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </>
  );
}
