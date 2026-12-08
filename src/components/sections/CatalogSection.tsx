"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CATALOG_ITEMS,
  PRODUCT_CATEGORIES,
  formatInr,
  type ProductCategory,
} from "@/data/catalog";
import { useDynamicContact } from "@/components/providers/DynamicContactProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function CatalogSection() {
  const { buildProductWaHref } = useDynamicContact();
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const clientOrigin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => ""
  );

  function toggleSaved(id: string) {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.spec.toLowerCase().includes(q) ||
        item.flavorsOrVariants.some((v) => v.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="products"
      className="border-b border-slate-200 bg-white py-14 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9a7808]">
              <span
                className="inline-block h-2 w-2 rounded-full bg-[#d3a916]"
                aria-hidden="true"
              />
              Verified 100% Authentic Catalog
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
              Trending Devices &amp; Flavors at Vape Shop Chennai
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Showing {filteredItems.length} verified products with same-day
              Chennai dispatch (30–60 Mins Delivery)
            </p>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              Search brand, device, or puffs
            </label>
            <div className="relative">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brand, device, puffs.."
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-[#0f2433] placeholder:text-slate-400 focus:border-[#d3a916] focus:outline-none focus:ring-2 focus:ring-[#d3a916]/30"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Product categories"
        >
          {PRODUCT_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.label)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  isSelected
                    ? "border-[#d3a916] bg-[#d3a916] text-[#0f2433] shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#d3a916]/70"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${
                    isSelected
                      ? "bg-[#0f2433]/15 text-[#0f2433]"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="text-sm font-semibold text-[#0f2433]">
              No matching devices found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-3 rounded-lg bg-[#d3a916] px-4 py-2 text-xs font-bold text-[#0f2433]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredItems.map((item, idx) => {
              const saveAmount = Math.max(0, item.mrp - item.price);
              const discountPct =
                item.mrp > 0 ? Math.round((saveAmount / item.mrp) * 100) : 0;
              const isSaved = Boolean(savedIds[item.id]);
              const orderHref = buildProductWaHref({
                name: item.name,
                price: formatInr(item.price),
                slug: item.slug,
                origin: clientOrigin,
              });

              return (
                <article
                  key={item.id}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-[#d3a916] hover:shadow-md"
                >
                  {/* Image with % OFF badge & Heart */}
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-50">
                    {discountPct > 0 && (
                      <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-[#0f2433] px-2.5 py-1 text-[10px] font-extrabold text-[#d3a916]">
                        {discountPct}% OFF
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleSaved(item.id)}
                      aria-label={
                        isSaved
                          ? `Remove ${item.name} from saved`
                          : `Save ${item.name}`
                      }
                      aria-pressed={isSaved}
                      className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-sm transition hover:text-[#9a7808]"
                    >
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill={isSaved ? "#d3a916" : "none"}
                        stroke={isSaved ? "#d3a916" : "currentColor"}
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>

                    <Link
                      href={`/products/${item.slug}`}
                      className="block h-full w-full"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        priority={idx < 4}
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </Link>
                  </div>

                  {/* Card Body */}
                  <div className="mt-3.5 flex flex-1 flex-col">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9a7808]">
                      {item.brand} • {item.category}
                    </p>

                    <Link
                      href={`/products/${item.slug}`}
                      className="mt-1 line-clamp-2 text-sm font-extrabold leading-snug text-[#0f2433] transition hover:text-[#9a7808]"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>

                    {/* Price & In Stock */}
                    <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-extrabold text-[#0f2433]">
                          {formatInr(item.price)}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400 line-through">
                          {formatInr(item.mrp)}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <span aria-hidden="true">✓</span> In Stock
                      </span>
                    </div>

                    {/* Bottom Action Buttons */}
                    <div className="mt-3 grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      <Link
                        href={`/products/${item.slug}`}
                        className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                      >
                        Details
                      </Link>
                      <a
                        href={orderHref}
                        data-whatsapp-link=""
                        data-whatsapp-text={`Hi, I want to order ${item.name} (${formatInr(item.price)})`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#d3a916] px-3 py-2 text-xs font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        <span>Order</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
