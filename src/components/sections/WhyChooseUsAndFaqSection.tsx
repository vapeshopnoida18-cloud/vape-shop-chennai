"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/data/catalog";

const WHY_CARDS = [
  {
    title: "100% Genuine Guaranteed",
    description:
      "Scan the security hologram scratch sticker on every product package directly on brand official websites.",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "30–60 Mins Express Delivery",
    description:
      "Our express local courier network delivers straight to your doorstep across Chennai in 30 to 60 minutes.",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: "100% Discreet Packaging",
    description:
      "Orders are packed in completely plain, secure, unbranded packaging with tamper seals to protect privacy.",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
];

export function WhyChooseUsAndFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-slate-200 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Why Choose Us */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
            Unmatched Quality
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
            Why Vape Shop Chennai Is Your Trusted Choice
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Every single piece is backed by our zero-counterfeit commitment and
            genuine QR verification.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {WHY_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#d3a916]"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#d3a916]/15 text-[#8a6b05]">
                {card.icon}
              </div>
              <h3 className="mt-4 text-base font-extrabold text-[#0f2433]">
                {card.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div id="faq" className="mx-auto mt-16 max-w-4xl scroll-mt-24">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-3.5 py-1 text-xs font-bold text-[#7c6106]">
              ? Got Questions?
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
              Vape Shop Chennai — Frequently Asked Questions (FAQ)
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Details regarding ordering, authentic products, and same-day
              delivery in Chennai.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border bg-white transition ${
                    isOpen ? "border-[#d3a916]" : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="flex items-center gap-3 text-sm font-extrabold text-[#0f2433]">
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d3a916]/20 text-[#8a6b05]"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span>{item.question}</span>
                    </span>
                    <span
                      className="text-lg font-bold text-[#9a7808]"
                      aria-hidden="true"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    className={`px-5 pb-4 pl-14 text-xs leading-relaxed text-slate-600 sm:text-sm ${
                      isOpen ? "block" : "hidden"
                    }`}
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
