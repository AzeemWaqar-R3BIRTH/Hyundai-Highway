import { useState } from 'react';
import {
  ArrowRight,
  Mail,
  Phone,
  MessageSquare,
  Globe,
  RotateCcw,
  Printer,
  Instagram,
} from 'lucide-react';
import {
  AGENCY_INFO,
  MONTHLY_RETAINER,
  MONTHLY_SCOPE_ROWS,
  REX_STRENGTHS,
  ROADMAP_PHASES,
} from '../../data/proposalData';
import { computeGrowthCurve } from '../../utils/presentation';
import { HyundaiLogoLockup, RexLogoLockup } from '../BrandLockups';
import { ScratchRevealRetainer } from '../ScratchRevealRetainer';

/* SECTION 11 — 24-MONTH GROWTH ROADMAP */
export function Section14Roadmap() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const activePhase = ROADMAP_PHASES[phaseIdx];

  return (
    <section
      id="roadmap"
      data-print-page="11 / 15"
      data-print-theme="dark"
      className="print-section w-full scroll-mt-16 bg-[#040C17] text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="font-mono-num text-xs text-[#7FD3E8]">11. 24-Month Growth Roadmap</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
            Structured execution across four disciplined phases.
          </h2>
        </div>

        {/* Interactive Phase Selector Timeline */}
        <div className="p-grid-4 mt-10 grid grid-cols-1 gap-px bg-white/15 border border-white/15 sm:grid-cols-2 lg:grid-cols-4 print:mt-6">
          {ROADMAP_PHASES.map((phase, idx) => {
            const active = idx === phaseIdx;
            const passed = idx <= phaseIdx;
            return (
              <button
                key={phase.phase}
                type="button"
                onClick={() => setPhaseIdx(idx)}
                className={`p-phase-card relative p-6 text-left transition-colors print:p-4 ${
                  active ? 'bg-[#002C5F] text-white' : 'bg-[#071324] text-white/75 hover:bg-[#0D1E36]'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[3px] transition-colors ${
                    passed ? 'bg-[#00AAD2]' : 'bg-white/10'
                  }`}
                />
                <span className="font-mono-num text-[11px] text-[#7FD3E8] block">
                  {phase.phase} · {phase.timeline}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-white print:text-lg">
                  {phase.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/68">{phase.deliverableFocus}</p>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Panel */}
        <div className="p-grid-12 p-phase-detail mt-8 grid grid-cols-1 gap-8 border border-white/15 bg-[#071324] p-7 sm:p-10 lg:grid-cols-12 print:mt-5 print:gap-6 print:p-6">
          <div className="p-col-5 lg:col-span-5">
            <p className="font-mono-num text-xs text-[#00AAD2]">
              {activePhase.phase} · {activePhase.timeline}
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-white print:text-2xl">
              {activePhase.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-white/80 print:mt-3 print:text-sm">{activePhase.summary}</p>
            <div className="mt-6 border-t border-white/12 pt-4 print:mt-4 print:pt-3">
              <p className="text-xs text-white/55">Primary Phase Focus</p>
              <p className="mt-1 text-sm font-semibold text-[#7FD3E8]">
                {activePhase.deliverableFocus}
              </p>
            </div>
          </div>

          <div className="p-col-7 p-border-l lg:col-span-7 border-t border-white/12 pt-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0 print:pl-7">
            <h4 className="text-xs font-semibold text-[#7FD3E8]">Key Milestones</h4>
            <ul className="mt-4 divide-y divide-white/10 print:mt-2">
              {activePhase.milestones.map((m, i) => (
                <li key={m} className="flex items-baseline gap-4 py-3 text-sm text-white/88 print:py-2 print:text-xs">
                  <span className="font-mono-num text-xs text-[#00AAD2] shrink-0">
                    0{i + 1}
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 12 — AUDIENCE GROWTH AMBITION */
export function Section15AudienceAmbition() {
  const [scenario, setScenario] = useState<'ambition' | 'conservative'>('ambition');
  const points = computeGrowthCurve(2000, 15000, 20000);

  const width = 640;
  const height = 240;
  const padX = 48;
  const padY = 24;
  const maxVal = 22000;

  const toX = (idx: number) => padX + (idx / (points.length - 1)) * (width - padX * 2);
  const toY = (val: number) => height - padY - (val / maxVal) * (height - padY * 2);

  const targetPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p.target)}`)
    .join(' ');
  const consPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(p.conservative)}`)
    .join(' ');

  const levers = [
    'Consistent organic automotive Reels',
    'High-craft editorial storytelling',
    'Paid local audience acquisition',
    'Active community engagement',
    'Structured monthly brand campaigns',
    'Ongoing creative optimization',
  ];

  return (
    <section
      id="audience-ambition"
      data-print-page="12 / 15"
      data-print-theme="light"
      className="print-section w-full scroll-mt-16 bg-white text-[#0B1E33]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="p-grid-12 p-items-center grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="p-col-5 lg:col-span-5">
            <p className="font-mono-num text-xs font-medium text-[#002C5F]">
              12. Audience Growth Ambition
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#002C5F]">
              Building towards 20,000+ followers.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A5D72] sm:text-base">
              We propose a strategic 24-month ambition of{' '}
              <span className="font-semibold text-[#002C5F]">15,000–20,000+ Instagram followers</span>{' '}
              focused on relevant Karachi buyers and owners—never inflated vanity counts.
            </p>

            <div className="mt-6 border border-[#D5DEE8] bg-[#F4F6F9] p-5">
              <p className="text-xs font-semibold text-[#002C5F]">Strategic Growth Levers</p>
              <ul className="mt-3 grid grid-cols-1 gap-1.5 text-sm text-[#3A4B5E]">
                {levers.map((l) => (
                  <li key={l}>· {l}</li>
                ))}
              </ul>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#5A6B7D]">
              Important: This is a strategic ambition, not a guaranteed outcome. Actual growth
              depends on verified baseline followers, media investment, audience response, content
              performance, and broader market conditions.
            </p>
          </div>

          {/* Illustrative Trajectory Chart */}
          <div className="p-col-7 border border-[#D5DEE8] bg-[#F4F6F9] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#002C5F]">
                  Illustrative 24-Month Growth Horizon
                </h3>
                <p className="text-xs text-[#5A6B7D]">
                  Conceptual curve assuming illustrative starting point — replace with verified baseline in Phase 1
                </p>
              </div>
              <div className="no-print inline-flex bg-white p-1 border border-[#D5DEE8]" role="group" aria-label="Growth ambition view">
                <button
                  type="button"
                  onClick={() => setScenario('ambition')}
                  className={`min-h-[34px] px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                    scenario === 'ambition'
                      ? 'bg-[#002C5F] text-white'
                      : 'text-[#4A5D72] hover:text-[#002C5F]'
                  }`}
                >
                  20k+ Ambition
                </button>
                <button
                  type="button"
                  onClick={() => setScenario('conservative')}
                  className={`min-h-[34px] px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 ${
                    scenario === 'conservative'
                      ? 'bg-[#002C5F] text-white'
                      : 'text-[#4A5D72] hover:text-[#002C5F]'
                  }`}
                >
                  15k Floor
                </button>
              </div>
            </div>

            <div className="mt-6 w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="p-chart-svg w-full h-auto min-w-[420px]"
                role="img"
                aria-label="Illustrative 24-month Instagram audience growth horizon chart from baseline to 15,000-20,000 followers"
              >
                {[5000, 10000, 15000, 20000].map((tick) => (
                  <g key={tick}>
                    <line
                      x1={padX}
                      x2={width - padX}
                      y1={toY(tick)}
                      y2={toY(tick)}
                      stroke="#CBD5E1"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={padX - 8}
                      y={toY(tick) + 4}
                      textAnchor="end"
                      fill="#5A6B7D"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {tick / 1000}k
                    </text>
                  </g>
                ))}

                {/* Conservative line */}
                <path
                  d={consPath}
                  fill="none"
                  stroke={scenario === 'conservative' ? '#002C5F' : '#94A3B8'}
                  strokeWidth={scenario === 'conservative' ? 3 : 2}
                  strokeDasharray={scenario === 'conservative' ? 'none' : '5 4'}
                />

                {/* Target ambition line */}
                <path
                  d={targetPath}
                  fill="none"
                  stroke={scenario === 'ambition' ? '#00AAD2' : '#CBD5E1'}
                  strokeWidth={scenario === 'ambition' ? 3 : 2}
                />

                {points.map((pt, i) => {
                  const val = scenario === 'ambition' ? pt.target : pt.conservative;
                  return (
                    <g key={pt.label}>
                      <circle
                        cx={toX(i)}
                        cy={toY(val)}
                        r={i === points.length - 1 ? 5 : 3.5}
                        fill={scenario === 'ambition' ? '#002C5F' : '#00AAD2'}
                      />
                      <text
                        x={toX(i)}
                        y={height - 6}
                        textAnchor="middle"
                        fill="#4A5D72"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#D5DEE8] pt-4 text-xs text-[#4A5D72]">
              <span className="inline-flex flex-wrap items-baseline gap-x-1.5">
                <span>Highlighted Target:</span>
                <strong className="font-mono-num text-[#002C5F]">
                  {scenario === 'ambition' ? '20,000+ followers (Month 24)' : '15,000 followers (Month 24)'}
                </strong>
              </span>
              <span className="font-mono-num text-[11px] text-[#5A6B7D]">
                Illustrative Horizon Only
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 13 — WHY REX MEDIA */
export function Section17WhyRex() {
  return (
    <section
      id="why-rex"
      data-print-page="13 / 15"
      data-print-theme="dark"
      className="print-section w-full scroll-mt-16 bg-[#040C17] text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="p-grid-12 p-items-end grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="p-col-8 lg:col-span-8">
            <p className="font-mono-num text-xs text-[#7FD3E8]">
              13. Why Rex Media · Established {AGENCY_INFO.established}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              &ldquo;{AGENCY_INFO.positioning}&rdquo;
            </h2>
          </div>
          <div className="p-col-4 p-justify-end flex lg:justify-end lg:col-span-4">
            <RexLogoLockup size="lg" variant="dark" />
          </div>
        </div>

        <div className="p-grid-4 mt-12 grid grid-cols-1 gap-px bg-white/12 border border-white/12 sm:grid-cols-2 lg:grid-cols-4 print:mt-7">
          {REX_STRENGTHS.map((item) => (
            <div key={item.number} className="p-strength-card bg-[#071324] p-6 print:p-5">
              <span className="font-mono-num text-xs text-[#00AAD2]">{item.number}</span>
              <h3 className="mt-3 font-display text-base font-semibold text-white print:mt-2">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/70">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-row mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/60 print:mt-5 print:pt-4">
          <span>Full-service creative & digital growth agency · Strategy · Production · Performance</span>
          <a
            href={AGENCY_INFO.website}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#7FD3E8] underline underline-offset-4 hover:text-white"
          >
            {AGENCY_INFO.websiteLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

/* SECTION 14 — MONTHLY RETAINER & SCOPE */
export function Section18Scope({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section
      id="scope"
      data-print-page="14 / 15"
      data-print-theme="light"
      className="print-section w-full scroll-mt-16 bg-white text-[#0B1E33]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="font-mono-num text-xs font-medium text-[#002C5F]">
            14. Monthly Retainer & Scope
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#002C5F] print:mt-1.5 print:text-[2.1rem]">
            One complete monthly package. Clear deliverables.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A5D72] print:mt-1.5 print:text-xs">
            All listed services below are delivered together as a unified monthly partnership—no
            itemized splits or piecemeal billing.
          </p>
        </div>

        <div className="p-grid-12 p-items-start mt-9 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start print:mt-5 print:gap-6">
          {/* Included Services List (no individual prices or shares) */}
          <div className="p-col-7 overflow-x-auto border border-[#D5DEE8] lg:col-span-7">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#002C5F] text-white text-xs font-semibold">
                  <th className="py-3.5 px-5 print:py-2 print:px-3.5">Services Included in Package</th>
                  <th className="py-3.5 px-5 whitespace-nowrap print:py-2 print:px-3.5">Delivery</th>
                  <th className="p-cell hidden py-3.5 px-5 sm:table-cell print:py-2 print:px-3.5">Scope Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5DEE8] text-sm print:text-xs">
                {MONTHLY_SCOPE_ROWS.map((row) => (
                  <tr key={row.deliverable} className="hover:bg-[#F4F6F9]">
                    <td className="py-3.5 px-5 font-medium text-[#0B1E33] print:py-2 print:px-3.5">{row.deliverable}</td>
                    <td className="py-3.5 px-5 font-mono-num text-xs font-semibold text-[#002C5F] whitespace-nowrap print:py-2 print:px-3.5">
                      {row.scope}
                    </td>
                    <td className="p-cell hidden py-3.5 px-5 text-xs text-[#5A6B7D] sm:table-cell print:py-2 print:px-3.5">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Scratch-to-Reveal Monthly Retainer & Exclusions */}
          <div className="p-col-5 space-y-6 lg:col-span-5">
            <div className="p-retainer-box bg-[#002C5F] p-6 text-white sm:p-7">
              <p className="font-mono-num text-xs tracking-[0.12em] text-[#7FD3E8] mb-4">
                COMMERCIAL INVESTMENT
              </p>

              <ScratchRevealRetainer
                amountLabel={MONTHLY_RETAINER.amount}
                periodLabel={MONTHLY_RETAINER.period}
                note="Unified monthly retainer covering all services listed in this package. Individual service pricing is not itemized separately."
              />

              <button
                type="button"
                onClick={onOpenModal}
                className="no-print mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#00AAD2] px-5 py-2.5 text-sm font-semibold text-[#020B16] transition-colors hover:bg-[#32C5E8]"
              >
                Confirm Partnership & Onboarding
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-exclusions-box border border-[#D5DEE8] bg-[#F4F6F9] p-6">
              <h3 className="font-display text-sm font-semibold text-[#002C5F]">
                Billed Separately Unless Agreed
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4A5D72]">
                <li>· Paid media / Meta advertising spend budget</li>
                <li>· Additional shoot days beyond 1 planned day / month</li>
                <li>· Third-party production rentals, permits or drone fees</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 15 — THE PARTNERSHIP CLOSING */
interface PartnershipProps {
  onOpenModal: () => void;
  onReplayIntro: () => void;
  onPrintPdf: () => void;
}

export function Section19Partnership({
  onOpenModal,
  onReplayIntro,
  onPrintPdf,
}: PartnershipProps) {
  return (
    <section
      id="partnership"
      className="print-section relative flex min-h-[calc(84svh)] w-full scroll-mt-16 flex-col justify-between overflow-hidden bg-[#020812] text-white"
    >
      {/* Subtle animated ambient horizon beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 h-[340px] animate-horizon-drift"
        style={{
          background:
            'radial-gradient(ellipse 52% 40% at 50% 50%, rgba(0, 170, 210, 0.14) 0%, rgba(0, 44, 95, 0.24) 48%, rgba(2, 8, 18, 0) 78%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-14 text-center sm:px-10 lg:px-12">
        <div className="mx-auto flex items-center gap-6 mb-8">
          <HyundaiLogoLockup size="lg" variant="dark" />
          <span className="h-12 w-px bg-white/25" aria-hidden="true" />
          <RexLogoLockup size="lg" variant="dark" />
        </div>

        <p className="font-mono-num text-xs tracking-[0.18em] text-[#7FD3E8]">
          15. The Partnership
        </p>
        <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white">
          Let&rsquo;s move beyond posting.
          <span className="mt-2 block text-[#7FD3E8]">
            Let&rsquo;s build a brand people remember.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/78 sm:text-lg">
          Hyundai Highway already has the foundation, the products and the opportunity. Our role at
          Rex Media is to transform that foundation into a stronger digital brand through premium
          content, strategic campaigns and measurable performance marketing. Together, let&rsquo;s
          drive the brand forward.
        </p>

        <div className="no-print mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenModal}
            className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#00AAD2] px-7 py-3 text-sm font-semibold text-[#020B16] transition-colors hover:bg-[#32C5E8] whitespace-nowrap shrink-0"
          >
            Schedule Executive Walkthrough
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a
            href={AGENCY_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/55 hover:bg-white/10 whitespace-nowrap shrink-0"
          >
            <MessageSquare className="h-4 w-4 text-[#00AAD2]" aria-hidden="true" />
            WhatsApp Rex Media
          </a>
        </div>

        {/* Utility row */}
        <div className="no-print mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-white/60">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Replay Intro Sequence
          </button>
          <button
            type="button"
            onClick={onPrintPdf}
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Export / Print PDF
          </button>
        </div>
      </div>

      {/* Agency Contact Footer */}
      <footer className="relative z-10 border-t border-white/12 bg-[#02060D]">
        <div className="p-row mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-white/65 sm:flex-row sm:px-10 lg:px-12">
          <div className="p-left text-center sm:text-left">
            <span className="font-display font-semibold text-white">{AGENCY_INFO.name}</span>
            <span className="mx-2 text-white/30" aria-hidden="true">·</span>
            <span>{AGENCY_INFO.tagline}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:pr-14">
            <a href={`mailto:${AGENCY_INFO.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {AGENCY_INFO.email}
            </a>
            <a href={AGENCY_INFO.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {AGENCY_INFO.phoneDisplay}
            </a>
            <a
              href={AGENCY_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              {AGENCY_INFO.websiteLabel}
            </a>
            <a
              href={AGENCY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              {AGENCY_INFO.instagram}
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
