import { useEffect, useState, type FormEvent } from 'react';
import { X, CheckCircle2, Mail, Phone, MessageSquare } from 'lucide-react';
import { AGENCY_INFO } from '../data/proposalData';
import {
  buildWhatsAppPrefillUrl,
  isValidationClean,
  validateInquiryForm,
  type InquiryFormValues,
  type InquiryValidationErrors,
} from '../utils/presentation';

interface PartnershipModalProps {
  open: boolean;
  onClose: () => void;
}

const INITIAL_VALUES: InquiryFormValues = {
  fullName: '',
  roleTitle: '',
  email: '',
  phone: '',
  focusArea: 'Full 3S Growth Strategy',
  notes: '',
};

export function PartnershipModal({ open, onClose }: PartnershipModalProps) {
  const [values, setValues] = useState<InquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateInquiryForm(values);
    setErrors(nextErrors);
    if (!isValidationClean(nextErrors)) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
    onClose();
  };

  const waHref = buildWhatsAppPrefillUrl(AGENCY_INFO.phone, values);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Schedule partnership discussion"
    >
      <div
        className="absolute inset-0 bg-[#02060D]/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white text-[#0B1E33] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#D5DEE8] bg-[#002C5F] px-6 py-5 text-white">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight">
              Schedule Executive Walkthrough
            </h2>
            <p className="mt-1 text-xs text-white/75">
              Connect with Rex Media to align scope, shoot schedule, and commercial terms.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white/85 hover:border-white hover:text-white"
            aria-label="Close partnership modal"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-5 py-4 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#002C5F]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-semibold text-[#002C5F]">
                  Inquiry Prepared for Rex Media
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#4A5D72]">
                  Thank you, <span className="font-semibold text-[#0B1E33]">{values.fullName}</span>. Your brief for{' '}
                  <span className="font-medium text-[#0B1E33]">{values.focusArea}</span> is ready to send directly via WhatsApp or email.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#002C5F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003E82]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Continue on WhatsApp
                </a>
                <a
                  href={`mailto:${AGENCY_INFO.email}?subject=${encodeURIComponent(
                    `Hyundai Highway Proposal — ${values.focusArea}`
                  )}&body=${encodeURIComponent(
                    `Name: ${values.fullName}\nRole: ${values.roleTitle}\nPhone: ${values.phone}\nEmail: ${values.email}\n\n${values.notes}`
                  )}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#002C5F] px-5 py-2.5 text-sm font-semibold text-[#002C5F] transition-colors hover:bg-[#F4F6F9]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send via Email
                </a>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-medium text-[#5A6B7D] underline underline-offset-4 hover:text-[#002C5F]"
              >
                Close & return to presentation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="hh-full-name" className="block text-xs font-semibold text-[#002C5F]">
                    Full Name *
                  </label>
                  <input
                    id="hh-full-name"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, fullName: e.target.value }));
                      if (errors.fullName) setErrors((err) => ({ ...err, fullName: undefined }));
                    }}
                    placeholder="e.g. Tariq Siddiqui"
                    className={`mt-1.5 w-full border px-3.5 py-2.5 text-sm text-[#0B1E33] placeholder:text-[#8494A7] ${
                      errors.fullName ? 'border-red-600 bg-red-50/40' : 'border-[#CBD5E1] bg-white'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="hh-role" className="block text-xs font-semibold text-[#002C5F]">
                    Designation
                  </label>
                  <input
                    id="hh-role"
                    type="text"
                    value={values.roleTitle}
                    onChange={(e) => setValues((v) => ({ ...v, roleTitle: e.target.value }))}
                    placeholder="e.g. General Manager"
                    className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1E33] placeholder:text-[#8494A7]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="hh-email" className="block text-xs font-semibold text-[#002C5F]">
                    Work Email *
                  </label>
                  <input
                    id="hh-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }));
                      if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                    }}
                    placeholder="name@hyundaihighway.com"
                    className={`mt-1.5 w-full border px-3.5 py-2.5 text-sm text-[#0B1E33] placeholder:text-[#8494A7] ${
                      errors.email ? 'border-red-600 bg-red-50/40' : 'border-[#CBD5E1] bg-white'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="hh-phone" className="block text-xs font-semibold text-[#002C5F]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="hh-phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, phone: e.target.value }));
                      if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
                    }}
                    placeholder="+92 3XX XXXXXXX"
                    className={`mt-1.5 w-full border px-3.5 py-2.5 text-sm text-[#0B1E33] placeholder:text-[#8494A7] ${
                      errors.phone ? 'border-red-600 bg-red-50/40' : 'border-[#CBD5E1] bg-white'
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="hh-focus" className="block text-xs font-semibold text-[#002C5F]">
                  Discussion Focus
                </label>
                <select
                  id="hh-focus"
                  value={values.focusArea}
                  onChange={(e) => setValues((v) => ({ ...v, focusArea: e.target.value }))}
                  className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1E33]"
                >
                  <option>Full 3S Growth Strategy</option>
                  <option>Monthly 12 Reels Production Scope</option>
                  <option>Meta Performance Marketing Funnel</option>
                  <option>Commercial Pricing & Onboarding</option>
                </select>
              </div>

              <div>
                <label htmlFor="hh-notes" className="block text-xs font-semibold text-[#002C5F]">
                  Notes or Preferred Timing
                </label>
                <textarea
                  id="hh-notes"
                  rows={3}
                  value={values.notes}
                  onChange={(e) => setValues((v) => ({ ...v, notes: e.target.value }))}
                  placeholder="Share preferred meeting dates or priority models for Month 1."
                  className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1E33] placeholder:text-[#8494A7]"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4 text-xs text-[#5A6B7D]">
                  <a href={AGENCY_INFO.phoneHref} className="inline-flex items-center gap-1.5 hover:text-[#002C5F]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {AGENCY_INFO.phoneDisplay}
                  </a>
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center bg-[#002C5F] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#003E82]"
                >
                  Prepare Partnership Brief
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
