import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type {
  BreadcrumbList,
  CollectionPage,
  FAQPage,
  ItemList,
  WithContext,
} from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildProductOrderWhatsAppHref, seoConfig } from "@/config/seo";
import {
  CATALOG_ITEMS,
  COLLECTION_PAGES,
  formatInr,
  getCollectionBySlug,
} from "@/data/catalog";
import { CHENNAI_HUBS } from "@/data/locations";

export function generateStaticParams() {
  return COLLECTION_PAGES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) {
    return { title: "Collection Not Found" };
  }

  return {
    title: col.title,
    description: col.description,
    alternates: {
      canonical: `/collections/${col.slug}`,
    },
    openGraph: {
      type: "website",
      locale: seoConfig.locale,
      siteName: seoConfig.brandName,
      title: col.title,
      description: col.description,
      url: `${seoConfig.siteUrl}/collections/${col.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: col.title,
      description: col.description,
    },
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) {
    notFound();
  }

  const items = CATALOG_ITEMS.filter((i) => i.category === col.category);
  const otherCollections = COLLECTION_PAGES.filter((c) => c.slug !== col.slug);
  const baseUrl = seoConfig.siteUrl;

  const faqs = [
    {
      question: `Are ${col.category.toLowerCase()} from Vape Shop Chennai 100% original?`,
      answer: `Yes. Every ${col.category.toLowerCase()} order is dispatched factory-sealed with an unscratched manufacturer QR / security code verifiable directly on the official brand website.`,
    },
    {
      question: `How fast is delivery for ${col.category.toLowerCase()} in Chennai?`,
      answer: `Orders for ${col.category.toLowerCase()} are dispatched same-day from our Chennai express hubs and delivered in plain, tamper-evident packaging within 30–60 minutes across T. Nagar, Anna Nagar, Adyar, Velachery, Nungambakkam, and OMR.`,
    },
  ];

  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "All Products",
        item: `${baseUrl}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: col.category,
        item: `${baseUrl}/collections/${col.slug}`,
      },
    ],
  };

  const collectionJsonLd: WithContext<CollectionPage> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: col.headline,
    description: col.description,
    url: `${baseUrl}/collections/${col.slug}`,
    inLanguage: seoConfig.language,
  };

  const itemListJsonLd: WithContext<ItemList> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: col.headline,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: `${baseUrl}/products/${item.slug}`,
    })),
  };

  const faqJsonLd: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            collectionJsonLd,
            itemListJsonLd,
            breadcrumbJsonLd,
            faqJsonLd,
          ]).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#0f2433]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/products" className="hover:text-[#0f2433]">
                  All Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#9a7808]">{col.category}</li>
            </ol>
          </nav>

          <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-3.5 py-1 text-xs font-bold text-[#7c6106]">
              ✓ {items.length} Verified {col.category} • 30–60 Min Chennai Delivery
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2433] sm:text-4xl lg:text-5xl">
              {col.headline}
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {col.intro}
            </p>

            <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
              {col.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs font-semibold text-[#0f2433]"
                >
                  <span className="mr-1.5 text-[#9a7808]" aria-hidden="true">
                    ✓
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Product Grid */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item, idx) => {
              const saveAmount = Math.max(0, item.mrp - item.price);
              const discountPct =
                item.mrp > 0 ? Math.round((saveAmount / item.mrp) * 100) : 0;
              const orderHref = buildProductOrderWhatsAppHref({
                name: item.name,
                price: formatInr(item.price),
                slug: item.slug,
              });

              return (
                <article
                  key={item.id}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-[#d3a916] hover:shadow-md"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative block aspect-square w-full overflow-hidden rounded-xl bg-slate-50"
                  >
                    {discountPct > 0 && (
                      <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-[#0f2433] px-2.5 py-1 text-[10px] font-extrabold text-[#d3a916]">
                        {discountPct}% OFF
                      </span>
                    )}
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      priority={idx < 4}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </Link>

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

                    <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-extrabold text-[#0f2433]">
                          {formatInr(item.price)}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400 line-through">
                          {formatInr(item.mrp)}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-700">
                        ✓ In Stock
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-2.5">
                      <Link
                        href={`/products/${item.slug}`}
                        className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                      >
                        Details
                      </Link>
                      <a
                        href={orderHref}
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

          {/* Category FAQs */}
          <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-[#0f2433] sm:text-xl">
              {col.category} in Chennai — Quick Questions
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {faqs.map((f) => (
                <div
                  key={f.question}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-sm font-extrabold text-[#0f2433]">
                    {f.question}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Other Collections & Chennai Hubs */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-extrabold text-[#0f2433]">
                Browse Other Categories
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {otherCollections.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/collections/${other.slug}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                  >
                    {other.category} →
                  </Link>
                ))}
                <Link
                  href="/products"
                  className="rounded-xl border border-[#d3a916]/50 bg-[#d3a916]/10 px-3.5 py-2 text-xs font-bold text-[#7c6106]"
                >
                  All 52 Products →
                </Link>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-extrabold text-[#0f2433]">
                Chennai Express Hubs for {col.category}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {CHENNAI_HUBS.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`/locations/${hub.slug}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0f2433] transition hover:border-[#d3a916]"
                  >
                    {hub.name}
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
