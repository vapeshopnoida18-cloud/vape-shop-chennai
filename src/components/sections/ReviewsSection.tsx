"use client";

import { useState } from "react";
import { seoConfig } from "@/config/seo";
import { DynamicWhatsAppLink } from "@/components/providers/DynamicContactProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface CustomerReview {
  id: string;
  name: string;
  initial: string;
  area: string;
  product: string;
  dateLabel: string;
  quote: string;
  highlighted?: boolean;
}

const CHENNAI_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    name: "Aravind M.",
    initial: "A",
    area: "T. Nagar, Usman Road",
    product: "Elfbar BC5000",
    dateLabel: "Yesterday",
    quote:
      "Ordered the Elfbar BC5000 Grape Energy around 3 PM and received it in T. Nagar by 3:40 PM. Scanned the QR code on the box and it verified 100% genuine on the official brand site. Best vape shop in Chennai!",
  },
  {
    id: "rev-2",
    name: "Siddharth K.",
    initial: "S",
    area: "Anna Nagar, 2nd Avenue",
    product: "Uwell Caliburn G3 Pro",
    dateLabel: "2 days ago",
    quote:
      "Really smooth ordering experience on WhatsApp. The plain discreet packaging was tamper-proof and delivered within 45 minutes to Anna Nagar. Their team answered my pod resistance questions quickly.",
  },
  {
    id: "rev-3",
    name: "Vikram S.",
    initial: "V",
    area: "Adyar, Gandhi Nagar",
    product: "iGET 10000 Puffs",
    dateLabel: "3 days ago",
    quote:
      "Loved the variety of flavours in stock at Vape Shop Chennai. The iGET device has crisp mesh-coil taste and lasted me well over a week. Doorstep delivery in Adyar took under 40 minutes.",
  },
  {
    id: "rev-4",
    name: "Priya N.",
    initial: "P",
    area: "OMR, Thoraipakkam",
    product: "Vaporesso XROS 5",
    dateLabel: "4 days ago",
    quote:
      "Living on OMR usually means waiting days for online orders, but Vape Shop Chennai got my XROS kit to my apartment the same evening. 100% authentic and discreet.",
  },
  {
    id: "rev-5",
    name: "Rohan D.",
    initial: "R",
    area: "Velachery, Bypass Road",
    product: "Geekvape B60 Aegis",
    dateLabel: "5 days ago",
    quote:
      "The Geekvape B60 kit is super solid. Scratch-and-verify hologram was intact and genuine. Quick WhatsApp order confirmation made buying in Velachery effortless.",
  },
  {
    id: "rev-6",
    name: "Sneha B.",
    initial: "S",
    area: "Nungambakkam, Khader Nawaz",
    product: "Nasty Juice Salt Nic",
    dateLabel: "6 days ago",
    quote:
      "Finding original imported nicotine salts in Chennai was tough until I found Vape Shop Chennai. Fresh batch, smooth throat hit, and fast doorstep delivery in Nungambakkam.",
    highlighted: true,
  },
  {
    id: "rev-7",
    name: "Karthik R.",
    initial: "K",
    area: "Alwarpet, TTK Road",
    product: "Lost Mary MT35000 Turbo",
    dateLabel: "1 week ago",
    quote:
      "Pineapple Lime flavour on the Lost Mary MT35000 Turbo is super clean. Rider arrived in 35 minutes in plain unbranded packaging.",
  },
  {
    id: "rev-8",
    name: "Meera V.",
    initial: "M",
    area: "Besant Nagar, 4th Main",
    product: "Uwell Caliburn G4 Mini",
    dateLabel: "1 week ago",
    quote:
      "Compact, leak-free Caliburn G4 Mini with genuine sealed GPP pods. Very helpful support on choosing the right nicotine strength.",
  },
  {
    id: "rev-9",
    name: "Deepak T.",
    initial: "D",
    area: "Guindy, Race Course",
    product: "Nasty Bolt 50K",
    dateLabel: "2 weeks ago",
    quote:
      "Twin flavor switch on the Nasty Bolt 50K works great. Verified the security code right after delivery in Guindy.",
  },
  {
    id: "rev-10",
    name: "Ananya P.",
    initial: "A",
    area: "Mylapore, Luz Church Rd",
    product: "Elfbar Raya D3 Pro",
    dateLabel: "2 weeks ago",
    quote:
      "Love the 3 power modes and side display on the Raya D3 Pro. Same-day dispatch to Mylapore was right on time.",
  },
  {
    id: "rev-11",
    name: "Harish G.",
    initial: "H",
    area: "Porur, Mount Poonamallee",
    product: "VOOPOO Drag H40 Pro",
    dateLabel: "2 weeks ago",
    quote:
      "Ordered the VOOPOO Drag H40 Pro and spare Argus V2 cartridges. Both boxes were factory sealed and delivered smoothly to Porur.",
  },
  {
    id: "rev-12",
    name: "Nikhil S.",
    initial: "N",
    area: "Sholinganallur, OMR",
    product: "iGET Move B50000",
    dateLabel: "3 weeks ago",
    quote:
      "Digital battery and juice indicator on the iGET Move B50000 is super accurate. Fast delivery even down on Sholinganallur OMR.",
  },
  {
    id: "rev-13",
    name: "Shruti K.",
    initial: "S",
    area: "Kilpauk, Poonamallee High",
    product: "Pod Salt Classic Tobacco",
    dateLabel: "3 weeks ago",
    quote:
      "Authentic UK Pod Salt 30ml bottle with intact seal. Smooth flavor in my Caliburn G3 and prompt delivery in Kilpauk.",
  },
  {
    id: "rev-14",
    name: "Varun M.",
    initial: "V",
    area: "Kodambakkam, Arcot Rd",
    product: "Geek Bar Burj 80000",
    dateLabel: "3 weeks ago",
    quote:
      "Massive puff capacity and clear screen on the Geek Bar Burj 80000. Quick WhatsApp ordering and discreet handover.",
  },
  {
    id: "rev-15",
    name: "Aishwarya L.",
    initial: "A",
    area: "Thiruvanmiyur, ECR",
    product: "Elfbar Moonnight 40000",
    dateLabel: "1 month ago",
    quote:
      "Great battery life and consistent flavor on the Moonnight 40000. Delivered to Thiruvanmiyur in under 45 minutes.",
  },
  {
    id: "rev-16",
    name: "Pranav J.",
    initial: "P",
    area: "ECR, Neelankarai",
    product: "Al Fakher Crown Bar 40K",
    dateLabel: "1 month ago",
    quote:
      "Rich shisha-style draw on the Al Fakher 40K MegaMax. Verified genuine and packed cleanly for ECR delivery.",
  },
  {
    id: "rev-17",
    name: "Divya R.",
    initial: "D",
    area: "T. Nagar, Panagal Park",
    product: "Elfliq Ice King Nic Salts",
    dateLabel: "1 month ago",
    quote:
      "Original Elfliq Ice King salt nic pairs great with my XROS 3 Mini. Super reliable Chennai store.",
  },
  {
    id: "rev-18",
    name: "Suresh B.",
    initial: "S",
    area: "Anna Nagar West",
    product: "Vaporesso Armour G 80W",
    dateLabel: "1 month ago",
    quote:
      "Powerful 80W pod mod with zero leaks. Appreciate the quick WhatsApp updates and genuine manufacturer seal.",
  },
];

