import { useState } from 'react';
import { ExternalLink, MapPin, ShieldCheck, Wrench, CarFront, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CLIENT_INFO,
  MEDIA_ASSETS,
  TRANSFORMATION_ROWS,
} from '../../data/proposalData';
import { HyundaiLogoLockup, RexLogoLockup } from '../BrandLockups';

interface CoverProps {
  onJumpToScope: () => void;
}

/* SECTION 01 — COVER */
export function Section01Cover({ onJumpToScope }: CoverProps) {
  return (
    <section
      id="cover"
      className="print-section relative flex min-h-[calc(100svh-64px)] w-full scroll-mt-16 flex-col justify-between overflow-hidden bg-[#040C17] text-white"
    >
      {/* Subtle architectural dark studio grid & ambient horizon glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <div className="absolute right-[4%] top-1/2 h-[420px] w-[620px] -translate-y-1/2 rounded-full bg-[#002C5F]/45 blur-[110px]" />
        <div className="absolute right-[10%] top-[46%] h-[200px] w-[420px] -translate-y-1/2 rounded-full bg-[#00AAD2]/12 blur-[90px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00AAD2]/35 to-transparent" />
      </div>

      {/* Main focal content */}
      <div className="p-grid-12 p-items-center relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="p-col-6 p-cover-copy animate-fade-up lg:col-span-6">
          <div className="mb-8 flex items-center gap-5">
            <HyundaiLogoLockup size="md" variant="dark" />
            <span className="h-8 w-px bg-white/25" aria-hidden="true" />
            <RexLogoLockup size="md" variant="dark" />
          </div>

          <p className="font-mono-num text-xs tracking-[0.14em] text-[#7FD3E8] print:text-[8.5pt] print:leading-snug print:tracking-[0.08em]">
            <span>01. Executive Digital Growth Proposal</span>
            <span className="p-inline hidden sm:inline"> · Hyundai Highway × Rex Media</span>
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.028em] text-white">
            Drive the Brand Forward.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
            A new direction for Hyundai Highway&rsquo;s digital presence, uniting automotive
            cinematography, disciplined brand storytelling, and full funnel performance marketing.
          </p>

          <div className="no-print mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onJumpToScope}
              className="inline-flex min-h-[48px] items-center gap-2 border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#00AAD2] hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              View Monthly Scope
            </button>
          </div>
        </div>

        {/* Authentic 2024 Hyundai Sonata N Line showcase */}
        <div className="p-col-6 relative flex flex-col items-center justify-center lg:col-span-6">
          <div className="p-cover-car relative w-full max-w-[660px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 left-[8%] right-[8%] h-10 rounded-full bg-black/80 blur-xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-[4%] right-[4%] h-px bg-gradient-to-r from-transparent via-[#00AAD2]/50 to-transparent"
            />
            <img
              src={MEDIA_ASSETS.sonataCutout}
              alt="2024 Hyundai Sonata N Line"
              className="relative z-10 w-full h-auto select-none object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.65)]"
              draggable={false}
            />
          </div>
          <p className="mt-4 font-mono-num text-[11px] tracking-[0.16em] text-white/50">
            2024 HYUNDAI SONATA N LINE
          </p>
        </div>
      </div>

      {/* Bottom verified metadata bar */}
      <div className="p-bar relative z-10 border-t border-white/12 bg-[#040C17]/85 backdrop-blur-sm">
        <div className="p-row mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs text-white/70 sm:px-10 lg:px-12 print:gap-8 print:text-[7.5pt]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{CLIENT_INFO.type}</span>
            <span aria-hidden="true">·</span>
            <span>{CLIENT_INFO.shortLocation}</span>
            <span aria-hidden="true">·</span>
            <span>Prepared by Rex Media (Est. 2022)</span>
          </div>
          <span className="text-[11px] text-white/50 print:text-[7.2pt] print:whitespace-nowrap">
            2024 Hyundai Sonata N Line featured · Production shoots use Hyundai Highway fleet
          </span>
        </div>
      </div>
    </section>
  );
}

