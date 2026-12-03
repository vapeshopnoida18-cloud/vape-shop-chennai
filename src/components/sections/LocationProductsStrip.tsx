import Image from "next/image";
import Link from "next/link";
import { CATALOG_ITEMS, formatInr } from "@/data/catalog";
import { buildProductOrderWhatsAppHref } from "@/config/seo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function LocationProductsStrip({ areaName }: { areaName?: string }) {
  const featuredProducts = CATALOG_ITEMS.slice(0, 8);

  return (
    <section className="mt-14 border-t border-slate-200 pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
            Express Stock Available
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
            {areaName
              ? `Popular Products for Delivery in ${areaName}`
              : "Trending Products Ready for Chennai Dispatch"}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            100% authentic QR-verified vapes, pod kits &amp; e-liquids with
            same-day 30–60 min delivery.
          </p>
        </div>

        <Link
          href="/#products"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#9a7808] hover:text-[#7c6106]"
        >
          <span>View All 52 Products →</span>
        </Link>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProducts.map((item) => {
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
    </section>
  );
}