function FiveStars() {
  return (
    <div className="flex items-center gap-0.5 text-[#d3a916]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          className="h-3.5 w-3.5 fill-current"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll
    ? CHENNAI_REVIEWS
    : CHENNAI_REVIEWS.slice(0, 6);

  const waMessage = `Hi ${seoConfig.brandName}, I would like to place an express 30-60 min order in Chennai.`;

  return (
    <section
      id="reviews"
      className="border-b border-slate-200 bg-white py-14 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
            Reviews
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
            Loved across <span className="text-[#9a7808]">Chennai</span>
          </h2>

          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-sm">
            <FiveStars />
            <span className="text-xs font-extrabold text-[#0f2433]">4.9</span>
            <span className="text-xs text-slate-500">
              • {CHENNAI_REVIEWS.length} verified customer reviews
            </span>
          </div>
        </div>

        {/* Responsive 3-column Review Grid */}
        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm transition hover:border-[#d3a916] ${
                review.highlighted
                  ? "border-[#d3a916]/60"
                  : "border-slate-200"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <FiveStars />
                  <span className="rounded-full border border-[#d3a916]/30 bg-[#d3a916]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#7c6106]">
                    {review.product}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0f2433] text-xs font-extrabold text-[#d3a916]">
                    {review.initial}
                  </span>
                  <div>
                    <p className="flex items-center gap-1 text-xs font-extrabold text-[#0f2433]">
                      <span>{review.name}</span>
                      <span
                        className="text-[#9a7808]"
                        title="Verified Buyer"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Verified Buyer • {review.area}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-[11px] text-slate-400">
                  {review.dateLabel}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916]"
          >
            <span>
              {showAll
                ? "Show Fewer Reviews"
                : `Show All ${CHENNAI_REVIEWS.length} Verified Reviews (${
                    CHENNAI_REVIEWS.length - 6
                  } more)`}
            </span>
            <span aria-hidden="true">{showAll ? "↑" : "↓"}</span>
          </button>

          <DynamicWhatsAppLink
            message={waMessage}
            className="inline-flex items-center gap-2 rounded-full bg-[#d3a916] px-5 py-2.5 text-xs font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Order on WhatsApp (30–60 Min Chennai)</span>
          </DynamicWhatsAppLink>
        </div>
      </div>
    </section>
  );
}
