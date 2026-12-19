import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, FITNESS_GOALS, GYM_INFO } from '../data/gymData';

type BatchOption = 'Morning (5:30 AM – 10:00 AM)' | 'Evening (5:30 PM – 10:00 PM)';

interface FormErrors {
  name?: string;
  phone?: string;
}

export function TrialForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [batch, setBatch] = useState<BatchOption>('Morning (5:30 AM – 10:00 AM)');
  const [goal, setGoal] = useState<string>(FITNESS_GOALS[0]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (digitsOnly.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = [
      'Hi V Fitness! I would like to book a Free Trial session.',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Preferred Batch: ${batch}`,
      `Fitness Goal: ${goal}`,
    ].join('\n');

    const whatsappUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(whatsappUrl);
    setSubmittedSummary(`${name.trim()} · ${batch} · ${goal}`);

    // Programmatic anchor navigation respects browser popup rules without window.open
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    setSubmittedSummary(null);
    setErrors({});
  };

  if (submittedUrl && submittedSummary) {
    return (
      <div className="rounded-xl border border-[#C4F82A]/40 bg-[#111317] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C4F82A]" />
          <div>
            <h3 className="font-display text-2xl font-bold tracking-wide text-white">
              Trial Request Ready on WhatsApp
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B0B6C2]">
              Your details are ready to send directly to V Fitness ({GYM_INFO.phoneDisplay}). If
              WhatsApp did not open automatically, tap the button below.
            </p>
            <p className="mt-4 border-t border-white/10 pt-4 text-sm font-medium text-white tabular-nums">
              {submittedSummary}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#C4F82A] px-5 py-3 text-sm font-semibold text-[#0A0B0D] transition-colors hover:bg-[#D4FF52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A]"
          >
            <MessageCircle className="h-4 w-4" />
            Send via WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/15 px-5 py-3 text-sm font-medium text-[#E5E7EB] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A]"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-white/10 bg-[#111317] p-6 sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label htmlFor="trial-name" className="block text-sm font-medium text-[#E5E7EB]">
            Full Name
          </label>
          <input
            id="trial-name"
            type="text"
            autoComplete="name"
            placeholder="e.g., Arjun Patel"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            className={`mt-2 block min-h-[44px] w-full rounded-md border bg-[#0A0B0D] px-4 py-2.5 text-base text-white placeholder-[#6B7280] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C4F82A] ${
              errors.name ? 'border-red-400' : 'border-white/15 focus:border-[#C4F82A]'
            }`}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="trial-phone" className="block text-sm font-medium text-[#E5E7EB]">
            Phone Number
          </label>
          <input
            id="trial-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            className={`mt-2 block min-h-[44px] w-full rounded-md border bg-[#0A0B0D] px-4 py-2.5 text-base text-white placeholder-[#6B7280] tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#C4F82A] ${
              errors.phone ? 'border-red-400' : 'border-white/15 focus:border-[#C4F82A]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <span className="block text-sm font-medium text-[#E5E7EB]">Preferred Batch</span>
          <div
            role="group"
            aria-label="Preferred batch"
            className="mt-2 grid grid-cols-1 gap-2 rounded-lg bg-[#0A0B0D] p-1 sm:grid-cols-2 border border-white/10"
          >
            {(['Morning (5:30 AM – 10:00 AM)', 'Evening (5:30 PM – 10:00 PM)'] as const).map(
              (option) => {
                const active = batch === option;
                const shortTitle = option.startsWith('Morning') ? 'Morning' : 'Evening';
                const timeRange = option.startsWith('Morning')
                  ? '5:30 – 10:00 AM'
                  : '5:30 – 10:00 PM';
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setBatch(option)}
                    aria-pressed={active}
                    className={`flex min-h-[44px] flex-col items-center justify-center rounded-md px-3 py-2 text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A] ${
                      active
                        ? 'bg-[#C4F82A] text-[#0A0B0D] font-semibold'
                        : 'text-[#B0B6C2] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="text-sm leading-tight whitespace-nowrap">{shortTitle}</span>
                    <span
                      className={`mt-0.5 text-xs tabular-nums whitespace-nowrap ${
                        active ? 'text-[#0A0B0D]/80 font-medium' : 'text-[#7C8492]'
                      }`}
                    >
                      {timeRange}
                    </span>
                  </button>
                );
              },
            )}
          </div>
        </div>

        <div>
          <label htmlFor="trial-goal" className="block text-sm font-medium text-[#E5E7EB]">
            Fitness Goal
          </label>
          <select
            id="trial-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="mt-2 block min-h-[44px] w-full rounded-md border border-white/15 bg-[#0A0B0D] px-4 py-2.5 text-base text-white transition-colors focus:border-[#C4F82A] focus:outline-none focus:ring-2 focus:ring-[#C4F82A]"
          >
            {FITNESS_GOALS.map((item) => (
              <option key={item} value={item} className="bg-[#111317] text-white">
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#C4F82A] px-6 py-3.5 text-sm font-semibold text-[#0A0B0D] transition-colors duration-150 hover:bg-[#D4FF52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111317] cursor-pointer"
      >
        <MessageCircle className="h-4 w-4" />
        Book Free Trial via WhatsApp
      </button>

      <p className="mt-3 text-center text-xs text-[#8C93A0]">
        Opens WhatsApp pre-filled to {GYM_INFO.phoneDisplay}. No payment required.
      </p>
    </form>
  );
}
