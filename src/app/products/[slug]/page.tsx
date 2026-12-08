import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { BreadcrumbList, Product, WithContext } from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { ProductDetailClient } from "@/components/sections/ProductDetailClient";
import { seoConfig } from "@/config/seo";
import {
  CATALOG_ITEMS,
  formatInr,
  getCollectionSlugByCategory,
  getProductBySlug,
} from "@/data/catalog";
import { CHENNAI_HUBS } from "@/data/locations";

export function generateStaticParams() {
  return CATALOG_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  const title = `${product.name} | ${seoConfig.brandName}`;
  const description = `${product.name} (${formatInr(product.price)}) — ${product.description} Express 30–60 min delivery in Chennai.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      type: "website",
      locale: seoConfig.locale,
      siteName: seoConfig.brandName,
      title,
      description,
      url: `${seoConfig.siteUrl}/products/${product.slug}`,
      images: [
        {
          url: product.image,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const collectionSlug = getCollectionSlugByCategory(product.category);
  const saveAmount = Math.max(0, product.mrp - product.price);
  const discountPct =
    product.mrp > 0 ? Math.round((saveAmount / product.mrp) * 100) : 0;

  const sameCategory = CATALOG_ITEMS.filter(
    (item) => item.slug !== product.slug && item.category === product.category
  );
  const otherItems = CATALOG_ITEMS.filter(
    (item) => item.slug !== product.slug && item.category !== product.category
  );
  const related = [...sameCategory, ...otherItems].slice(0, 4);

  const baseUrl = seoConfig.siteUrl;
  const productUrl = `${baseUrl}/products/${product.slug}`;
  const productJsonLd: WithContext<Product> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.slug,
    description: product.description,
    image: `${baseUrl}${product.image}`,
    url: productUrl,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: String(product.price),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      url: productUrl,
      seller: {
        "@id": `${baseUrl}/#organization`,
      },
    },
  };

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
        name: product.category,
        item: `${baseUrl}/collections/${collectionSlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productJsonLd, breadcrumbJsonLd]).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
      <Header />
      <main className="flex-1 bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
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
                <Link
                  href={`/collections/${collectionSlug}`}
                  className="hover:text-[#0f2433]"
                >
                  {product.category}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#9a7808]">{product.name}</li>
            </ol>
          </nav>

          {/* Main Product Card */}
          <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Image + 3 Micro Trust Cards */}
              <div className="lg:col-span-5">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  {discountPct > 0 && (
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-[#0f2433] px-3 py-1 text-[11px] font-extrabold text-[#d3a916]">
                      {discountPct}% OFF
                    </span>
                  )}
                  <span className="absolute right-3 top-3 z-10 rounded-full border border-[#d3a916]/40 bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0f2433]">
                    ✓ 100% Original
                  </span>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-center">
                    <p className="text-xs font-extrabold text-[#0f2433]">
                      QR Scan Code
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Official Seal
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-center">
                    <p className="text-xs font-extrabold text-[#0f2433]">
                      30–60m Express
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Across Chennai
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-center">
                    <p className="text-xs font-extrabold text-[#0f2433]">
                      100% Discreet
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Plain Outer Box
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Details */}
              <div className="lg:col-span-7">
                <ProductDetailClient product={product} />
              </div>
            </div>
          </div>

          {/* About & Technical Specs */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
              <h2 className="text-lg font-extrabold text-[#0f2433]">
                About {product.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>

              <h3 className="mt-6 text-sm font-extrabold text-[#0f2433]">
                Why Buy from {seoConfig.brandName}?
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                <li>
                  <strong className="text-[#0f2433]">
                    Fastest Local Delivery:
                  </strong>{" "}
                  Express riders stationed across Chennai deliver within 30–60
                  minutes.
                </li>
                <li>
                  <strong className="text-[#0f2433]">
                    100% Genuine Guaranteed:
                  </strong>{" "}
                  Every pack carries an unscratched hologram QR code.
                </li>
                <li>
                  <strong className="text-[#0f2433]">Complete Privacy:</strong>{" "}
                  Plain, unbranded outer parcel with tamper-evident sealing.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
              <h2 className="text-lg font-extrabold text-[#0f2433]">
                Technical Specifications
              </h2>
              <dl className="mt-4 divide-y divide-slate-100 text-xs sm:text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Brand</dt>
                  <dd className="font-bold text-[#0f2433]">{product.brand}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Category</dt>
                  <dd className="font-bold text-[#0f2433]">
                    {product.category}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Capacity / Output</dt>
                  <dd className="font-bold text-[#0f2433]">
                    {product.capacityOrOutput}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Nicotine / System</dt>
                  <dd className="font-bold text-[#0f2433]">
                    {product.nicotineOrSystem}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Battery / Charging</dt>
                  <dd className="font-bold text-[#0f2433]">
                    {product.batteryOrCharging}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Authenticity</dt>
                  <dd className="font-bold text-emerald-700">
                    100% QR Verified
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">Dispatch Hub</dt>
                  <dd className="font-bold text-[#9a7808]">
                    Chennai Express Hub
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Frequently Bought Together in Chennai */}
          <section className="mt-12 border-t border-slate-200 pt-10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#0f2433] sm:text-2xl">
                  Frequently Bought Together in{" "}
                  <span className="text-[#9a7808]">Chennai</span>
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Other trending devices at {seoConfig.brandName}
                </p>
              </div>
              <Link
                href="/#products"
                className="text-xs font-extrabold text-[#9a7808] hover:text-[#7c6106]"
              >
                View All →
              </Link>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#d3a916]"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-50">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 line-clamp-2 text-xs font-extrabold text-[#0f2433] group-hover:text-[#9a7808]">
                    {item.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-[#0f2433]">
                      {formatInr(item.price)}
                    </span>
                    <span className="rounded-full border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-[#0f2433]">
                      View →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Chennai Delivery Locations Strip */}
          <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-extrabold text-[#0f2433]">
                Express 30–60 Min Delivery Hubs for {product.name}
              </h2>
              <Link
                href="/locations"
                className="text-xs font-extrabold text-[#9a7808] hover:text-[#7c6106]"
              >
                All Chennai Areas →
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {CHENNAI_HUBS.map((hub) => (
                <Link
                  key={hub.slug}
                  href={`/locations/${hub.slug}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0f2433] transition hover:border-[#d3a916]"
                >
                  {hub.name} ({hub.eta})
                </Link>
              ))}
            </div>
          </section>

          {/* 4 Bottom Trust Cards */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Same-Day Chennai Delivery",
                desc: "Express local dispatch across Chennai",
              },
              {
                title: "30–60 Min Dispatch",
                desc: "Rapid doorstep courier network",
              },
              {
                title: "100% Original Products",
                desc: "QR-code & scratch-code verified",
              },
              {
                title: "100% Discreet Packaging",
                desc: "Unbranded tamper-evident parcels",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d3a916] text-[#0f2433] font-extrabold">
                  ✓
                </span>
                <div>
                  <p className="text-xs font-extrabold text-[#0f2433]">
                    {card.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
