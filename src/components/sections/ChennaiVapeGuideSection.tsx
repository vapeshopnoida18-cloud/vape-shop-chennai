import Link from "next/link";
import {
  CATALOG_ITEMS,
  COLLECTION_PAGES,
  formatInr,
} from "@/data/catalog";

const CATEGORY_GUIDE_META: Record<
  string,
  {
    popularModels: string;
    bestFor: string;
    specHighlight: string;
  }
> = {
  "Disposable Vapes": {
    popularModels: "Elf Bar BC5000, Lost Mary MT35000, Nasty Bolt 50K, iGET 10K",
    bestFor: "Zero-maintenance plug-and-play convenience",
    specHighlight: "5,000 to 80,000 puffs • USB-C rechargeable",
  },
  "Pod Systems": {
    popularModels: "Uwell Caliburn G3 Pro, G4 Mini, Vaporesso XROS 5, Geekvape B60",
    bestFor: "Daily adult vapers seeking lower long-term cost",
    specHighlight: "Refillable pods • 900–3000mAh • Adjustable airflow",
  },
  "Starter Kits": {
    popularModels: "Vaporesso GTX ONE 40W, SMOK Priv N19, JUUL 4-Pod Kit",
    bestFor: "First-time refillable kit buyers",
    specHighlight: "Complete device + coils/pods in sealed box",
  },
  "Premium E-Liquids": {
    popularModels: "Pod Salt UK 30ml, Elfliq Ice King, Nasty Juice Salt Nic",
    bestFor: "Refillable MTL pod kits & smooth throat hit",
    specHighlight: "30ml sealed bottles • 50VG/50PG balanced ratio",
  },
  "Coils & Pods": {
    popularModels: "VOOPOO Argus V2 Cartridges, Geekvape Q Pods (Pack of 3)",
    bestFor: "Fresh coil replacement & zero-leak refilling",
    specHighlight: "0.6Ω–1.2Ω mesh pods • Pack of 3 factory-sealed",
  },
};

