export type ViewMode = 'deck' | 'scroll';

export interface InquiryFormValues {
  fullName: string;
  roleTitle: string;
  email: string;
  phone: string;
  focusArea: string;
  notes: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export interface GrowthPoint {
  month: number;
  label: string;
  conservative: number;
  target: number;
}

export function clampSectionIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(total - 1, Math.trunc(index)));
}

export function nextSectionIndex(current: number, total: number): number {
  return clampSectionIndex(current + 1, total);
}

export function prevSectionIndex(current: number, total: number): number {
  return clampSectionIndex(current - 1, total);
}

export function getSectionProgress(current: number, total: number): number {
  if (total <= 1) return 100;
  const clamped = clampSectionIndex(current, total);
  return Math.round(((clamped + 1) / total) * 100);
}

export function formatSlideNumber(index: number): string {
  const num = Math.max(1, Math.trunc(index) + 1);
  return num < 10 ? `0${num}` : String(num);
}

export type KeyNavAction = 'next' | 'prev' | 'first' | 'last' | 'escape' | null;

export function resolveKeyNavigation(
  key: string,
  targetTagName: string | undefined,
  hasModalOpen: boolean
): KeyNavAction {
  if (key === 'Escape') {
    return 'escape';
  }
  if (hasModalOpen) {
    return null;
  }
  const tag = (targetTagName ?? '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button') {
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      // Allow horizontal arrow navigation only if not inside text inputs
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        return null;
      }
    } else {
      return null;
    }
  }

  switch (key) {
    case 'ArrowRight':
    case 'PageDown':
      return 'next';
    case 'ArrowLeft':
    case 'PageUp':
      return 'prev';
    case 'Home':
      return 'first';
    case 'End':
      return 'last';
    default:
      return null;
  }
}

export function shouldAutoStartFromSearch(search: string): boolean {
  if (!search) return false;
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const val = params.get('autostart');
  return val === '1' || val === 'true';
}

export function computeGrowthCurve(
  baseline: number,
  conservativeTarget: number,
  ambitionTarget: number
): GrowthPoint[] {
  const milestones = [
    { month: 0, label: 'Start', progress: 0 },
    { month: 3, label: 'M3', progress: 0.1 },
    { month: 6, label: 'M6', progress: 0.24 },
    { month: 9, label: 'M9', progress: 0.39 },
    { month: 12, label: 'M12', progress: 0.55 },
    { month: 18, label: 'M18', progress: 0.78 },
    { month: 24, label: 'M24', progress: 1 },
  ];

  const safeBaseline = Math.max(0, Math.round(baseline));
  const safeCons = Math.max(safeBaseline, Math.round(conservativeTarget));
  const safeAmb = Math.max(safeCons, Math.round(ambitionTarget));

  return milestones.map((m) => ({
    month: m.month,
    label: m.label,
    conservative: Math.round(safeBaseline + (safeCons - safeBaseline) * m.progress),
    target: Math.round(safeBaseline + (safeAmb - safeBaseline) * m.progress),
  }));
}

export function validateInquiryForm(values: InquiryFormValues): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const email = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Please enter your work email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  const phoneDigits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please provide a contact phone or WhatsApp number.';
  } else if (phoneDigits.length < 7) {
    errors.phone = 'Please enter a valid phone number (at least 7 digits).';
  }
  return errors;
}

export function isValidationClean(errors: InquiryValidationErrors): boolean {
  return Object.keys(errors).length === 0;
}

export function buildWhatsAppPrefillUrl(phone: string, values: InquiryFormValues): string {
  const digits = phone.replace(/\D/g, '');
  const lines = [
    'Hello Rex Media,',
    `My name is ${values.fullName.trim()}${values.roleTitle.trim() ? ` (${values.roleTitle.trim()})` : ''}.`,
    `I would like to discuss the Hyundai Highway Digital Growth Proposal — Focus: ${values.focusArea}.`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
  ];
  if (values.notes.trim()) {
    lines.push(`Notes: ${values.notes.trim()}`);
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
