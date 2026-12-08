"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { seoConfig } from "@/config/seo";
import { useDynamicContact } from "@/components/providers/DynamicContactProvider";
import { formatInr, type CatalogItem } from "@/data/catalog";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function ProductDetailClient({ product }: { product: CatalogItem }) {
  const { buildProductWaHref } = useDynamicContact();
  const [selectedVariant, setSelectedVariant] = useState(
    product.flavorsOrVariants[0] ?? "Standard"
  );
  const clientOrigin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => ""
  );

  const saveAmount = Math.max(0, product.mrp - product.price);
  const discountPct =
    product.mrp > 0 ? Math.round((saveAmount / product.mrp) * 100) : 0;

  const waHref = buildProductWaHref({
    name: product.name,
    price: formatInr(product.price),
    slug: product.slug,
    variant: selectedVariant,
    origin: clientOrigin,
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md bg-[#0f2433] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#d3a916]">
          Brand: {product.brand}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
          <span
            className="h-2 w-2 rounded-full bg-emerald-600"
            aria-hidden="true"
          />
          In Stock in Chennai
        </span>
      </div>

      <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl lg:text-4xl">
        {product.name}
      </h1>

      <p className="mt-2 text-xs font-semibold text-[#9a7808]">
        {product.spec}
      </p>

      {/* Price Box */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-3xl font-extrabold text-[#0f2433]">
            {formatInr(product.price)}
          </span>
          <span className="text-base font-medium text-slate-400 line-through">
            {formatInr(product.mrp)}
          </span>
          {saveAmount > 0 && (
            <span className="rounded-lg bg-[#d3a916] px-2.5 py-1 text-xs font-extrabold text-[#0f2433]">
              You Save {formatInr(saveAmount)} ({discountPct}% OFF)
            </span>
          )}
        </div>
        <p className="mt-1.5 text-xs text-slate-600">
          Same-day express delivery across Chennai ({seoConfig.deliveryEta}).
        </p>
      </div>

      {/* Options / Flavors */}
      <div className="mt-5">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
          Available Options / Flavors:
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {product.flavorsOrVariants.map((variant) => {
            const active = variant === selectedVariant;
            return (
              <button
                key={variant}
                type="button"
                onClick={() => setSelectedVariant(variant)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                  active
                    ? "border-[#0f2433] bg-[#0f2433] text-white"
                    : "border-slate-300 bg-white text-[#0f2433] hover:border-[#d3a916]"
                }`}
              >
                {variant}
              </button>
            );
          })}
        </div>
      </div>

      {/* CTAs */}
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={waHref}
          data-whatsapp-link=""
          data-whatsapp-text={`Hi ${seoConfig.brandName}, I want to order ${product.name} (${selectedVariant})`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#d3a916] px-6 py-3.5 text-sm font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Order via WhatsApp</span>
        </a>
        <Link
          href="/contact"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-[#0f2433] transition hover:border-[#d3a916]"
        >
          <span>Quick Inquiry Form</span>
        </Link>
      </div>

      {/* Delivery & Payment Info */}
      <div className="mt-6 space-y-1.5 border-t border-slate-200 pt-4 text-xs text-slate-600">
        <p>
          <strong className="text-[#9a7808]">Chennai Delivery:</strong> 30–60
          Minutes (T. Nagar, Anna Nagar, Adyar, Velachery, OMR, Nungambakkam)
        </p>
        <p>
          <strong className="text-[#0f2433]">Packaging:</strong> Plain,
          unbranded tamper-evident parcel • Adults 21+ only.
        </p>
      </div>
    </div>
  );
}
