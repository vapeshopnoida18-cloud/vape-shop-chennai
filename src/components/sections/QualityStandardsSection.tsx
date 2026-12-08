const STANDARDS = [
  {
    tag: "QR Verification",
    title: "Manufacturer Scratch & Scan Seal",
    detail:
      "Every disposable device and pod kit arrives factory-sealed with an official hologram QR sticker you can verify on the manufacturer's portal.",
    area: "All Chennai Orders",
  },
  {
    tag: "Express Dispatch",
    title: "30–60 Min Local Courier Network",
    detail:
      "Dedicated dispatch hubs covering Central, South, West, and OMR corridors ensure rapid same-day doorstep delivery across Chennai.",
    area: "T. Nagar • Anna Nagar • OMR",
  },
  {
    tag: "Discreet Packaging",
    title: "Plain Unbranded Tamper-Evident Wrap",
    detail:
      "Orders are sealed inside plain, unbranded outer packaging with tamper-evident tape so your privacy is respected from dispatch to handover.",
    area: "100% Privacy Protected",
  },
  {
    tag: "Pod & Coil Care",
    title: "Resistance & Device Guidance",
    detail:
      "Unsure between 0.6Ω and 0.9Ω pods or salt-nic vs freebase? Our support team helps match replacement coils and e-liquids to your device.",
    area: "Uwell • Vaporesso • Geekvape",
  },
  {
    tag: "Fresh Inventory",
    title: "Batch-Checked Storage & Rotation",
    detail:
      "Devices and e-liquids are stored in cool, dry conditions with regular batch rotation to preserve flavor clarity and battery health.",
    area: "Zero Counterfeit Guarantee",
  },
  {
    tag: "Adult Compliance",
    title: "Strict 21+ Age Verification",
    detail:
      "We operate responsibly for adult consumers aged 21+ only, verifying age eligibility before confirming dispatch.",
    area: "Adults 21+ Only",
  },
];

export function QualityStandardsSection() {
  return (
    <section className="border-b border-slate-200 bg-slate-50/50 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
            Service Standards
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
            Vape Shop Chennai — Built for Reliability &amp; Authenticity
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            Transparent authenticity checks, discreet fulfillment, and rapid
            neighborhood coverage across the city.
          </p>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STANDARDS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#d3a916]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#d3a916]/15 text-[#8a6b05]">
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path d="m9 12 2 2 4-4" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                  </span>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-[#0f2433]">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-extrabold text-[#0f2433]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] font-semibold text-[#9a7808]">
                {item.area}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
