import { useState } from 'react';
import { Film, Check, ArrowRight } from 'lucide-react';
import {
  FUNNEL_STAGES,
  PRODUCTION_STANDARDS,
  REEL_CATEGORIES,
  SMM_WORKFLOW_STEPS,
  type ReelCategory,
} from '../../data/proposalData';

/* SECTION 06 — PROFESSIONAL CONTENT PRODUCTION (12 REELS) */
export function Section06Production() {
  const [selectedPillar, setSelectedPillar] = useState<'All' | ReelCategory['pillar']>('All');
  const [selectedReelId, setSelectedReelId] = useState<number>(1);

  const pillars: Array<'All' | ReelCategory['pillar']> = [
    'All',
    'Sales & Showcase',
    'Trust & People',
    'Service & Parts',
    'Lifestyle & Reach',
  ];

  const filteredReels =
    selectedPillar === 'All'
      ? REEL_CATEGORIES
      : REEL_CATEGORIES.filter((r) => r.pillar === selectedPillar);

  const activeReel =
    REEL_CATEGORIES.find((r) => r.id === selectedReelId) ?? filteredReels[0] ?? REEL_CATEGORIES[0];

  const handleFilterChange = (pillar: 'All' | ReelCategory['pillar']) => {
    setSelectedPillar(pillar);
    const nextList =
      pillar === 'All' ? REEL_CATEGORIES : REEL_CATEGORIES.filter((r) => r.pillar === pillar);
    if (nextList.length > 0 && !nextList.some((r) => r.id === selectedReelId)) {
      setSelectedReelId(nextList[0].id);
    }
  };

  return (
    <section
      id="production"
      data-print-page="06 / 15"
      data-print-theme="dark"
      className="print-section w-full scroll-mt-16 bg-[#040C17] text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
        <div className="p-row-end flex flex-col justify-between gap-5 lg:flex-row lg:items-end print:gap-3">
          <div className="max-w-3xl">
            <p className="font-mono-num text-xs text-[#7FD3E8]">
              06. Professional Content Production
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.2vw,2.85rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white print:text-[2.1rem]">
              12 professional Reels. Every month.
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/75 print:text-xs">
              Not random uploads. Twelve purpose built automotive films engineered across vehicle
              sales, human trust, after sales care, and lifestyle storytelling. Allocation stays
              flexible around monthly inventory, campaigns, and performance data.
            </p>
          </div>
          <div className="p-right font-mono-num text-left lg:text-right shrink-0">
            <span className="block text-3xl font-semibold text-[#00AAD2]">12</span>
            <span className="text-xs text-white/60">Reels / Month · 1 Planned Shoot Day</span>
          </div>
        </div>

        {/* Filter bar */}
        <div className="no-print mt-6 flex flex-wrap gap-1.5 bg-white/6 p-1 border border-white/12 w-fit" role="group" aria-label="Filter reel categories">
          {pillars.map((pillar) => (
            <button
              key={pillar}
              type="button"
              onClick={() => handleFilterChange(pillar)}
              className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedPillar === pillar
                  ? 'bg-[#00AAD2] text-[#020B16] font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {pillar}
            </button>
          ))}
        </div>

        {/* Master-Detail Reel Explorer */}
        <div className="p-grid-12 p-items-start mt-6 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start print:mt-4 print:gap-5">
          <div className="p-col-7 p-grid-2 grid grid-cols-1 gap-px bg-white/12 border border-white/12 sm:grid-cols-2 lg:col-span-7">
            {filteredReels.map((reel) => {
              const active = reel.id === activeReel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setSelectedReelId(reel.id)}
                  className={`p-reel-btn flex min-h-[84px] flex-col justify-between p-4 text-left transition-colors print:min-h-[48px] print:p-2.5 ${
                    active
                      ? 'bg-[#002C5F] text-white'
                      : 'bg-[#071324] text-white/80 hover:bg-[#0D1E36]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={`font-mono-num ${active ? 'text-[#7FD3E8]' : 'text-white/45'}`}>
                      {reel.id < 10 ? `0${reel.id}` : reel.id}
                    </span>
                    <span className={active ? 'text-[#7FD3E8]' : 'text-white/45'}>
                      {reel.pillar}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-sm font-semibold leading-snug text-white print:mt-1 print:text-xs">
                    {reel.title}
                  </h3>
                </button>
              );
            })}
          </div>

          <div className="p-col-5 flex flex-col justify-between border border-white/15 bg-[#071324] p-7 sm:p-8 lg:col-span-5 print:p-5">
            <div>
              <p className="font-mono-num text-xs text-[#00AAD2]">
                Format {activeReel.id < 10 ? `0${activeReel.id}` : activeReel.id} of 12 ·{' '}
                {activeReel.pillar}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white print:text-xl">
                {activeReel.title}
              </h3>
              <div className="mt-4 h-px w-16 bg-[#00AAD2] print:mt-3" />
              <dl className="mt-6 space-y-5 text-sm print:mt-4 print:space-y-3 print:text-xs">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/50">
                    Objective
                  </dt>
                  <dd className="mt-1 leading-relaxed text-white/88">{activeReel.objective}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/50">
                    Visual Treatment
                  </dt>
                  <dd className="mt-1 leading-relaxed text-white/88">{activeReel.format}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/50">
                    Suggested Call to Action
                  </dt>
                  <dd className="mt-1 font-medium text-[#7FD3E8]">{activeReel.cta}</dd>
                </div>
              </dl>
            </div>
            <div className="mt-8 border-t border-white/12 pt-4 font-mono-num text-[11px] text-white/50 print:mt-4 print:pt-3">
              Included in 12 Reel monthly production cadence
            </div>
          </div>
        </div>

        {/* Production Standards Strip */}
        <div className="p-standards-wrap mt-7 border-t border-white/12 pt-5 print:mt-4 print:pt-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#7FD3E8]">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            Cinema Grade Production Standards
          </div>
          <div className="p-grid-5 mt-3 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-5 print:mt-2 print:gap-x-5 print:gap-y-1.5">
            {PRODUCTION_STANDARDS.map((item) => (
              <p key={item} className="text-xs leading-relaxed text-white/70 print:text-[10.5px] print:leading-snug">
                · {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 07 — COMPLETE SOCIAL MEDIA MANAGEMENT */
export function Section08SocialManagement() {
  return (
    <section
      id="social-management"
      data-print-page="07 / 15"
      data-print-theme="light"
      className="print-section w-full scroll-mt-16 bg-[#F4F6F9] text-[#0B1E33]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="p-grid-12 p-items-end grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="p-col-7 lg:col-span-7">
            <p className="font-mono-num text-xs font-medium text-[#002C5F]">
              07. Complete Social Media Management
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#002C5F]">
              End to end execution, not just video delivery.
            </h2>
          </div>
          <div className="p-col-5 lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4A5D72] sm:text-base">
              Rex Media owns the entire agreed content workflow from monthly planning and shoots to
              scheduling, community coordination, and executive review, freeing Hyundai Highway’s
              team to focus on showroom guests and conversions.
            </p>
          </div>
        </div>

        {/* 14-Point Managed Workflow Grid */}
        <div className="p-grid-4 mt-8 grid grid-cols-1 gap-px bg-[#D5DEE8] border border-[#D5DEE8] sm:grid-cols-2 lg:grid-cols-4">
          {SMM_WORKFLOW_STEPS.map((item) => (
            <div key={item.step} className="p-smm-cell bg-white p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-xs font-semibold text-[#002C5F]">
                  {item.step}
                </span>
                <Check className="h-3.5 w-3.5 text-[#002C5F]" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm font-medium leading-snug text-[#0B1E33]">
                {item.label}
              </p>
            </div>
          ))}
          <div className="p-col-2 p-smm-cell bg-[#002C5F] p-5 text-white sm:col-span-2 flex flex-col justify-center">
            <h3 className="font-display text-lg font-semibold">
              Flexible Scope for Stories, Carousels & Statics
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              Additional Stories, static announcements, and educational carousel posts are planned
              alongside the 12 core monthly Reels according to the approved monthly scope and active
              dealership promotions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 08 — PERFORMANCE MARKETING (INTERACTIVE FUNNEL) */
export function Section09Performance() {
  const [activeId, setActiveId] = useState<string>('awareness');
  const stage = FUNNEL_STAGES.find((s) => s.id === activeId) ?? FUNNEL_STAGES[0];

  const widthPercents = ['100%', '84%', '68%', '56%'];

  return (
    <section
      id="performance"
      data-print-page="08 / 15"
      data-print-theme="dark"
      className="print-section w-full scroll-mt-16 bg-[#040C17] text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="font-mono-num text-xs text-[#7FD3E8]">08. Performance Marketing</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
            Turn attention into opportunity.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Organic Reels build brand authority. Structured Meta advertising turns that creative
            library into a repeatable four stage inquiry system, refined through creative testing,
            audience segmentation, and budget optimization.
          </p>
        </div>

        <div className="p-grid-12 p-items-center mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center print:mt-6 print:gap-6">
          {/* Interactive Stepped Funnel Visual */}
          <div className="p-col-5 flex flex-col items-center gap-3 lg:col-span-5 print:gap-2">
            {FUNNEL_STAGES.map((f, idx) => {
              const active = f.id === activeId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveId(f.id)}
                  style={{ ['--funnel-w' as string]: widthPercents[idx] }}
                  className={`p-funnel-btn flex min-h-[76px] w-full sm:w-[var(--funnel-w)] items-center justify-between gap-4 border px-5 py-4 text-left transition-all duration-200 print:min-h-[60px] print:px-4 print:py-2.5 ${
                    active
                      ? 'border-[#00AAD2] bg-[#002C5F] text-white scale-[1.015]'
                      : 'border-white/15 bg-[#0A1829] text-white/75 hover:border-white/35 hover:text-white'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-mono-num text-[11px] text-[#7FD3E8] block print:text-[7pt] print:whitespace-nowrap">
                      {f.stage} · {f.shareLabel}
                    </span>
                    <span className="font-display text-lg font-semibold text-white print:text-base">
                      {f.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${active ? 'text-[#00AAD2]' : 'text-white/35'}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
            <p className="no-print mt-2 text-center text-[11px] text-white/50">
              Select any funnel stage to inspect targeting, formats & campaign tactics.
            </p>
          </div>

          {/* Selected Stage Detail Panel */}
          <div className="p-col-7 border border-white/15 bg-[#071324] p-7 sm:p-10 lg:col-span-7 print:p-6">
            <p className="font-mono-num text-xs text-[#00AAD2]">
              {stage.stage} · {stage.shareLabel}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl print:text-2xl">
              {stage.title} Campaigns
            </h3>
            <p className="mt-3 text-base leading-relaxed text-white/80 print:mt-2 print:text-sm">{stage.goal}</p>

            <div className="p-grid-2 mt-7 grid grid-cols-1 gap-6 border-t border-white/12 pt-6 sm:grid-cols-2 print:mt-4 print:gap-4 print:pt-4">
              <div>
                <h4 className="text-xs font-semibold text-[#7FD3E8]">Core Campaign Tactics</h4>
                <ul className="mt-3 space-y-2 text-sm text-white/80 print:mt-2 print:space-y-1.5 print:text-xs">
                  {stage.tactics.map((t) => (
                    <li key={t}>· {t}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-5 print:space-y-3">
                <div>
                  <h4 className="text-xs font-semibold text-[#7FD3E8]">Audience Segments</h4>
                  <p className="mt-2 text-sm text-white/80 print:mt-1 print:text-xs">{stage.audiences.join(' · ')}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#7FD3E8]">Primary Creative Formats</h4>
                  <p className="mt-2 text-sm text-white/80 print:mt-1 print:text-xs">{stage.formats.join(' · ')}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#7FD3E8]">Commercial Focus</h4>
                  <p className="mt-2 text-sm text-white print:mt-1 print:text-xs">{stage.outcomeFocus}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-xs text-white/50 print:mt-4 print:text-[11px]">
          Performance Disclaimer: Specific lead counts, costs per lead (CPL), test drive bookings,
          and vehicle sales depend on ad spend, market demand, inventory, financing terms, and sales
          follow up, and are never guaranteed.
        </p>
      </div>
    </section>
  );
}
