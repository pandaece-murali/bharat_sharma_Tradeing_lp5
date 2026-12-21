"use client";

import React, { useEffect, useState } from "react";
import { ACADEMY_LINKS, FAQS } from "../data/academyData";

interface OptinModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: "Offline" | "Online" | "Video Course";
}

export function OptinModal({
  isOpen,
  onClose,
  defaultMode = "Online",
}: OptinModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [mode, setMode] = useState<"Offline" | "Online" | "Video Course">(
    defaultMode
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-lg rounded-2xl border border-[#E5BE4B]/35 bg-[#101010] p-6 sm:p-8 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-gray-300 hover:bg-white/10 hover:text-white transition"
        >
          ✕
        </button>

        {!submitted ? (
          <>
            <div className="mb-5 text-center">
              <span className="inline-block rounded-full border border-[#E5BE4B]/40 bg-[#E5BE4B]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#F3D574]">
                Special ₹299 • 1:1 Strategy Session
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-white">
                Book Your 1:1 Trading Session
              </h3>
              <p className="mt-1.5 text-sm text-gray-300">
                Reserve your 1-on-1 trading audit &amp; strategy session for
                just ₹299—plus get our Free Market Analysis E-book &amp;
                Brochure.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-300">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#E5BE4B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#E5BE4B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-300">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#E5BE4B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-300">
                  City / Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Your city or location"
                  className="w-full rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#E5BE4B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-gray-300">
                  Preferred Learning Mode
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Offline", "Online", "Video Course"] as const).map(
                    (option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setMode(option)}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                          mode === option
                            ? "border-[#E5BE4B] bg-[#E5BE4B]/20 text-[#F3D574]"
                            : "border-white/15 bg-white/5 text-gray-300 hover:border-white/30"
                        }`}
                      >
                        {option}
                      </button>
                    )
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="btn-gold mt-2 w-full rounded-lg px-5 py-3.5 text-sm sm:text-base font-extrabold tracking-tight cursor-pointer"
              >
                Book My 1:1 Session — Just ₹299 →
              </button>

              <p className="text-center text-[11px] text-gray-400">
                We respect your privacy. Your details are safe with us.
              </p>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-2xl text-emerald-400">
              ✓
            </div>
            <h3 className="font-display text-2xl font-extrabold text-white">
              You&apos;re Registered, {name || "Trader"}!
            </h3>
            <p className="mt-2 text-sm text-gray-300">
              We&apos;ve received your request for{" "}
              <span className="font-semibold text-[#F3D574]">{mode}</span>{" "}
              training. Our team will send the Free Market Analysis E-book &amp;
              Brochure to <span className="text-white">{email}</span>.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={ACADEMY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold rounded-lg px-5 py-3 text-sm font-bold"
              >
                Chat on WhatsApp Now
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-gray-200 hover:bg-white/10 transition cursor-pointer"
              >
                Back to Page
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function CountdownTimer() {
  const [secondsLeft, setSecondsLeft] = useState(23 * 3600 + 59 * 60 + 42);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 24 * 3600));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <span className="font-mono font-extrabold text-[#F3D574] tracking-wider">
      {hrs}:{mins}:{secs}
    </span>
  );
}

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-8 max-w-2xl space-y-3 text-left">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className="rounded-xl border border-white/12 bg-white/[0.03] overflow-hidden transition-colors hover:border-[#E5BE4B]/40"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-white hover:bg-white/[0.03] transition cursor-pointer"
            >
              <span>{item.q}</span>
              <span
                className={`text-[#F3D574] text-lg leading-none transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-white/10 px-5 py-3.5 text-sm leading-relaxed text-gray-300">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function StickyBottomBar({ onCtaClick }: { onCtaClick: () => void }) {
  const [secondsLeft, setSecondsLeft] = useState(23 * 3600 + 59 * 60 + 42);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 24 * 3600));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 border-t border-[#E5BE4B]/60 bg-black/95 backdrop-blur-md px-4 py-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.85)]">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="text-center">
            <div className="font-mono text-base sm:text-xl font-extrabold text-[#F3D574]">
              {hrs}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-gray-400">
              Hrs
            </div>
          </div>
          <span className="text-gray-500 font-bold">:</span>
          <div className="text-center">
            <div className="font-mono text-base sm:text-xl font-extrabold text-[#F3D574]">
              {mins}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-gray-400">
              Mins
            </div>
          </div>
          <span className="text-gray-500 font-bold">:</span>
          <div className="text-center">
            <div className="font-mono text-base sm:text-xl font-extrabold text-[#F3D574]">
              {secs}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-gray-400">
              Secs
            </div>
          </div>
          <span className="hidden md:inline-block text-xs text-gray-300 border-l border-white/15 pl-4">
            Special ₹299 1:1 Session • Free Prop-Firm Bonus
          </span>
        </div>

        <button
          type="button"
          onClick={onCtaClick}
          className="btn-gold shrink-0 rounded-lg px-4 sm:px-6 py-2.5 font-display text-xs sm:text-sm font-extrabold cursor-pointer"
        >
          Book 1:1 Session — ₹299 →
        </button>
      </div>
    </div>
  );
}
