import type { Metadata } from "next";
import Link from "next/link";
import type { BreadcrumbList, CollectionPage, WithContext } from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { LocationProductsStrip } from "@/components/sections/LocationProductsStrip";
import { seoConfig } from "@/config/seo";
import {
  CHENNAI_HUBS,
  CHENNAI_LOCALITIES,
  LOCATION_ZONES,
} from "@/data/locations";

const pageTitle = `Chennai Store Locations & Express Hubs | ${seoConfig.brandName}`;
const pageDescription =
  "Explore Vape Shop Chennai express delivery hubs across T. Nagar, Anna Nagar, Adyar, Velachery, Nungambakkam, OMR, and ECR. Check pincodes, ETAs, and available products.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/locations",
  },
  openGraph: {
    type: "website",
    locale: seoConfig.locale,
    siteName: seoConfig.brandName,
    title: pageTitle,
    description: pageDescription,
    url: `${seoConfig.siteUrl}/locations`,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function LocationsPage() {
  const baseUrl = seoConfig.siteUrl;
  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl ? `${baseUrl}/` : "/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Chennai Locations",
        item: baseUrl ? `${baseUrl}/locations` : "/locations",
      },
    ],
  };

  const collectionJsonLd: WithContext<CollectionPage> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pageTitle,
    description: pageDescription,
    ...(baseUrl ? { url: `${baseUrl}/locations` } : {}),
    inLanguage: seoConfig.language,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([collectionJsonLd, breadcrumbJsonLd]).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
      <Header />
      <main className="flex-1 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#0f2433]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#9a7808]">
                Chennai Locations
              </li>
            </ol>
          </nav>

          {/* Top Pill + H1 */}
          <div className="mt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-3.5 py-1 text-xs font-bold text-[#7c6106]">
              ✦ Local Express Hub Network • {CHENNAI_LOCALITIES.length}{" "}
              Chennai Delivery Areas
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2433] sm:text-4xl lg:text-5xl">
              {seoConfig.brandName} —{" "}
              <span className="text-[#9a7808]">
                Store Locations &amp; Express Hubs
              </span>
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              We operate dedicated local dispatch routes across Chennai to
              deliver authentic, QR-verified devices within 25 to 60 minutes.
              Select your neighborhood below to check pin code coverage,
              estimated delivery times, and key landmarks.
            </p>
          </div>

          {/* 9 Hub Cards Grid */}
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CHENNAI_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/locations/${hub.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#d3a916] hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-lg font-extrabold text-[#0f2433] group-hover:text-[#9a7808]">
                      {hub.name}
                    </h2>
                    <span className="shrink-0 rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-2.5 py-1 text-[11px] font-bold text-[#7c6106]">
                      ⏱ {hub.eta}
                    </span>
                  </div>

                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#9a7808]">
                    <span aria-hidden="true">📍</span>
                    <span>{hub.corridor}</span>
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {hub.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                    Pincodes Covered:
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {hub.pincodes.map((pin) => (
                      <span
                        key={pin}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-[#0f2433]"
                      >
                        {pin}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                    Key Areas:
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{hub.keyAreas}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Complete Chennai Coverage Directory */}
          <section className="mt-16 border-t border-slate-200 pt-12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
              Complete Chennai Coverage Directory
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
              All {CHENNAI_LOCALITIES.length} Chennai Delivery Locations
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Click any Chennai locality below for dedicated delivery timing,
              pin code coverage, and local stock availability.
            </p>

            <div className="mt-8 space-y-6">
              {LOCATION_ZONES.map((zone) => {
                const areas = CHENNAI_LOCALITIES.filter(
                  (loc) => loc.zone === zone
                );
                return (
                  <div
                    key={zone}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                      <h3 className="text-base font-extrabold text-[#0f2433] sm:text-lg">
                        {zone}
                      </h3>
                      <span className="rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-3 py-1 text-xs font-bold text-[#7c6106]">
                        {areas.length} Areas
                      </span>
                    </div>

                    <div className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                      {areas.map((area) => (
                        <Link
                          key={area.slug}
                          href={`/locations/${area.slug}`}
                          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0f2433] transition hover:border-[#d3a916] hover:bg-[#d3a916]/5"
                        >
                          <span>{area.name}</span>
                          <span className="text-[#9a7808]" aria-hidden="true">
                            →
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Bottom Products Showcase */}
          <LocationProductsStrip />
        </div>
      </main>
      <Footer />
    </>
  );
}
