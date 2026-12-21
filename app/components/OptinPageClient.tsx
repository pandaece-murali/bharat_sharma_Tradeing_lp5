"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ACADEMY_LINKS,
  CURRICULUM_CARDS,
  IS_FOR_YOU,
  LEARNING_MODES,
  NOT_FOR_YOU,
  ORIENTATION_OUTCOMES,
  PAIN_POINTS,
  PROOF_HIGHLIGHTS,
  TESTIMONIALS,
} from "../data/academyData";
import {
  CountdownTimer,
  FaqAccordion,
  OptinModal,
  Reveal,
  StickyBottomBar,
} from "./OptinInteractive";
import {
  ArrowRightIcon,
  AwardIcon,
  ChartTrendIcon,
  CheckCircleIcon,
  ClockIcon,
  LockIcon,
  MessageCircleIcon,
  PlayIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  UsersIcon,
  VolumeIcon,
  XCircleIcon,
} from "./Icons";

export default function OptinPageClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"Offline" | "Online" | "Video Course">(
    "Online"
  );

  const openModal = (mode: "Offline" | "Online" | "Video Course" = "Online") => {
    setModalMode(mode);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* SECTION 1: HERO (DARK + GOLD GLOW) */}
      <section className="gold-glow-top relative border-b border-white/10 px-4 pt-6 pb-16 sm:pt-8 sm:pb-20">
        <div className="mx-auto max-w-4xl text-center">
          {/* Top Brand & Quick Actions */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/nav.png"
                alt="Traders Trusted Academy"
                width={32}
                height={32}
                className="h-8 w-auto rounded object-contain"
              />
              <span className="font-display text-sm sm:text-base font-bold tracking-wide text-[#F3D574]">
                Traders Trusted Academy
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href={ACADEMY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-200 hover:border-[#E5BE4B]/60 hover:text-[#F3D574] transition"
              >
                <MessageCircleIcon className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => openModal("Online")}
                className="btn-gold inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-extrabold cursor-pointer"
              >
                <span>Book 1:1 Session — ₹299</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Pill Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5BE4B]/40 bg-[#E5BE4B]/10 px-4 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#F3D574]">
            <SparklesIcon className="w-3.5 h-3.5" />
            <span>Special Offer • ₹299 1:1 Trading Strategy Session</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight text-white">
            Stop Guessing Every Trade. Master{" "}
            <span className="text-[#F3D574]">
              The 1 Wave Analysis Setup That Works in Any Market
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-gray-300">
            Learn the exact institutional strategies used by 5,000+ successful
            traders worldwide across Stocks, Forex, Crypto, Options, Gold &amp;
            Indices—taught live by NISM-qualified mentor Bharat Sharma.
          </p>

          {/* Hero Video / Visual Card */}
          <div
            onClick={() => openModal("Online")}
            className="group relative mx-auto mt-8 max-w-2xl cursor-pointer overflow-hidden rounded-2xl border border-[#E5BE4B]/35 bg-[#121212] shadow-2xl"
          >
            <div className="relative aspect-video w-full">
              <Image
                src="/images/main.jpg"
                alt="Traders Trusted Academy Live Market Training"
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover opacity-90 transition duration-300 group-hover:scale-[1.02]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />

              {/* Top-right Unmute Badge */}
              <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                <VolumeIcon className="w-3.5 h-3.5 text-[#F3D574]" />
                <span>Tap to Unmute &amp; Watch Preview</span>
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <span className="absolute h-20 w-20 rounded-full bg-[#E5BE4B]/40 animate-ping" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#E5BE4B] text-black shadow-xl transition group-hover:scale-110">
                    <PlayIcon className="w-7 h-7 ml-0.5" />
                  </div>
                </div>
                <span className="mt-3 rounded-full bg-black/70 px-4 py-1 text-xs font-semibold text-[#F3D574]">
                  Watch Live Market Orientation Preview
                </span>
              </div>
            </div>
          </div>

          {/* Hero CTA */}
          <div className="mt-8 flex flex-col items-center">
            <div className="flex w-full max-w-xl flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openModal("Online")}
                className="btn-gold inline-flex w-full sm:w-auto flex-1 items-center justify-center gap-2 rounded-lg px-6 py-4 font-display text-base sm:text-lg font-extrabold cursor-pointer"
              >
                <span>Book 1:1 Strategy Session — Just ₹299</span>
                <ArrowRightIcon className="w-5 h-5" />
              </button>
              <a
                href={ACADEMY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-4 font-display text-sm sm:text-base font-bold text-white hover:border-[#E5BE4B]/60 hover:text-[#F3D574] transition"
              >
                <MessageCircleIcon className="w-5 h-5 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
            <p className="mt-3 text-xs text-gray-400">
              Small batches • Live doubt-clears • Recorded sessions available
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHO IS THIS FOR? (WHITE) */}
      <section className="bg-white px-4 py-16 sm:py-20 text-gray-900">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
            Who Is This For?
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Card: IS For You */}
            <div className="rounded-2xl border border-emerald-200/80 bg-[#F4FBF6] p-6 sm:p-7 shadow-sm">
              <h3 className="text-center font-display text-lg font-bold text-gray-950">
                This IS For You If...
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-gray-700">
                {IS_FOR_YOU.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Card: NOT For You */}
            <div className="rounded-2xl border border-rose-200/80 bg-[#FFF5F5] p-6 sm:p-7 shadow-sm">
              <h3 className="text-center font-display text-lg font-bold text-gray-950">
                This Is NOT For You If...
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-gray-700">
                {NOT_FOR_YOU.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <XCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-sm sm:text-base text-gray-600">
            Whether you&apos;re a complete beginner or an experienced trader
            struggling with consistency, TTA gives you a rule-based, real-market
            system.
          </p>

          <div className="mt-6 flex flex-col items-center">
            <button
              type="button"
              onClick={() => openModal("Online")}
              className="btn-gold w-full max-w-md rounded-lg px-6 py-3.5 font-display text-sm sm:text-base font-extrabold cursor-pointer"
            >
              Join TTA Pro Now — Reserve Your Seat →
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHAT'S STOPPING YOU FROM CONSISTENT TRADING? (DARK + GOLD GLOW, 5 WHITE CARDS 3+2) */}
      <section className="gold-glow-bg px-4 py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            What&apos;s Stopping You From{" "}
            <span className="text-[#F3D574]">Consistent Profits</span> Right Now?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-gray-300">
            Most traders don&apos;t fail because they lack effort—they fail
            because they&apos;re trading retail patterns against institutional
            liquidity.
          </p>

          {/* 3 + 2 Centered White Cards */}
          <div className="mt-10 flex flex-wrap justify-center gap-5 text-left">
            {PAIN_POINTS.map((card, idx) => (
              <Reveal
                key={card.title}
                delay={idx * 90}
                className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] overflow-hidden rounded-xl bg-white text-gray-900 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <div className="relative h-40 w-full bg-[#111]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover opacity-65"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30 p-4 flex flex-col justify-end">
                    <span className="inline-block w-fit rounded bg-[#E5BE4B] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black">
                      {card.badge}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
                      <ChartTrendIcon className="w-4 h-4" />
                      <span>Institutional Edge</span>
                    </div>
                    <h3 className="font-display text-base font-extrabold text-gray-950">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-600">
                      {card.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal("Online")}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 hover:text-amber-600 transition cursor-pointer"
                  >
                    <span>Explore Module</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-sm sm:text-base text-gray-300">
            Real-market training, lifetime mentorship, and prop-firm readiness—all
            in one structured academy.{" "}
            <span className="font-semibold text-white">
              Stop guessing and start trading with institutional precision.
            </span>
          </p>

          <div className="mt-6 flex flex-col items-center">
            <button
              type="button"
              onClick={() => openModal("Online")}
              className="btn-gold w-full max-w-md rounded-lg px-6 py-4 font-display text-sm sm:text-base font-extrabold cursor-pointer"
            >
              Join TTA Pro Now — Book Free Orientation →
            </button>
            <p className="mt-2 text-xs text-gray-400">
              Includes Free Market Analysis E-book &amp; Course Brochure
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT WE TEACH / CURRICULUM (DARK + GOLD GLOW, 6 WHITE CARDS 3x2) */}
      <section className="gold-glow-bg border-t border-white/10 px-4 py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            We Teach You To Read The Market{" "}
            <span className="text-[#F3D574]">Like Institutions</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-gray-300">
            Core tools, institutional frameworks, and payoff-focused strategies
            that professional traders use daily.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
            {CURRICULUM_CARDS.map((card, idx) => (
              <Reveal
                key={card.title}
                delay={idx * 80}
                className="overflow-hidden rounded-xl bg-white text-gray-900 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <div className="relative h-40 w-full overflow-hidden bg-gray-900">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600">
                      <ChartTrendIcon className="w-4 h-4" />
                      <span>Institutional Edge</span>
                    </div>
                    <h3 className="font-display text-base font-extrabold text-gray-950">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-600">
                      {card.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal("Online")}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gray-900 hover:text-amber-600 transition cursor-pointer"
                  >
                    <span>Explore Module</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center">
            <button
              type="button"
              onClick={() => openModal("Online")}
              className="btn-gold w-full max-w-md rounded-lg px-6 py-4 font-display text-sm sm:text-base font-extrabold cursor-pointer"
            >
              Get Full Curriculum &amp; Free Brochure →
            </button>
            <p className="mt-2 text-xs text-gray-400">
              Covers Stocks • Forex • Crypto • Options • Gold • Indices
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: TRUSTED BY 5,000+ TRADERS / COMMUNITY STORIES (PURE BLACK, 3+2 CARDS) */}
      <section className="bg-[#050505] border-t border-white/10 px-4 py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            Trusted by <span className="text-[#F3D574]">5,000+ Traders</span>{" "}
            Worldwide
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-gray-300">
            600+ Google Reviews • 5-Star Trustpilot Rating • Real Community
            Success Stories
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5 text-left">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal
                key={t.name}
                delay={idx * 90}
                className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] rounded-xl border border-white/12 bg-white/[0.04] p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E5BE4B]/40"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-full border border-[#E5BE4B]/35 bg-[#E5BE4B]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#F3D574]">
                      {t.tag}
                    </span>
                    <div className="flex items-center gap-0.5 text-[#F3D574]">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <StarIcon key={star} className="w-3.5 h-3.5" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-200">
                    {t.quote}
                  </p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 text-xs font-bold text-white">
                  {t.name}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => openModal("Online")}
              className="btn-gold w-full max-w-md rounded-lg px-6 py-4 font-display text-sm sm:text-base font-extrabold cursor-pointer"
            >
              Join The #1 Trader Community →
            </button>
            <a
              href={ACADEMY_LINKS.trustpilot}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#F3D574] underline underline-offset-4 hover:text-white"
            >
              Read Verified Reviews on Trustpilot →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 6: MEET BHARAT SHARMA (WHITE) */}
      <section className="bg-white px-4 py-16 sm:py-20 text-gray-900">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
              Meet Bharat Sharma
            </h2>
            <p className="mt-2 text-sm sm:text-base font-medium text-gray-600">
              Founder, Mentor &amp; Trader — Traders Trusted Academy
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Portrait */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="animate-float-slow relative h-64 w-64 overflow-hidden rounded-full border-4 border-[#E5BE4B]/60 shadow-xl">
                <Image
                  src="/images/bharat1.jpg"
                  alt="Bharat Sharma - Founder & Mentor"
                  fill
                  sizes="256px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent py-3 text-center">
                  <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#F3D574]">
                    Bharat Sharma
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 w-full max-w-xs text-center">
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-2.5">
                  <AwardIcon className="mx-auto mb-1 w-5 h-5 text-[#D4A734]" />
                  <div className="font-display text-lg font-extrabold text-gray-950">
                    10+
                  </div>
                  <div className="text-[11px] font-medium text-gray-600">
                    Years Experience
                  </div>
                </div>
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-2.5">
                  <UsersIcon className="mx-auto mb-1 w-5 h-5 text-[#D4A734]" />
                  <div className="font-display text-lg font-extrabold text-gray-950">
                    5,000+
                  </div>
                  <div className="text-[11px] font-medium text-gray-600">
                    Students Mentored
                  </div>
                </div>
              </div>
            </div>

            {/* Right Bio */}
            <div className="md:col-span-7 space-y-4 text-sm sm:text-base leading-relaxed text-gray-700">
              <p className="font-display text-lg font-bold text-gray-950">
                &ldquo;A Mentor Should Teach From the Market, Not Just From a
                Book.&rdquo;
              </p>
              <p>
                Bharat Sharma is an <strong>NISM-qualified professional</strong>,
                active trader, and crypto investor with{" "}
                <strong>10+ years of practical experience</strong> across Forex,
                Stock, and Cryptocurrency markets.
              </p>
              <p>
                Having trained <strong>5,000+ students globally</strong>{" "}
                through offline and online classes, his practical live-market
                approach focuses on market structure, risk management, Gold
                &amp; Bitcoin trading—empowering traders to make independent,
                rule-based decisions.
              </p>

              <ul className="space-y-2.5 pt-2 text-sm font-medium text-gray-800">
                <li className="flex items-center gap-2.5">
                  <CheckCircleIcon className="w-4 h-4 shrink-0 text-[#D4A734]" />
                  <span>100% Practical &amp; Live Market Focus</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheckIcon className="w-4 h-4 shrink-0 text-[#D4A734]" />
                  <span>NISM-Qualified Market Professional</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <UsersIcon className="w-4 h-4 shrink-0 text-[#D4A734]" />
                  <span>Lifetime Mentorship, Reviews &amp; Doubt-Clearing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <ChartTrendIcon className="w-4 h-4 shrink-0 text-[#D4A734]" />
                  <span>Prop-Firm Evaluation &amp; Risk Plan Specialist</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openModal("Online")}
              className="btn-gold inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg px-7 py-3.5 font-display text-sm sm:text-base font-extrabold cursor-pointer"
            >
              <span>Meet The Trainer in Live Orientation</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
            <a
              href={ACADEMY_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-gray-300 bg-gray-50 px-5 py-3.5 font-display text-sm font-bold text-gray-900 hover:bg-gray-100 transition"
            >
              <MessageCircleIcon className="w-4 h-4 text-emerald-600" />
              <span>Ask a Question on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 7: 3 LEARNING MODES (WHITE, 2+1 CENTERED CARDS) */}
      <section className="bg-[#FAFAFA] border-t border-gray-200 px-4 py-16 sm:py-20 text-gray-900">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-950">
            3 Learning Modes Available
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-gray-600">
            Pick the format that fits you—in-person, live-online, or self-paced
            video course. Same institutional curriculum, flexible delivery.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-left">
            {LEARNING_MODES.map((mode, idx) => (
              <Reveal
                key={mode.title}
                delay={idx * 100}
                className="w-full sm:w-[calc(50%-12px)] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div>
                  <div className="relative h-44 w-full bg-gray-900">
                    <Image
                      src={mode.image}
                      alt={mode.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-xs font-bold text-[#F3D574]">
                      Mode {mode.step} • {mode.badge}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-extrabold text-gray-950">
                      {mode.title}
                    </h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-gray-700">
                      {mode.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() =>
                      openModal(
                        mode.step === "1"
                          ? "Offline"
                          : mode.step === "2"
                            ? "Online"
                            : "Video Course"
                      )
                    }
                    className="w-full rounded-lg border border-gray-900 bg-gray-950 py-2.5 text-sm font-bold text-[#F3D574] hover:bg-gray-800 transition cursor-pointer"
                  >
                    {mode.cta} →
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center">
            <button
              type="button"
              onClick={() => openModal("Online")}
              className="btn-gold w-full max-w-md rounded-lg px-6 py-4 font-display text-sm sm:text-base font-extrabold cursor-pointer"
            >
              Join TTA Pro Now — Choose Your Mode →
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8: WILL THIS ACTUALLY WORK FOR SOMEONE LIKE ME? (DARK, 3+2 CARDS) */}
      <section className="bg-[#080808] px-4 py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            You Might Be Thinking —{" "}
            <span className="text-[#F3D574]">
              &ldquo;Will This Actually Work For Someone Like Me?&rdquo;
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-gray-300">
            Whether you&apos;re starting from scratch or refining your edge,
            here&apos;s why TTA works across every market condition.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5 text-left">
            {PROOF_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] overflow-hidden rounded-xl border border-white/12 bg-white/[0.04] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E5BE4B]/40"
              >
                <div>
                  <div className="relative h-36 w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 pb-3">
                    <h3 className="font-display text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-300">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => openModal("Online")}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F3D574] hover:text-white transition cursor-pointer"
                  >
                    <span>Reserve Your Seat</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center">
            <button
              type="button"
              onClick={() => openModal("Online")}
              className="btn-gold w-full max-w-md rounded-lg px-6 py-4 font-display text-sm sm:text-base font-extrabold cursor-pointer"
            >
              Join TTA Pro Now →
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 9: EXCLUSIVE BONUS & URGENCY (PURE BLACK) */}
      <section className="bg-[#050505] border-t border-white/10 px-4 py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            Exclusive Bonus for First 3 Students{" "}
            <span className="text-[#F3D574]">If You Join Today</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-300">
            We keep batches small so every trader gets real mentorship and
            one-on-one portfolio reviews.
          </p>

          <div className="mt-8 rounded-2xl border border-[#E5BE4B]/35 bg-white/[0.03] p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
              <ClockIcon className="w-4 h-4 text-[#F3D574]" />
              <span>Free Prop Firm Account Offer Ends In:</span>
            </div>
            <div className="mt-2 text-3xl sm:text-4xl">
              <CountdownTimer />
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                  <AwardIcon className="w-4 h-4 text-[#F3D574]" />
                  <span>Online Students</span>
                </div>
                <div className="mt-1 font-display text-lg font-extrabold text-[#F3D574]">
                  Get a $5,000 Prop Firm Account
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
                  <AwardIcon className="w-4 h-4 text-[#F3D574]" />
                  <span>Offline Students</span>
                </div>
                <div className="mt-1 font-display text-lg font-extrabold text-[#F3D574]">
                  Get a $10,000 Prop Firm Account
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs sm:text-sm text-gray-300">
              Includes Prop Firm Guidance for The 5%ers, FTMO, MyForexFunds &amp;
              more!
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center">
            <button
              type="button"
              onClick={() => openModal("Online")}
              className="btn-gold w-full max-w-md rounded-lg px-6 py-4 font-display text-sm sm:text-base font-extrabold cursor-pointer"
            >
              Claim Your Prop-Firm Bonus &amp; Free Brochure →
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 10: ORIENTATION OUTCOMES + OFFER + FAQ + FOOTER (DARK) */}
      <section className="bg-[#080808] border-t border-white/10 px-4 pt-16 pb-24 text-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
            In This 30-Minute 1:1 Session —{" "}
            <span className="text-[#F3D574]">You Will:</span>
          </h2>

          <div className="mt-8 divide-y divide-white/10 border-y border-white/10 text-left">
            {ORIENTATION_OUTCOMES.map((item) => (
              <div
                key={item}
                className="py-4 text-sm sm:text-base text-gray-200 flex items-start gap-3"
              >
                <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#F3D574]" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Free Brochure Offer Stack */}
          <Reveal className="mt-12 text-center">
            <div className="space-y-2 text-sm sm:text-base font-medium text-gray-200">
              <p>
                30-Minute 1:1 Trading Audit &amp; Strategy Session{" "}
                <span className="font-bold text-red-500">₹5,000/-</span>
              </p>
              <p>
                Complete Wave Analysis &amp; SMC Gameplan{" "}
                <span className="font-bold text-red-500">₹3,000/-</span>
              </p>
              <p>
                Market Analysis E-Book &amp; Course Brochure{" "}
                <span className="font-bold text-red-500">₹2,000/-</span>
              </p>
            </div>

            <div className="mx-auto mt-6 max-w-sm rounded-xl border border-white/60 bg-black/60 px-6 py-6 shadow-2xl">
              <div className="font-display text-base sm:text-lg font-extrabold uppercase tracking-wide text-white">
                TOTAL REAL VALUE:
              </div>
              <div className="mt-1 text-lg font-bold text-gray-300 line-through">
                ₹10,000
              </div>
              <div className="mt-2 font-display text-base sm:text-lg font-bold text-white">
                Your Investment Today:
              </div>
              <div className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#F3D574]">
                ₹299/-
              </div>
            </div>

            <button
              type="button"
              onClick={() => openModal("Online")}
              className="btn-gold mt-7 inline-flex w-full max-w-lg items-center justify-center gap-2 rounded-lg px-6 py-4 font-display text-sm sm:text-base font-extrabold cursor-pointer"
            >
              <span>Book Your 1:1 Strategy Session — Just ₹299</span>
              <ArrowRightIcon className="w-5 h-5" />
            </button>
            <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs text-gray-400">
              <LockIcon className="w-3.5 h-3.5 text-[#F3D574]" />
              <span>
                Hurry — only 3 bonus seats remaining this week •{" "}
                <a
                  href={ACADEMY_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F3D574] underline"
                >
                  Chat on WhatsApp
                </a>
              </span>
            </p>
          </Reveal>

          {/* FAQs */}
          <div className="mt-16">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Everything you need to know about Traders Trusted Academy.
            </p>
            <FaqAccordion />
          </div>

          {/* Footer */}
          <footer className="mt-16 border-t border-white/10 pt-8 text-xs text-gray-400 space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-5 text-gray-300">
              <a
                href={ACADEMY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F3D574]"
              >
                WhatsApp
              </a>
              <a
                href={ACADEMY_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F3D574]"
              >
                Instagram
              </a>
              <a
                href={ACADEMY_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F3D574]"
              >
                YouTube
              </a>
              <a
                href={ACADEMY_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F3D574]"
              >
                Telegram
              </a>
              <a
                href={ACADEMY_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F3D574]"
              >
                Facebook
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-gray-500">
              <span>Disclaimer &amp; Refund Policy</span>
              <span>•</span>
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Cookie Settings</span>
            </div>
            <p className="text-[11px] text-gray-500">
              © 2026 Traders Trusted Academy · All rights reserved
            </p>
          </footer>
        </div>
      </section>

      <StickyBottomBar onCtaClick={() => openModal("Online")} />

      <OptinModal
        key={modalMode}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultMode={modalMode}
      />
    </div>
  );
}
