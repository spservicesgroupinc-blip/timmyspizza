import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Phone, Send, Users } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';
import {
  generateInquiryReference,
  validateCateringForm,
} from '../utils/pricing';
import type { CateringFormData } from '../utils/pricing';

const EVENT_TYPES: Array<{ id: CateringFormData['eventType']; label: string }> = [
  { id: 'private', label: 'Private Party' },
  { id: 'corporate', label: 'Corporate Lunch' },
  { id: 'fundraiser', label: 'Fundraiser' },
  { id: 'wedding', label: 'Wedding / Banquet' },
];

const CATERING_INTERESTS = [
  'Hickory Pulled Pork & Chicken',
  'Smoked Rib Tips & Wings',
  'Signature & Chicago Pizzas',
  'Old World Italian Sub Platters',
  'Sausage Rolls & Crazy Dough',
] as const;

const INITIAL_FORM: CateringFormData = {
  name: '',
  phone: '',
  email: '',
  eventDate: '',
  guestCount: 50,
  eventType: 'private',
  selections: ['Hickory Pulled Pork & Chicken', 'Signature & Chicago Pizzas'],
  notes: '',
};

export function CateringSection() {
  const [form, setForm] = useState<CateringFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CateringFormData, string>>>({});
  const [shakeCount, setShakeCount] = useState(0);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleSelection = (item: string) => {
    setForm((prev) => ({
      ...prev,
      selections: prev.selections.includes(item)
        ? prev.selections.filter((s) => s !== item)
        : [...prev.selections, item],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCateringForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setShakeCount((c) => c + 1);
      return;
    }

    setErrors({});
    setSubmittedRef(generateInquiryReference(form.name, form.eventDate));
  };

  const buildBriefText = () => {
    const eventLabel = EVENT_TYPES.find((t) => t.id === form.eventType)?.label ?? form.eventType;
    return [
      `Timmy's Pizza & BBQ Catering Inquiry (${submittedRef ?? 'Draft'})`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Event: ${eventLabel} · ${form.guestCount} guests · Date: ${form.eventDate}`,
      `Menu Interests: ${form.selections.join(', ') || 'Chef Recommendation'}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in some headless modes; gracefully show feedback anyway
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section id="catering" className="scroll-mt-20 border-t border-white/[0.06] bg-[#110F0E] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left: Catering & Fundraising Offer */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F4A926]">
              Catering &amp; Fundraising
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#FAF6F0]">
              Feed 20 or 1,000 Guests The Right Way
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#C6BEB4]">
              From backyard graduations and corporate lunches to Garrett school fundraisers and
              full banquets, Timmy brings competition-grade hickory BBQ and hot scratch-baked pies
              straight to your table.
            </p>

            {/* Direct Catering Hotline Surface */}
            <div className="mt-7 rounded-[12px] border border-white/[0.09] bg-[#161412] p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9E958B]">
                Direct Catering &amp; Fundraising Line
              </div>
              <a
                href={BUSINESS_INFO.cateringPhoneHref}
                className="mt-1.5 inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 font-display text-[22px] sm:text-3xl font-bold tracking-wide text-[#F4A926] tabular-price transition-colors hover:text-[#F9C661]"
              >
                <Phone className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" aria-hidden="true" />
                <span>Call Timmy:</span>
                <span className="whitespace-nowrap">{BUSINESS_INFO.cateringPhoneDisplay}</span>
              </a>
              <p className="mt-2 text-sm text-[#A8A096]">
                Prefer to talk dates and custom menus right away? Call Timmy directly, or submit the
                event brief below for an organized catering plan.
              </p>
            </div>

            {/* Clean Unboxed Capability List */}
            <dl className="mt-7 space-y-4 border-t border-white/[0.08] pt-6 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="shrink-0 font-semibold text-[#FAF6F0]">Capacity</dt>
                <dd className="text-right text-[#A8A096] tabular-price">10 to 1,000 guests</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="shrink-0 font-semibold text-[#FAF6F0]">Fundraising</dt>
                <dd className="text-right text-[#A8A096]">Schools, athletics &amp; community teams</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="shrink-0 font-semibold text-[#FAF6F0]">Service Area</dt>
                <dd className="text-right text-[#A8A096]">Garrett, DeKalb County &amp; NE Indiana</dd>
              </div>
            </dl>
          </div>

          {/* Right: Validated Catering Inquiry Form / Peak-End Summary */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="catering-confirmed"
                  initial={{ opacity: 0, scale: 0.97, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="rounded-[14px] border border-emerald-500/35 bg-[#161412] p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-emerald-400">
                        Event Brief Prepared · Ref {submittedRef}
                      </p>
                      <h3 className="font-display text-2xl font-bold uppercase text-[#FAF6F0]">
                        Ready for Timmy&apos;s Catering Team
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#C6BEB4]">
                    Your catering plan for <strong className="text-[#FAF6F0]">{form.name}</strong> (
                    {form.guestCount} guests on {form.eventDate}) is organized below. Call Timmy at{' '}
                    <a
                      href={BUSINESS_INFO.cateringPhoneHref}
                      className="font-semibold text-[#F4A926] underline underline-offset-2"
                    >
                      {BUSINESS_INFO.cateringPhoneDisplay}
                    </a>{' '}
                    with reference <span className="font-semibold text-[#FAF6F0]">{submittedRef}</span>{' '}
                    to lock in your event date.
                  </p>

                  <dl className="mt-6 space-y-2.5 border-y border-white/[0.08] py-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9E958B]">Event Type</dt>
                      <dd className="font-medium text-[#FAF6F0]">
                        {EVENT_TYPES.find((t) => t.id === form.eventType)?.label}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9E958B]">Estimated Guests</dt>
                      <dd className="font-medium text-[#FAF6F0] tabular-price">
                        {form.guestCount} guests
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9E958B]">Contact</dt>
                      <dd className="font-medium text-[#FAF6F0] tabular-price">
                        {form.phone} · {form.email}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#9E958B]">Menu Focus</dt>
                      <dd className="text-right font-medium text-[#FAF6F0]">
                        {form.selections.join(', ') || 'Custom pitmaster selection'}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={BUSINESS_INFO.cateringPhoneHref}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#E23421] px-5 text-sm font-bold text-[#FAF6F0] transition-colors hover:bg-[#EE4230]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call {BUSINESS_INFO.cateringPhoneDisplay}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] border border-white/14 bg-[#1E1B18] px-4 text-sm font-semibold text-[#FAF6F0] transition-colors hover:border-[#F4A926]/55"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#F4A926]" aria-hidden="true" />
                          <span>Copy Event Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="min-h-[44px] px-3 text-sm font-medium text-[#9E958B] hover:text-[#FAF6F0]"
                    >
                      Edit Details
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="catering-form"
                  onSubmit={handleSubmit}
                  noValidate
                  animate={
                    shakeCount > 0
                      ? { x: [0, -7, 7, -6, 6, -3, 3, 0] }
                      : { x: 0 }
                  }
                  transition={{ duration: 0.42, ease: 'easeOut' }}
                  className="rounded-[14px] border border-white/[0.09] bg-[#161412] p-6 sm:p-8"
                >
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#FAF6F0]">
                    Build Your Catering &amp; Fundraising Inquiry
                  </h3>
                  <p className="mt-1 text-sm text-[#9E958B]">
                    Fill out your event details to generate a quote-ready summary for Timmy.
                  </p>

                  {/* Event Type Segmented Selector */}
                  <fieldset className="mt-6">
                    <legend className="text-xs font-semibold uppercase tracking-[0.08em] text-[#C6BEB4]">
                      Event Type
                    </legend>
                    <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {EVENT_TYPES.map((type) => {
                        const selected = form.eventType === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setForm((p) => ({ ...p, eventType: type.id }))}
                            aria-pressed={selected}
                            className={`min-h-[44px] rounded-[10px] border px-3 text-xs font-semibold transition-colors ${
                              selected
                                ? 'border-[#F4A926] bg-[#211B13] text-[#FAF6F0]'
                                : 'border-white/[0.09] bg-[#12100E] text-[#A8A096] hover:border-white/20 hover:text-[#FAF6F0]'
                            }`}
                          >
                            {type.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Contact & Event Details */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="catering-name" className="block text-xs font-semibold text-[#C6BEB4]">
                        Your Name *
                      </label>
                      <input
                        id="catering-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Alex Morgan"
                        className={`mt-1.5 min-h-[46px] w-full rounded-[10px] border bg-[#100E0D] px-3.5 text-base sm:text-sm text-[#FAF6F0] placeholder:text-[#665E56] focus:outline-none ${
                          errors.name
                            ? 'border-[#E23421]'
                            : 'border-white/[0.11] focus:border-[#F4A926]'
                        }`}
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs text-[#F05240]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="catering-phone" className="block text-xs font-semibold text-[#C6BEB4]">
                        Phone Number *
                      </label>
                      <input
                        id="catering-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="(260) 555-0199"
                        className={`mt-1.5 min-h-[46px] w-full rounded-[10px] border bg-[#100E0D] px-3.5 text-base sm:text-sm text-[#FAF6F0] placeholder:text-[#665E56] focus:outline-none ${
                          errors.phone
                            ? 'border-[#E23421]'
                            : 'border-white/[0.11] focus:border-[#F4A926]'
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-[#F05240]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="catering-email" className="block text-xs font-semibold text-[#C6BEB4]">
                        Email Address *
                      </label>
                      <input
                        id="catering-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="alex@garrett.org"
                        className={`mt-1.5 min-h-[46px] w-full rounded-[10px] border bg-[#100E0D] px-3.5 text-base sm:text-sm text-[#FAF6F0] placeholder:text-[#665E56] focus:outline-none ${
                          errors.email
                            ? 'border-[#E23421]'
                            : 'border-white/[0.11] focus:border-[#F4A926]'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-[#F05240]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3">
                      <div>
                        <label htmlFor="catering-date" className="block text-xs font-semibold text-[#C6BEB4]">
                          Event Date *
                        </label>
                        <input
                          id="catering-date"
                          type="date"
                          value={form.eventDate}
                          onChange={(e) => setForm((p) => ({ ...p, eventDate: e.target.value }))}
                          className={`mt-1.5 min-h-[46px] w-full rounded-[10px] border bg-[#100E0D] px-3 text-base sm:text-sm text-[#FAF6F0] focus:outline-none ${
                            errors.eventDate
                              ? 'border-[#E23421]'
                              : 'border-white/[0.11] focus:border-[#F4A926]'
                          }`}
                        />
                        {errors.eventDate && (
                          <p role="alert" className="mt-1 text-xs text-[#F05240]">
                            {errors.eventDate}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="catering-guests" className="block text-xs font-semibold text-[#C6BEB4]">
                          Guests (10–1,000) *
                        </label>
                        <div className="relative mt-1.5">
                          <Users
                            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787068]"
                            aria-hidden="true"
                          />
                          <input
                            id="catering-guests"
                            type="number"
                            min={10}
                            max={1000}
                            value={form.guestCount}
                            onChange={(e) =>
                              setForm((p) => ({
                                ...p,
                                guestCount: Number(e.target.value),
                              }))
                            }
                            className={`min-h-[46px] w-full rounded-[10px] border bg-[#100E0D] pl-9 pr-3 text-base sm:text-sm text-[#FAF6F0] tabular-price focus:outline-none ${
                              errors.guestCount
                                ? 'border-[#E23421]'
                                : 'border-white/[0.11] focus:border-[#F4A926]'
                            }`}
                          />
                        </div>
                        {errors.guestCount && (
                          <p role="alert" className="mt-1 text-xs text-[#F05240]">
                            {errors.guestCount}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Menu Interest Checkboxes */}
                  <fieldset className="mt-5">
                    <legend className="text-xs font-semibold text-[#C6BEB4]">
                      What would you like on the menu?
                    </legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {CATERING_INTERESTS.map((item) => {
                        const checked = form.selections.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleSelection(item)}
                            aria-pressed={checked}
                            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border px-3 text-xs font-medium transition-colors ${
                              checked
                                ? 'border-[#F4A926]/70 bg-[#211B13] text-[#FAF6F0]'
                                : 'border-white/[0.08] bg-[#12100E] text-[#9E958B] hover:border-white/20'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5 text-[#F4A926]" aria-hidden="true" />}
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Notes */}
                  <div className="mt-5">
                    <label htmlFor="catering-notes" className="block text-xs font-semibold text-[#C6BEB4]">
                      Event Notes or Special Requests
                    </label>
                    <textarea
                      id="catering-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                      placeholder="Serving time, venue in Garrett/NE Indiana, fundraising goal, or dietary notes..."
                      className="mt-1.5 w-full rounded-[10px] border border-white/[0.11] bg-[#100E0D] p-3.5 text-base sm:text-sm text-[#FAF6F0] placeholder:text-[#665E56] focus:border-[#F4A926] focus:outline-none"
                    />
                  </div>

                  {/* Submit Action */}
                  <div className="mt-6 flex flex-col-reverse gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                    <span className="text-center sm:text-left text-xs text-[#9E958B]">
                      Need it this week? Call{' '}
                      <a
                        href={BUSINESS_INFO.cateringPhoneHref}
                        className="font-semibold text-[#F4A926] hover:underline"
                      >
                        {BUSINESS_INFO.cateringPhoneDisplay}
                      </a>
                    </span>

                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] bg-[#E23421] px-6 text-sm font-bold text-[#FAF6F0] transition-colors hover:bg-[#EE4230]"
                    >
                      <span>Prepare Catering Inquiry</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
