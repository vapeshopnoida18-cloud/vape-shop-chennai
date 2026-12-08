"use client";

import { useState } from "react";
import Link from "next/link";
import { seoConfig } from "@/config/seo";

export function IntroAndDeliverySection() {
  const [selectedArea, setSelectedArea] = useState<string>(
    seoConfig.serviceAreas[0].name
  );
  const [showAllAreas, setShowAllAreas] = useState(false);

  const activeArea =
    seoConfig.serviceAreas.find((area) => area.name === selectedArea) ??
    seoConfig.serviceAreas[0];

  const visibleAreas = showAllAreas
    ? seoConfig.serviceAreas
    : seoConfig.serviceAreas.slice(0, 12);

  return (
    <section className="border-b border-slate-200 bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          {/* Top Intro Grid */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-3.5 py-1 text-xs font-semibold text-[#7c6106]">
                <span
                  className="h-2 w-2 rounded-full bg-[#d3a916]"
                  aria-hidden="true"
                />
                <span>100% Genuine Vape Shop • Chennai Express Hub</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2433] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                Vape Shop Chennai —{" "}
                <span className="text-[#9a7808]">#1 Authentic Store</span> &amp;
                30-Min Fast Delivery
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Looking for a verified{" "}
                <strong className="font-semibold text-[#0f2433]">
                  vape shop in Chennai
                </strong>
                ? Get 100% genuine disposable vapes (Elf Bar, Lost Mary, iGET,
                Nasty Bolt), refillable pod kits (Caliburn, Vaporesso), coils,
                and premium imported nicotine salts delivered within 30–60
                minutes across Chennai neighborhoods.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#d3a916] px-5 py-3 text-sm font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
                >
                  <span>Explore Bestsellers</span>
                  <span aria-hidden="true">→</span>
                </a>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0f2433] transition hover:border-[#d3a916] hover:bg-[#d3a916]/5"
                >
                  <svg
                    className="h-4 w-4 text-[#9a7808]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>Delivery Zones</span>
                </Link>
              </div>
            </div>

            {/* Right Trust Stat Cards */}
            <div className="grid grid-cols-3 gap-3 lg:col-span-4">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-center">
                <span className="text-xl font-extrabold text-[#9a7808] sm:text-2xl">
                  100%
                </span>
                <span className="mt-1 text-xs font-medium text-slate-600">
                  Authentic
                </span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-center">
                <span className="text-xl font-extrabold text-[#0f2433] sm:text-2xl">
                  30–60m
                </span>
                <span className="mt-1 text-xs font-medium text-slate-600">
                  CHN Delivery
                </span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#d3a916]/50 bg-[#d3a916]/10 p-4 text-center">
                <span className="text-xl font-extrabold text-[#7c6106] sm:text-2xl">
                  QR
                </span>
                <span className="mt-1 text-xs font-medium text-slate-700">
                  Seal Verified
                </span>
              </div>
            </div>
          </div>

          {/* Express Delivery Coverage Strip */}
          <div
            id="locations"
            className="mt-8 border-t border-slate-200 pt-6 scroll-mt-24"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9a7808]">
                  <span
                    className="inline-block h-2 w-2 rounded-full bg-[#d3a916]"
                    aria-hidden="true"
                  />
                  Express 30–60 Minutes Coverage
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-[#0f2433]">
                  Same-Day Delivery Across Chennai Neighborhoods
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAllAreas((prev) => !prev)}
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                >
                  {showAllAreas ? "Show Fewer" : "All Areas >"}
                </button>
                <Link
                  href="/locations"
                  className="rounded-lg bg-[#d3a916] px-4 py-2 text-xs font-extrabold text-[#0f2433] transition hover:bg-[#be9712]"
                >
                  Check My Area
                </Link>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {visibleAreas.map((area) => {
                const isActive = area.name === selectedArea;
                return (
                  <Link
                    key={area.slug}
                    href={`/locations/${area.slug}`}
                    onMouseEnter={() => setSelectedArea(area.name)}
                    onFocus={() => setSelectedArea(area.name)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? "border-[#d3a916] bg-[#d3a916]/15 text-[#0f2433]"
                        : "border-slate-200 bg-white text-slate-700 hover:border-[#d3a916]/60"
                    }`}
                  >
                    <svg
                      className="h-3 w-3 text-[#9a7808]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                    </svg>
                    <span>{area.name}</span>
                    <span className="text-[11px] text-slate-500">
                      ({area.eta})
                    </span>
                  </Link>
                );
              })}
            </div>

            <p className="mt-3 text-xs text-slate-600">
              Selected hub:{" "}
              <Link
                href={`/locations/${activeArea.slug}`}
                className="font-bold text-[#0f2433] underline decoration-[#d3a916]"
              >
                {activeArea.name}
              </Link>{" "}
              ({activeArea.zone}) — Estimated express dispatch:{" "}
              <strong className="text-[#9a7808]">{activeArea.eta}</strong>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
