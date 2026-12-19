/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Dumbbell,
  Flame,
  HeartPulse,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Star,
  UserCheck,
  Zap,
  Check,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Reveal } from './components/Reveal';
import { TrialForm } from './components/TrialForm';
import { GymMap } from './components/GymMap';
import {
  ADVANTAGES,
  buildWhatsAppUrl,
  getCurrentBatchStatus,
  GYM_INFO,
  MEMBERSHIP_PLANS,
  PROGRAMS,
  STATS,
  TESTIMONIALS,
  type ProgramItem,
} from './data/gymData';

function ProgramIcon({ icon, className }: { icon: ProgramItem['icon']; className?: string }) {
  switch (icon) {
    case 'dumbbell':
      return <Dumbbell className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'biceps':
      return <Dumbbell className={className} />;
    case 'user-check':
      return <UserCheck className={className} />;
    case 'heart-pulse':
      return <HeartPulse className={className} />;
    case 'zap':
      return <Zap className={className} />;
  }
}

export default function App() {
  const [batchStatus, setBatchStatus] = useState(() => getCurrentBatchStatus());
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const interval = window.setInterval(() => {
      setBatchStatus(getCurrentBatchStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div id="top" className="min-h-screen bg-[#0A0B0D] text-[#F5F6F8]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main>
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-gradient-to-br from-[#14171D] via-[#0A0B0D] to-[#0A0B0D]" />
          {!failedImages['hero'] && (
            <img
              src="/src/assets/images/hero_gym_floor_1797705690201.jpg"
              alt="Athletes training inside the modern dark-charcoal strength floor at V Fitness in Sayan"
              referrerPolicy="no-referrer"
              onError={() => markImageFailed('hero')}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A0B0D]/95 via-[#0A0B0D]/75 to-[#0A0B0D]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-transparent to-[#0A0B0D]/40"
          />

          <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pb-28 lg:pt-32">
            <div className="max-w-3xl">
              {/* Quiet inline live batch indicator (no decorative dot or pill box) */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#D1D5DB]">
                <Clock className="h-4 w-4 text-[#C4F82A] shrink-0" />
                <span className={batchStatus.isOpen ? 'text-[#C4F82A] font-semibold' : 'text-white'}>
                  {batchStatus.label}
                </span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="tabular-nums text-[#B0B6C2]">{batchStatus.detail}</span>
              </div>

              <h1
                className="mt-6 font-display font-extrabold tracking-tight text-white leading-[0.98]"
                style={{ fontSize: 'clamp(2.75rem, 6vw, 4.9rem)' }}
              >
                Transform Your Body at Sayan&rsquo;s #1 Rated Gym
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#C9CED8] sm:text-lg">
                Rated{' '}
                <strong className="font-semibold text-white tabular-nums">
                  {GYM_INFO.rating}/5 from {GYM_INFO.reviewCount} Google reviews
                </strong>
                . Train with modern equipment, certified coaching, and a disciplined community at{' '}
                {GYM_INFO.shortAddress}.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#trial"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#C4F82A] px-7 py-3 text-sm font-semibold text-[#0A0B0D] whitespace-nowrap transition-colors duration-150 hover:bg-[#D4FF52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0B0D]"
                >
                  Book a Free Trial
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hi V Fitness! I would like to know more about memberships and batch timings.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/20 bg-[#0A0B0D]/60 px-7 py-3 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-sm transition-colors duration-150 hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C4F82A]" />
                  WhatsApp Us
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#A0A6B2] sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#C4F82A] shrink-0" />
                  {GYM_INFO.address}
                </span>
                <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                  ·
                </span>
                <span className="tabular-nums">Mon–Sat · Sun Closed</span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Trust Strip / Stats Bar */}
        <section aria-label="Key gym metrics" className="border-b border-white/10 bg-[#111317]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 divide-x divide-y divide-white/10 lg:grid-cols-4 lg:divide-y-0">
              {STATS.map((stat, idx) => (
                <div
                  key={stat.value}
                  className={`py-7 sm:py-8 ${
                    idx % 2 === 0 ? 'pr-4 sm:pr-6' : 'pl-4 sm:pl-6'
                  } lg:px-8 lg:first:pl-0 lg:last:pr-0`}
                >
                  <div className="font-display text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                    {stat.value}
                  </div>
                  <p className="mt-1.5 text-xs leading-snug text-[#A0A6B2] sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Programs / Training Grid */}
        <section id="programs" className="py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm font-medium text-[#C4F82A]">Training Programs</p>
                  <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    Built for Real Strength &amp; Lasting Results
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#A0A6B2] sm:text-base">
                  Whether you are stepping into a gym for the first time or pushing past a plateau,
                  every zone is set up for focused, coach-backed training.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PROGRAMS.map((program, idx) => {
                const hasMedia = Boolean(program.image) && !failedImages[program.id];
                const inquiryUrl = buildWhatsAppUrl(
                  `Hi V Fitness! I would like to ask about your ${program.title} program.`,
                );

                return (
                  <Reveal
                    key={program.id}
                    delayMs={idx * 50}
                    className={
                      program.featured && program.id === 'strength'
                        ? 'md:col-span-2 lg:col-span-2'
                        : ''
                    }
                  >
                    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#111317] transition-colors duration-200 hover:border-white/25">
                      {program.image && (
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#16191F] sm:aspect-[16/9] lg:aspect-auto lg:h-60">
                          {hasMedia ? (
                            <img
                              src={program.image}
                              alt={program.imageAlt || program.title}
                              referrerPolicy="no-referrer"
                              onError={() => markImageFailed(program.id)}
                              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1B1F27] to-[#111317]">
                              <ProgramIcon icon={program.icon} className="h-10 w-10 text-white/30" />
                            </div>
                          )}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-transparent"
                          />
                        </div>
                      )}

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-xs font-medium text-[#9CA3AF] tabular-nums">
                            {program.number}
                          </span>
                          <ProgramIcon
                            icon={program.icon}
                            className="h-5 w-5 text-[#C4F82A] shrink-0"
                          />
                        </div>

                        <h3 className="mt-4 font-display text-2xl font-bold tracking-wide text-white sm:text-3xl">
                          {program.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#B0B6C2] flex-1">
                          {program.summary}
                        </p>

                        <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                          <span className="text-xs text-[#9CA3AF]">{program.focus}</span>
                          <a
                            href={inquiryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#C4F82A] whitespace-nowrap shrink-0 hover:text-[#D4FF52] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A] rounded-sm"
                          >
                            Ask now
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Why Choose V Fitness */}
        <section
          id="why-us"
          className="border-y border-white/10 bg-[#111317]/60 py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-medium text-[#C4F82A]">Why Choose V Fitness</p>
                  <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    Everything You Need to Show Up Consistently
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[#B0B6C2]">
                    Most people do not quit because of lack of effort—they quit because of crowded
                    floors, broken machines, or zero guidance. V Fitness is built to remove those
                    frictions for Sayan residents.
                  </p>
                </div>

                <div className="mt-10 rounded-xl border border-white/10 bg-[#0A0B0D] p-6">
                  <div className="flex items-center gap-1 text-[#C4F82A]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold text-white tabular-nums">
                    {GYM_INFO.rating} / 5 Rating · {GYM_INFO.reviewCount} Reviews
                  </p>
                  <p className="mt-1.5 text-sm text-[#9CA3AF]">
                    Consistently trusted across Sayan for cleanliness, coaching support, and
                    well-kept equipment.
                  </p>
                </div>
              </Reveal>

              <div className="lg:col-span-7 divide-y divide-white/10 border-t border-white/10 lg:border-t-0">
                {ADVANTAGES.map((item, idx) => (
                  <Reveal key={item.number} delayMs={idx * 60}>
                    <div className="flex flex-col gap-2 py-7 sm:flex-row sm:items-start sm:gap-8 lg:first:pt-0">
                      <span className="font-display text-2xl font-bold text-[#C4F82A] tabular-nums shrink-0 sm:w-10">
                        {item.number}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-wide text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#B0B6C2] sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Membership Plans */}
        <section id="plans" className="py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#C4F82A]">Membership Plans</p>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Simple Plans Built Around Your Commitment
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#A0A6B2] sm:text-base">
                  Sample pricing below is for reference only. Tap any plan to message us on WhatsApp
                  for current seasonal offers and personal training packages.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
              {MEMBERSHIP_PLANS.map((plan, idx) => (
                <Reveal key={plan.id} delayMs={idx * 60} className="h-full">
                  <div
                    className={`flex h-full flex-col rounded-xl p-7 transition-colors duration-200 ${
                      plan.popular
                        ? 'border border-[#C4F82A] bg-[#14171D]'
                        : 'border border-white/10 bg-[#111317] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-[#B0B6C2]">{plan.duration}</span>
                      {plan.popular && (
                        <span className="text-xs font-semibold text-[#C4F82A]">Most Popular</span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-bold tracking-wide text-white">
                      {plan.name}
                    </h3>

                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="font-display text-5xl font-extrabold tracking-tight text-white tabular-nums">
                        {plan.priceSample}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#9CA3AF]">{plan.note}</p>

                    <ul className="mt-7 flex-1 space-y-3 border-t border-white/10 pt-6">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-[#D1D5DB]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F82A]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={buildWhatsAppUrl(plan.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A] ${
                        plan.popular
                          ? 'bg-[#C4F82A] text-[#0A0B0D] hover:bg-[#D4FF52]'
                          : 'border border-white/20 text-white hover:border-white/40 hover:bg-white/5'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Ask About {plan.name.replace(' Plan', '')}
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Free Trial Booking Form */}
        <section
          id="trial"
          className="border-y border-white/10 bg-[#0D0F13] py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <p className="text-sm font-medium text-[#C4F82A]">Book Your Visit</p>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Claim a Free Trial Session
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#B0B6C2]">
                  Experience the floor, meet our coaches, and test the equipment during your
                  preferred morning or evening batch before committing.
                </p>

                <dl className="mt-8 space-y-5 border-t border-white/10 pt-7 text-sm">
                  <div>
                    <dt className="font-semibold text-white">01. Pick your batch</dt>
                    <dd className="mt-1 text-[#9CA3AF] tabular-nums">
                      Morning 5:30 AM – 10:00 AM or Evening 5:30 PM – 10:00 PM (Mon–Sat).
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-white">02. Send on WhatsApp</dt>
                    <dd className="mt-1 text-[#9CA3AF]">
                      Your details open directly in a chat with {GYM_INFO.phoneDisplay}—no long
                      waiting calls.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-white">03. Walk in &amp; train</dt>
                    <dd className="mt-1 text-[#9CA3AF]">
                      Arrive at Krishna Square, near SBI Bank with workout shoes and a water bottle.
                    </dd>
                  </div>
                </dl>
              </Reveal>

              <Reveal delayMs={80} className="lg:col-span-7">
                <TrialForm />
              </Reveal>
            </div>
          </div>
        </section>

        {/* 7. Testimonials Section */}
        <section id="reviews" className="py-20 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm font-medium text-[#C4F82A]">Member Feedback</p>
                  <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    Trusted by {GYM_INFO.reviewCount} Members in Sayan
                  </h2>
                </div>
                <a
                  href={GYM_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C4F82A] whitespace-nowrap shrink-0 hover:text-[#D4FF52] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A] rounded-sm"
                >
                  View 5.0 Google Rating
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((review, idx) => (
                <Reveal key={review.id} delayMs={idx * 60} className="h-full">
                  <figure className="flex h-full flex-col rounded-xl border border-white/10 bg-[#111317] p-6 sm:p-7">
                    <div className="flex items-center gap-1 text-[#C4F82A]" aria-label="5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>

                    <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#E5E7EB] sm:text-base">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>

                    <figcaption className="mt-6 border-t border-white/10 pt-4">
                      <p className="font-semibold text-white">{review.name}</p>
                      <p className="mt-0.5 text-xs text-[#9CA3AF]">{review.memberContext}</p>
                      <p className="mt-2 text-xs font-medium text-[#C4F82A]">{review.outcome}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 8. Location & Contact Footer */}
      <footer id="location" className="border-t border-white/10 bg-[#111317]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-medium text-[#C4F82A]">Find Us</p>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Visit V Fitness in Sayan
                </h2>

                <div className="mt-8 space-y-6 text-sm text-[#C9CED8]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C4F82A]" />
                    <div>
                      <p className="font-semibold text-white">Address</p>
                      <p className="mt-1 leading-relaxed">{GYM_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C4F82A]" />
                    <div>
                      <p className="font-semibold text-white">Opening Hours</p>
                      <p className="mt-1 tabular-nums">
                        Monday – Saturday: {GYM_INFO.hoursMorning} &amp; {GYM_INFO.hoursEvening}
                      </p>
                      <p className="mt-0.5 text-[#9CA3AF]">Sunday: {GYM_INFO.sundayHours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C4F82A]" />
                    <div>
                      <p className="font-semibold text-white">Phone &amp; WhatsApp</p>
                      <a
                        href={GYM_INFO.phoneHref}
                        className="mt-1 inline-block text-white tabular-nums hover:text-[#C4F82A] transition-colors"
                      >
                        {GYM_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={GYM_INFO.phoneHref}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-white/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A]"
                >
                  <Phone className="h-4 w-4 text-[#C4F82A]" />
                  Call Now
                </a>
                <a
                  href={GYM_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-[#C4F82A] px-5 py-3 text-sm font-semibold text-[#0A0B0D] whitespace-nowrap transition-colors hover:bg-[#D4FF52] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4F82A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>

              <a
                href={GYM_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#B0B6C2] hover:text-white transition-colors"
              >
                <Navigation className="h-4 w-4 text-[#C4F82A]" />
                Get turn-by-turn directions on Google Maps
              </a>
            </div>

            <div className="lg:col-span-7">
              <GymMap />
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#8C93A0] sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="font-display text-lg font-extrabold tracking-wide text-white">
                V FITNESS
              </span>
              <span>© {new Date().getFullYear()} V Fitness, Sayan</span>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="#programs" className="hover:text-white transition-colors">
                Programs
              </a>
              <a href="#why-us" className="hover:text-white transition-colors">
                Why Us
              </a>
              <a href="#plans" className="hover:text-white transition-colors">
                Plans
              </a>
              <a href="#trial" className="hover:text-white transition-colors">
                Free Trial
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
