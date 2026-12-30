import { useState } from 'react';
import { UserCheck, CarFront, Wrench, ShieldCheck } from 'lucide-react';
import {
  BUSINESS_VERTICALS,
  HUMAN_CENTRIC_FORMATS,
} from '../../data/proposalData';

/* SECTION 09 — THREE BUSINESS VERTICALS DEEP DIVE */
export function Section10Verticals() {
  const [selectedId, setSelectedId] = useState<'sales' | 'service' | 'parts'>('sales');
  const vertical =
    BUSINESS_VERTICALS.find((v) => v.id === selectedId) ?? BUSINESS_VERTICALS[0];

  return (
    <section
      id="verticals"
      data-print-page="09 / 15"
      data-print-theme="light"
      className="print-section w-full scroll-mt-16 bg-white text-[#0B1E33]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end print:gap-3">
          <div className="max-w-3xl">
            <p className="font-mono-num text-xs font-medium text-[#002C5F]">
              09. Three Business Verticals
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#002C5F] print:text-[2.25rem]">
              Dedicated strategies for Sales, Service & Genuine Parts.
            </h2>
          </div>

          <div
            className="no-print inline-flex max-w-full overflow-x-auto self-start bg-[#EAEEF3] p-1 border border-[#D5DEE8]"
            role="tablist"
            aria-label="Dealership business verticals"
          >
            {BUSINESS_VERTICALS.map((v) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={v.id === selectedId}
                onClick={() => setSelectedId(v.id)}
                className={`min-h-[40px] px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  v.id === selectedId
                    ? 'bg-[#002C5F] text-white'
                    : 'text-[#4A5D72] hover:text-[#002C5F]'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dedicated Visual Deep Dive */}
        <div className="p-grid-12 p-items-stretch mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch print:mt-5 print:gap-5">
          <div className="p-col-6 lg:col-span-6">
            <div className="p-vert-card relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-[#040C17] p-7 text-white sm:p-10 lg:h-full print:aspect-auto print:h-full print:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#002C5F]/70 blur-3xl"
              />

              <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-4 print:pb-3">
                <span className="font-mono-num text-xs tracking-[0.14em] text-[#7FD3E8]">
                  {vertical.code.toUpperCase()} · 3S PILLAR
                </span>
                {vertical.id === 'sales' && <CarFront className="h-5 w-5 text-[#00AAD2]" aria-hidden="true" />}
                {vertical.id === 'service' && <Wrench className="h-5 w-5 text-[#00AAD2]" aria-hidden="true" />}
                {vertical.id === 'parts' && <ShieldCheck className="h-5 w-5 text-[#00AAD2]" aria-hidden="true" />}
              </div>

              <div className="relative z-10 my-auto py-6 print:py-4">
                <p className="font-mono-num text-6xl font-semibold leading-none tracking-tight text-white/12 sm:text-7xl print:text-6xl">
                  {vertical.id === 'sales' ? '01' : vertical.id === 'service' ? '02' : '03'}
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl print:text-3xl">
                  {vertical.label}
                </h3>
                <div className="mt-4 h-px w-20 bg-[#00AAD2]" />
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
                  {vertical.objective}
                </p>
              </div>

              <div className="relative z-10 border-t border-white/12 pt-4 print:pt-3">
                <p className="font-mono-num text-[10px] tracking-[0.12em] text-white/50">
                  CONVERSION PATH
                </p>
                <p className="mt-1 text-xs font-medium text-[#7FD3E8]">{vertical.primaryFunnel}</p>
              </div>
            </div>
          </div>

          <div className="p-col-6 flex flex-col justify-between bg-[#F4F6F9] border border-[#D5DEE8] p-7 sm:p-10 lg:col-span-6 print:p-6">
            <div>
              <p className="font-mono-num text-xs font-semibold text-[#002C5F]">
                {vertical.code}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#002C5F] sm:text-3xl print:text-2xl">
                {vertical.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5D72] print:mt-2 print:text-xs">
                {vertical.audienceNote}
              </p>

              <div className="mt-6 border-y border-[#D5DEE8] py-4 print:mt-4 print:py-3">
                <p className="text-xs font-semibold text-[#002C5F]">Business Objective</p>
                <p className="mt-1 text-base font-medium text-[#0B1E33] print:text-sm">{vertical.objective}</p>
              </div>

              <h4 className="mt-6 text-xs font-semibold text-[#002C5F] print:mt-4">
                Content & Campaign Activities
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#3A4B5E] print:mt-2 print:space-y-1.5 print:text-xs">
                {vertical.tactics.map((t) => (
                  <li key={t}>· {t}</li>
                ))}
              </ul>
            </div>

            <div className="mt-7 border-t border-[#D5DEE8] pt-4 print:mt-4 print:pt-3">
              <p className="font-mono-num text-xs text-[#5A6B7D]">
                Path: <span className="font-medium text-[#002C5F]">{vertical.primaryFunnel}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* SECTION 10 — HUMAN-CENTRIC BRANDING */
export function Section13HumanCentric() {
  return (
    <section
      id="human-centric"
      data-print-page="10 / 15"
      data-print-theme="light"
      className="print-section w-full scroll-mt-16 bg-[#F4F6F9] text-[#0B1E33]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="p-grid-12 p-items-stretch grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch print:gap-7">
          <div className="p-col-5 flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono-num text-xs font-medium text-[#002C5F]">
                10. Human Centric Branding
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#002C5F] print:text-[2.2rem]">
                People connect with people, not just products.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4A5D72] print:mt-3 print:text-sm">
                In Karachi’s dealership market, multiple showrooms offer the same vehicle badges.
                Introducing recognizable, trustworthy faces from Hyundai Highway creates familiarity
                and credibility long before a prospect steps onto the floor.
              </p>
            </div>

            <div className="p-trust-box mt-8 bg-[#040C17] p-6 text-white sm:p-7 print:mt-5 print:p-5">
              <p className="font-mono-num text-[11px] tracking-[0.14em] text-[#7FD3E8]">
                DEALERSHIP TRUST ANCHORS
              </p>
              <div className="p-grid-2 mt-5 grid grid-cols-2 gap-px bg-white/12 border border-white/12 print:mt-3">
                {[
                  { label: '01', title: 'Real Team', note: 'Recognizable consultants & advisors' },
                  { label: '02', title: 'Real Handovers', note: 'Authentic delivery milestones' },
                  { label: '03', title: 'Real Guidance', note: 'Clear booking & trim answers' },
                  { label: '04', title: 'Real Care', note: 'Visible 3S workshop standards' },
                ].map((anchor) => (
                  <div key={anchor.label} className="bg-[#071324] p-4 print:p-3">
                    <span className="font-mono-num text-[11px] text-[#00AAD2]">{anchor.label}</span>
                    <p className="mt-1 font-display text-sm font-semibold text-white">{anchor.title}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-white/60">{anchor.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-col-7 flex flex-col divide-y divide-[#D5DEE8] border-y border-[#D5DEE8] lg:col-span-7">
            {HUMAN_CENTRIC_FORMATS.map((fmt, idx) => (
              <div key={fmt.title} className="p-hc-row flex items-start gap-5 py-5 print:py-2.5">
                <span className="font-mono-num mt-0.5 text-xs font-semibold text-[#002C5F]">
                  0{idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#0B1E33] print:text-base">
                      {fmt.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#4A5D72] print:text-xs">{fmt.description}</p>
                </div>
                <UserCheck className="h-4 w-4 shrink-0 text-[#94A3B8] mt-1" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
