import Image from "next/image";
import Link from "next/link";
import { seoConfig } from "@/config/seo";
import { COLLECTION_PAGES } from "@/data/catalog";

const CATEGORY_LINK_MAP: Record<string, string> = {
  "High-Puff Disposable Vapes (5K to 50K)": "/collections/disposable-vapes",
  "Refillable Pod Mod Kits & Systems": "/collections/pod-systems",
  "Nicotine Salt E-Liquids (20mg, 50mg)": "/collections/premium-e-liquids",
  "Freebase Sub-Ohm E-Liquids": "/collections/premium-e-liquids",
  "Original Mesh Replacement Coils": "/collections/coils-and-pods",
  "Leak-Proof Refillable Pod Cartridges": "/collections/coils-and-pods",
  "Starter Vape Kits for Adults": "/collections/starter-kits",
  "Dual Flavor & Boost Mode Devices": "/collections/disposable-vapes",
};

export function Footer() {
  return (
    <footer className="bg-[#0b1b27] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/#top"
              className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm transition hover:opacity-95"
            >
              <Image
                src="/logo.png"
                alt="Vape Shop Chennai"
                width={180}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              {seoConfig.brandName} is a trusted online destination in Tamil
              Nadu for 100% verified, original disposable vapes, refillable pod
              kits, coils, and premium nicotine salts. Serving Chennai
              neighborhoods with rapid 30–60 minute express delivery, unbranded
              discreet tamper-evident packaging, and manufacturer scannable QR
              verification.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {[
                "100% Authentic",
                "30–60m CHN Express",
                "QR Code Verified",
                "Same-Day Dispatch",
              ].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0f2433] px-3 py-2 text-xs font-semibold text-slate-100"
                >
                  <span
                    className="h-2 w-2 rounded-full bg-[#d3a916]"
                    aria-hidden="true"
                  />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Brands */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white">
              <span
                className="h-2 w-2 rounded-full bg-[#d3a916]"
                aria-hidden="true"
              />
              Top Brands Chennai
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              {seoConfig.topBrands.map((brand) => (
                <li key={brand}>
                  <Link
                    href="/products"
                    className="transition hover:text-[#d3a916]"
                  >
                    {brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white">
              <span
                className="h-2 w-2 rounded-full bg-[#d3a916]"
                aria-hidden="true"
              />
              Categories
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              {seoConfig.footerCategories.map((category) => (
                <li key={category}>
                  <Link
                    href={CATEGORY_LINK_MAP[category] ?? "/products"}
                    className="transition hover:text-[#d3a916]"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Chennai Express Hubs */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white">
              <span
                className="h-2 w-2 rounded-full bg-[#d3a916]"
                aria-hidden="true"
              />
              Chennai Express Hubs
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              {seoConfig.serviceAreas.slice(0, 9).map((hub) => (
                <li key={hub.slug}>
                  <Link
                    href={`/locations/${hub.slug}`}
                    className="inline-flex items-center gap-1.5 transition hover:text-[#d3a916]"
                  >
                    <span className="text-[#d3a916]" aria-hidden="true">
                      •
                    </span>
                    <span>
                      Vape Delivery {hub.name} ({hub.eta})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trending Searches */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#d3a916]">
            Popular Chennai Categories • 100% Authentic Stock
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {COLLECTION_PAGES.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="rounded-lg border border-[#d3a916]/30 bg-[#0f2433] px-3 py-1.5 text-[11px] font-semibold text-[#d3a916] transition hover:border-[#d3a916] hover:text-white"
              >
                {col.category} Chennai
              </Link>
            ))}
            {seoConfig.trendingSearches.map((term) => (
              <Link
                key={term}
                href="/products"
                className="rounded-lg border border-white/10 bg-[#0f2433] px-3 py-1.5 text-[11px] font-medium text-slate-300 transition hover:border-[#d3a916]/60 hover:text-white"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Age Notice */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {seoConfig.brandName}.{" "}
            {seoConfig.ageNotice}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/products" className="hover:text-[#d3a916]">
              All Products
            </Link>
            <Link href="/locations" className="hover:text-[#d3a916]">
              Delivery Areas
            </Link>
            <Link href="/#faq" className="hover:text-[#d3a916]">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-[#d3a916]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