export function ChennaiVapeGuideSection() {
  const categoryRows = COLLECTION_PAGES.map((col) => {
    const items = CATALOG_ITEMS.filter((i) => i.category === col.category);
    const minPrice = Math.min(...items.map((i) => i.price));
    const meta = CATEGORY_GUIDE_META[col.category];
    return {
      ...col,
      count: items.length,
      minPrice,
      ...meta,
    };
  });

  return (
    <section
      id="chennai-guide"
      className="border-b border-slate-200 bg-white py-14 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
            Chennai Buyer&apos;s Guide
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
            Vape Shop Chennai —{" "}
            <span className="text-[#9a7808]">
              Price Guide, QR Verification &amp; Express Dispatch
            </span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Whether you are comparing puff counts on disposable vapes or
            switching to a refillable pod kit in Chennai, use this verified
            breakdown to choose the right category and verify factory
            authenticity on delivery.
          </p>
        </div>

        {/* Structured Comparison Table */}
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#0f2433] text-white">
                <th className="px-4 py-3.5 font-extrabold">Category</th>
                <th className="px-4 py-3.5 font-extrabold">
                  Popular Models in Chennai
                </th>
                <th className="px-4 py-3.5 font-extrabold">Key Specs</th>
                <th className="px-4 py-3.5 font-extrabold">Best For</th>
                <th className="px-4 py-3.5 font-extrabold">Starting At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categoryRows.map((row) => (
                <tr
                  key={row.slug}
                  className="transition hover:bg-[#d3a916]/5"
                >
                  <td className="px-4 py-3.5 font-extrabold text-[#0f2433]">
                    <Link
                      href={`/collections/${row.slug}`}
                      className="text-[#0f2433] underline decoration-[#d3a916] underline-offset-4 hover:text-[#9a7808]"
                    >
                      {row.category}
                    </Link>
                    <span className="mt-0.5 block text-[11px] font-medium text-slate-500">
                      {row.count} products in stock
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700">
                    {row.popularModels}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    {row.specHighlight}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{row.bestFor}</td>
                  <td className="px-4 py-3.5 font-extrabold text-[#9a7808]">
                    {formatInr(row.minPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Two-column Buyer Insights */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <h3 className="text-base font-extrabold text-[#0f2433] sm:text-lg">
              How to Verify Genuine Vapes at Vape Shop Chennai (4 Steps)
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Every device dispatched across Chennai arrives with an intact
              security hologram so you can verify authenticity before use:
            </p>
            <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-700">
              <li>
                <strong className="text-[#0f2433]">
                  1. Inspect the Factory Shrink-Wrap:
                </strong>{" "}
                Confirm the outer box seal and tamper-evident courier parcel
                are completely intact at handover.
              </li>
              <li>
                <strong className="text-[#0f2433]">
                  2. Locate the Brand Security Sticker:
                </strong>{" "}
                Find the hologram QR label on Elf Bar, Lost Mary, Uwell,
                Vaporesso, Geekvape, Nasty, or iGET packaging.
              </li>
              <li>
                <strong className="text-[#0f2433]">
                  3. Scan or Enter the Scratch Code:
                </strong>{" "}
                Scan the QR code with your phone camera to open the
                manufacturer&apos;s official verification page.
              </li>
              <li>
                <strong className="text-[#0f2433]">
                  4. Confirm First-Time Verification:
                </strong>{" "}
                Official portals confirm your serial code as authentic on first
                lookup.
              </li>
            </ol>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <h3 className="text-base font-extrabold text-[#0f2433] sm:text-lg">
              Disposables vs. Refillable Pod Kits for Chennai Buyers
            </h3>
            <div className="mt-3 space-y-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
              <p>
                <strong className="text-[#0f2433]">
                  High-Puff Disposables (5K–80K):
                </strong>{" "}
                Ideal if you want zero refilling or coil changes. Models like{" "}
                <Link
                  href="/products/elfbar-bc5000-disposable-vape-grape-energy"
                  className="font-semibold text-[#9a7808] hover:underline"
                >
                  Elfbar BC5000
                </Link>
                ,{" "}
                <Link
                  href="/products/lost-mary-mt35000-turbo-disposable-vape-pineapple-lime"
                  className="font-semibold text-[#9a7808] hover:underline"
                >
                  Lost Mary MT35000 Turbo
                </Link>
                , and{" "}
                <Link
                  href="/products/nasty-bolt-50k-hyper-puff-disposable-vape"
                  className="font-semibold text-[#9a7808] hover:underline"
                >
                  Nasty Bolt 50K
                </Link>{" "}
                recharge via USB-C and come pre-filled with 50mg nicotine
                salt.
              </p>
              <p>
                <strong className="text-[#0f2433]">
                  Refillable Pod Systems:
                </strong>{" "}
                Best for regular users who want custom airflow and lower cost
                per ml. Top choices include{" "}
                <Link
                  href="/products/uwell-caliburn-g3-pro-35w-pod-system"
                  className="font-semibold text-[#9a7808] hover:underline"
                >
                  Uwell Caliburn G3 Pro
                </Link>{" "}
                and{" "}
                <Link
                  href="/products/vaporesso-xros-5-pod-system-kit"
                  className="font-semibold text-[#9a7808] hover:underline"
                >
                  Vaporesso XROS 5
                </Link>{" "}
                paired with 30ml imported salt nic bottles.
              </p>
              <p>
                <strong className="text-[#0f2433]">
                  Same-Day Local Dispatch:
                </strong>{" "}
                Instead of waiting 4–6 days for outstation shipping,{" "}
                <Link
                  href="/locations"
                  className="font-semibold text-[#9a7808] hover:underline"
                >
                  Vape Shop Chennai delivery hubs
                </Link>{" "}
                deliver discreetly within 30–60 minutes across Chennai.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