/* SECTION 02 — UNDERSTANDING HYUNDAI HIGHWAY */
export function Section02Understanding() {
  const [activePillar, setActivePillar] = useState<'sales' | 'service' | 'parts'>('sales');

  const pillars = [
    {
      id: 'sales' as const,
      index: '01',
      title: 'New Vehicle Sales',
      icon: CarFront,
      audience: 'In market SUV, sedan, hybrid, EV & commercial buyers',
      contentFocus: 'Desirability, trim clarity, test drive readiness & delivery proof',
      funnelGoal: 'Qualified inquiries, showroom appointments & booked test drives',
      detail:
        'A vehicle purchase is a considered, high trust investment. Digital communication must move buyers past raw specifications into confidence, pride of ownership, and showroom urgency.',
    },
    {
      id: 'service' as const,
      index: '02',
      title: 'After Sales & Service',
      icon: Wrench,
      audience: 'Existing Hyundai owners across Karachi & M9 corridor',
      contentFocus: 'Preventative maintenance, workshop transparency & advisor credibility',
      funnelGoal: 'Consistent workshop bookings, retention & warranty cycle visits',
      detail:
        'After sales loyalty builds stable recurring revenue. Buyers who trust Hyundai Highway’s technicians and bay standards return for scheduled care and recommend the dealership.',
    },
    {
      id: 'parts' as const,
      index: '03',
      title: 'Genuine Spare Parts',
      icon: ShieldCheck,
      audience: 'Retail Hyundai owners, fleet operators & independent workshops',
      contentFocus: 'Authenticity verification, wear education & availability updates',
      funnelGoal: 'Direct Parts Desk inquiries & long term brand protection',
      detail:
        'Counterfeit parts erode vehicle safety and owner satisfaction. Clear visual education positions Hyundai Highway’s Parts Desk as the trusted source for genuine engineering.',
    },
  ];

  const current = pillars.find((p) => p.id === activePillar) ?? pillars[0];

  return (
    <section
      id="understanding"
      data-print-page="02 / 15"
      data-print-theme="light"
      className="print-section w-full scroll-mt-16 bg-white text-[#0B1E33]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="p-grid-12 p-items-end grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="p-col-7 lg:col-span-7">
            <p className="font-mono-num text-xs font-medium text-[#002C5F]">
              02. Understanding Hyundai Highway
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#002C5F] print:mt-1.5 print:text-[2.2rem]">
              Three distinct business verticals. One dealership ecosystem.
            </h2>
          </div>
          <div className="p-col-5 lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4A5D72] sm:text-base print:text-xs">
              As an authorized Hyundai Mega 3S dealership, Hyundai Highway serves buyers at every
              stage of ownership. Each vertical requires a separate audience strategy, creative
              format, and advertising funnel, never one generic message.
            </p>
          </div>
        </div>

        {/* Dealership Fact Line (unboxed metadata) */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#D5DEE8] py-4 text-xs text-[#3A4B5E] print:mt-4 print:py-2.5">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#002C5F]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {CLIENT_INFO.location}
          </span>
          <a
            href={CLIENT_INFO.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#002C5F] underline decoration-[#CBD5E1] underline-offset-4 hover:decoration-[#002C5F]"
          >
            {CLIENT_INFO.websiteLabel}
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={CLIENT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#002C5F] underline decoration-[#CBD5E1] underline-offset-4 hover:decoration-[#002C5F]"
          >
            {CLIENT_INFO.instagram}
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive 3-Pillar Explorer */}
        <div className="p-grid-12 p-items-stretch p-gap-top mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch print:mt-5 print:gap-5">
          <div className="p-col-5 flex flex-col divide-y divide-[#D5DEE8] border-y border-[#D5DEE8] lg:col-span-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              const active = pillar.id === activePillar;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(pillar.id)}
                  className={`flex flex-1 items-start gap-4 px-5 py-6 text-left transition-colors print:px-4 print:py-4 ${
                    active ? 'bg-[#002C5F] text-white' : 'bg-white text-[#0B1E33] hover:bg-[#F4F6F9]'
                  }`}
                >
                  <span
                    className={`font-mono-num mt-0.5 text-xs font-semibold ${
                      active ? 'text-[#7FD3E8]' : 'text-[#5A6B7D]'
                    }`}
                  >
                    {pillar.index}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${active ? 'text-[#00AAD2]' : 'text-[#002C5F]'}`}
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-lg font-semibold tracking-tight">
                        {pillar.title}
                      </h3>
                    </div>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        active ? 'text-white/75' : 'text-[#5A6B7D]'
                      }`}
                    >
                      {pillar.audience}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-col-7 flex flex-col justify-between bg-[#F4F6F9] p-7 sm:p-10 lg:col-span-7 border border-[#D5DEE8] print:p-6">
            <div>
              <p className="font-mono-num text-xs text-[#002C5F]">
                Vertical {current.index} · Strategic Focus
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#002C5F] sm:text-3xl print:text-2xl">
                {current.title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3A4B5E] print:mt-3 print:text-sm">
                {current.detail}
              </p>

              <dl className="p-grid-2 mt-8 grid grid-cols-1 gap-6 border-t border-[#D5DEE8] pt-6 sm:grid-cols-2 print:mt-5 print:gap-4 print:pt-4">
                <div>
                  <dt className="text-xs font-semibold text-[#002C5F]">Content Direction</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#4A5D72] print:text-xs">
                    {current.contentFocus}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#002C5F]">Primary Funnel Outcome</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#4A5D72] print:text-xs">
                    {current.funnelGoal}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-[#D5DEE8] pt-5 print:mt-5 print:pt-3">
              <p className="text-xs font-medium text-[#5A6B7D]">
                Official Lineup Referenced:{' '}
                <span className="text-[#0B1E33]">
                  {CLIENT_INFO.vehiclePortfolio.join(' · ')}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 03 — EXISTING DIGITAL PRESENCE */
export function Section03Audit() {
  return (
    <section
      id="audit"
      data-print-page="03 / 15"
      data-print-theme="light"
      className="print-section w-full scroll-mt-16 bg-[#F4F6F9] text-[#0B1E33]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="max-w-3xl">
          <p className="font-mono-num text-xs font-medium text-[#002C5F]">
            03. Existing Digital Presence
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#002C5F] print:mt-1.5 print:text-[2.1rem]">
            A solid publishing foundation ready for strategic elevation.
          </h2>
        </div>

        {/* Respectful executive thesis */}
        <blockquote className="mt-8 max-w-4xl border-y border-[#CBD5E1] py-7 font-display text-xl font-medium leading-snug text-[#0B1E33] sm:text-2xl print:mt-4 print:py-4 print:text-lg">
          &ldquo;Hyundai Highway has already established a consistent social media presence. Our
          opportunity is to take this foundation forward through a more structured, premium and
          performance driven digital strategy.&rdquo;
        </blockquote>

        {/* Verified preliminary observations (NO fake follower/engagement numbers) */}
        <div className="p-grid-3 p-audit-row mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 print:mt-5 print:gap-5">
          <div className="bg-white p-7 border border-[#D5DEE8] print:p-5">
            <p className="font-mono-num text-4xl font-semibold tracking-tight text-[#002C5F] print:text-3xl">
              ~778
            </p>
            <h3 className="mt-2 font-display text-base font-semibold text-[#0B1E33]">
              Published Instagram Posts
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5D72] print:text-xs">
              Preliminary count indicating an active history of dealership updates, model highlights,
              and promotional communications on @hyundai.highway.
            </p>
          </div>

          <div className="bg-white p-7 border border-[#D5DEE8] print:p-5">
            <p className="font-mono-num text-4xl font-semibold tracking-tight text-[#002C5F] print:text-3xl">
              ~2 Yrs
            </p>
            <h3 className="mt-2 font-display text-base font-semibold text-[#0B1E33]">
              Active Presence Window
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5D72] print:text-xs">
              Two years of accumulated brand visibility provides organic history worth protecting
              while introducing higher production discipline.
            </p>
          </div>

          <div className="bg-[#002C5F] p-7 text-white print:p-5">
            <p className="font-mono-num text-xs text-[#7FD3E8]">Primary Strategic Gap</p>
            <h3 className="mt-2 font-display text-xl font-semibold leading-snug print:text-lg">
              Publishing Content vs. Building a Recognizable Brand
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80 print:mt-2 print:text-xs">
              Regular posting keeps a feed alive. Consistent automotive cinematography, creative
              hooks, and structured ad funnels turn that feed into a commercial growth engine.
            </p>
          </div>
        </div>

        {/* Preliminary observation breakdown */}
        <div className="p-grid-2 p-audit-row mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 print:mt-5 print:gap-5">
          <div className="border-t border-[#CBD5E1] pt-5 print:pt-3">
            <h3 className="font-display text-sm font-semibold text-[#002C5F]">
              Observed Strengths Worth Protecting
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#3A4B5E] print:mt-2 print:space-y-1 print:text-xs">
              <li>· Established organic content archive and active posting discipline.</li>
              <li>· Recognized Hyundai authorized 3S dealership identity and M9 location.</li>
              <li>· Existing promotional momentum across showroom updates and vehicle lineup.</li>
            </ul>
          </div>
          <div className="border-t border-[#CBD5E1] pt-5 print:pt-3">
            <h3 className="font-display text-sm font-semibold text-[#002C5F]">
              Opportunities Identified for Improvement
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#3A4B5E] print:mt-2 print:space-y-1 print:text-xs">
              <li>· Elevate video production standards, camera lighting, and color consistency.</li>
              <li>· Transition from ad hoc uploads into planned storytelling pillars.</li>
              <li>· Connect organic Reels directly to paid Meta conversion funnels.</li>
            </ul>
          </div>
        </div>

        <p className="mt-8 text-xs text-[#5A6B7D] print:mt-4 print:text-[11px]">
          Note: The figures above are preliminary observations provided for proposal framing, not
          independently verified analytics. Baseline follower counts, reach, and engagement metrics
          will be captured directly from Meta Business Suite during Phase 1 onboarding.
        </p>
      </div>
    </section>
  );
}

/* SECTION 04 — THE OPPORTUNITY (BEFORE / AFTER) */
export function Section04Opportunity() {
  const [focus, setFocus] = useState<'both' | 'from' | 'to'>('both');

  return (
    <section
      id="opportunity"
      data-print-page="04 / 15"
      data-print-theme="dark"
      className="print-section w-full scroll-mt-16 bg-[#040C17] text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 sm:px-10 lg:px-12 lg:py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end print:gap-3">
          <div className="max-w-2xl">
            <p className="font-mono-num text-xs text-[#7FD3E8]">04. The Opportunity</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white print:mt-1.5 print:text-[2.1rem]">
              From routine uploads to an automotive brand system.
            </h2>
          </div>

          <div
            className="no-print inline-flex max-w-full overflow-x-auto self-start bg-white/8 p-1 border border-white/12"
            role="group"
            aria-label="Comparison view filter"
          >
            {[
              { id: 'both' as const, label: 'Compare Side by Side' },
              { id: 'from' as const, label: 'Current State' },
              { id: 'to' as const, label: 'Proposed Direction' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFocus(tab.id)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  focus === tab.id
                    ? 'bg-[#00AAD2] text-[#020B16] font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Before vs After Transformation Table */}
        <div className="mt-10 divide-y divide-white/12 border-y border-white/12 print:mt-4">
          {TRANSFORMATION_ROWS.map((row) => (
            <div
              key={row.dimension}
              className={`p-grid-12 p-items-start p-opp-row grid grid-cols-1 gap-4 py-6 lg:items-start print:py-2.5 ${
                focus === 'both' ? 'lg:grid-cols-12 lg:gap-8' : 'lg:grid-cols-12 lg:gap-8'
              }`}
            >
              <div className="p-col-3 lg:col-span-3">
                <h3 className="font-display text-base font-semibold text-white print:text-sm">
                  {row.dimension}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#7FD3E8] print:text-[11px]">
                  {row.businessImpact}
                </p>
              </div>

              {(focus === 'both' || focus === 'from') && (
                <div className={focus === 'both' ? 'p-col-4 lg:col-span-4' : 'p-col-9 lg:col-span-9'}>
                  <span className="font-mono-num text-[11px] text-white/45">FROM</span>
                  <p className="mt-1 text-sm leading-relaxed text-white/62 print:text-xs">{row.from}</p>
                </div>
              )}

              {(focus === 'both' || focus === 'to') && (
                <div className={focus === 'both' ? 'p-col-5 lg:col-span-5' : 'p-col-9 lg:col-span-9'}>
                  <span className="font-mono-num text-[11px] text-[#00AAD2]">TO</span>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-white print:text-xs">
                    {row.to}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-white/50 print:mt-3 print:text-[11px]">
          Transformation matrix reflects qualitative strategic direction; historical performance
          metrics are intentionally omitted pending official analytics access.
        </p>
      </div>
    </section>
  );
}

/* SECTION 05 — THE REX MEDIA VISION */
const VISION_OUTCOMES = [
  { step: '01', name: 'Brand Awareness', desc: 'Reach high value Karachi audiences consistently across key corridors.' },
  { step: '02', name: 'Brand Perception', desc: 'Match digital craft with Hyundai’s global design and engineering standard.' },
  { step: '03', name: 'Product Consideration', desc: 'Help buyers clearly understand hybrid, EV, safety, and variant advantages.' },
  { step: '04', name: 'Audience Engagement', desc: 'Earn saves, shares, and meaningful conversations instead of passive scrolling.' },
  { step: '05', name: 'Qualified Lead Generation', desc: 'Route real buyer intent through structured WhatsApp and Meta lead forms.' },
  { step: '06', name: 'Test Drive Bookings', desc: 'Convert online interest into confirmed behind the wheel experiences.' },
  { step: '07', name: 'Showroom Visits', desc: 'Position Main Super Highway (M9) as a welcoming destination worth visiting.' },
  { step: '08', name: 'After Sales Retention', desc: 'Keep owners returning for authorized maintenance and genuine Hyundai parts.' },
];

export function Section05Vision() {
  const [selectedStep, setSelectedStep] = useState<string>('01');
  const activeIdx = Math.max(
    0,
    VISION_OUTCOMES.findIndex((o) => o.step === selectedStep)
  );
  const activeOutcome = VISION_OUTCOMES[activeIdx] ?? VISION_OUTCOMES[0];

  const handlePrev = () => {
    const nextIdx = activeIdx === 0 ? VISION_OUTCOMES.length - 1 : activeIdx - 1;
    setSelectedStep(VISION_OUTCOMES[nextIdx].step);
  };

  const handleNext = () => {
    const nextIdx = activeIdx === VISION_OUTCOMES.length - 1 ? 0 : activeIdx + 1;
    setSelectedStep(VISION_OUTCOMES[nextIdx].step);
  };

  return (
    <section
      id="vision"
      data-print-page="05 / 15"
      data-print-theme="light"
      className="print-section w-full scroll-mt-16 bg-white text-[#0B1E33]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="p-grid-12 p-items-center grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center print:gap-6">
          <div className="p-col-5 lg:col-span-5">
            <p className="font-mono-num text-xs font-medium text-[#002C5F]">
              05. Digital Growth Ecosystem
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#002C5F] print:text-[2.25rem]">
              More than social media management.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4A5D72] sm:text-base print:text-sm">
              We are proposing a complete digital growth ecosystem for Hyundai Highway, where every
              Reel, photograph, caption, and paid campaign serves a defined commercial job inside
              the customer journey.
            </p>
            <p className="no-print mt-5 text-xs font-medium text-[#5A6B7D]">
              Use the arrow buttons or select any stage below to step through all eight outcomes.
            </p>
          </div>

          <div className="p-col-7 lg:col-span-7">
            <div className="p-vision-stage relative flex min-h-[290px] w-full flex-col justify-between overflow-hidden border border-[#002C5F]/20 bg-[#040C17] p-7 text-white sm:p-9 print:min-h-[210px] print:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#00AAD2]/18 blur-3xl"
              />

              <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/12 pb-4 print:pb-3">
                <span className="font-mono-num text-[11px] tracking-[0.14em] text-[#7FD3E8]">
                  DIGITAL GROWTH ECOSYSTEM
                </span>
                <span className="font-mono-num text-[11px] text-white/60">
                  STAGE {activeOutcome.step} / 08
                </span>
              </div>

              <div className="relative z-10 my-auto py-6 print:py-3">
                <p className="font-mono-num text-5xl font-semibold tracking-tight text-[#00AAD2] sm:text-6xl print:text-5xl">
                  {activeOutcome.step}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl print:text-2xl">
                  {activeOutcome.name}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base print:text-xs">
                  {activeOutcome.desc}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-4">
                <div className="flex-1 min-w-[180px] space-y-2.5">
                  <div className="grid grid-cols-8 gap-1.5" aria-hidden="true">
                    {VISION_OUTCOMES.map((item) => {
                      const isActive = item.step === selectedStep;
                      const isPast = Number(item.step) <= Number(selectedStep);
                      return (
                        <div
                          key={item.step}
                          className={`h-1.5 transition-colors duration-300 ${
                            isActive
                              ? 'bg-[#00AAD2]'
                              : isPast
                                ? 'bg-[#002C5F]'
                                : 'bg-white/15'
                          }`}
                        />
                      );
                    })}
                  </div>
                  <p className="font-mono-num text-[10px] tracking-[0.12em] text-white/50">
                    AWARENESS → CONSIDERATION → LEAD CAPTURE → RETENTION
                  </p>
                </div>

                {/* Prev / Next arrowed controls */}
                <div className="no-print flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous digital growth ecosystem stage"
                    className="inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-white/5 text-white transition-colors hover:border-[#00AAD2] hover:bg-[#00AAD2] hover:text-[#020B16]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next digital growth ecosystem stage"
                    className="inline-flex h-11 w-11 items-center justify-center border border-[#00AAD2] bg-[#00AAD2] text-[#020B16] transition-colors hover:bg-[#32C5E8] hover:border-[#32C5E8]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 8 Connected Ecosystem Nodes */}
        <div className="p-grid-4 p-vision-nodes mt-12 grid grid-cols-1 gap-px bg-[#D5DEE8] border border-[#D5DEE8] sm:grid-cols-2 lg:grid-cols-4 print:mt-5">
          {VISION_OUTCOMES.map((item) => {
            const active = item.step === selectedStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setSelectedStep(item.step)}
                className={`group flex flex-col justify-between p-6 text-left transition-colors print:p-4 ${
                  active ? 'bg-[#002C5F] text-white' : 'bg-white text-[#0B1E33] hover:bg-[#F4F6F9]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-num text-xs font-semibold ${
                      active ? 'text-[#7FD3E8]' : 'text-[#5A6B7D]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      active ? 'text-[#00AAD2]' : 'text-[#94A3B8]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-5 print:mt-3">
                  <h3 className="font-display text-base font-semibold leading-snug">{item.name}</h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      active ? 'text-white/75' : 'text-[#5A6B7D]'
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
