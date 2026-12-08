import Link from "next/link";
import { COLLECTION_PAGES } from "@/data/catalog";
import { CHENNAI_LOCALITIES, LOCATION_ZONES } from "@/data/locations";

export function ChennaiCoverageSection() {
  return (
    <section
      id="chennai-delivery-directory"
      className="border-b border-slate-200 bg-slate-50/40 py-14 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
              Complete Chennai Local SEO Directory
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
              Vape Shop Chennai —{" "}
              <span className="text-[#9a7808]">
                {CHENNAI_LOCALITIES.length} Express Delivery Locations
              </span>
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              Select your neighborhood below to check pin codes, local dispatch
              hub ETAs (20–60 minutes), and authentic QR-verified stock for
              same-day discreet delivery anywhere in Chennai.
            </p>
          </div>

          <Link
            href="/locations"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#d3a916]/60 bg-white px-4 py-2.5 text-xs font-extrabold text-[#0f2433] shadow-sm transition hover:border-[#d3a916] hover:bg-[#d3a916]/10"
          >
            <span>Explore Interactive Hub Map</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* 4 Zone Cards linking directly to all 55 Chennai location pages */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {LOCATION_ZONES.map((zone) => {
            const areas = CHENNAI_LOCALITIES.filter((loc) => loc.zone === zone);
            return (
              <div
                key={zone}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-extrabold text-[#0f2433] sm:text-base">
                    {zone}
                  </h3>
                  <span className="rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#7c6106]">
                    {areas.length} Areas
                  </span>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {areas.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/locations/${area.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50/70 px-2.5 py-1.5 text-xs font-semibold text-[#0f2433] transition hover:border-[#d3a916] hover:bg-[#d3a916]/10"
                    >
                      <span>{area.name}</span>
                      <span className="text-[10px] text-slate-500">
                        ({area.pincodes[0]})
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Category Collections Quick Strip */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-extrabold text-[#0f2433]">
                Shop Verified Categories at Vape Shop Chennai
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Browse dedicated category pages for disposable vapes, pod
                systems, starter kits, imported nicotine salts, and replacement
                coils.
              </p>
            </div>
            <Link
              href="/products"
              className="shrink-0 text-xs font-extrabold text-[#9a7808] hover:text-[#7c6106]"
            >
              View All 52 Products →
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            {COLLECTION_PAGES.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916] hover:bg-[#d3a916]/10"
              >
                {col.headline} →
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
