export function AboutSection() {
  return (
    <section
      id="brands"
      className="border-b border-slate-200 bg-white py-14 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
              About Us
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
              Vape Shop Chennai – Premium Vapes,{" "}
              <span className="text-[#9a7808]">Pods &amp; E-Liquids</span>
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                Welcome to{" "}
                <strong className="font-semibold text-[#0f2433]">
                  Vape Shop Chennai
                </strong>
                , a dedicated destination for adult customers seeking a curated
                range of genuine disposable vapes, refillable pod systems, and
                imported e-liquids in Chennai. We focus on authentic sourcing,
                clear product specifications, scannable QR verification, and
                responsive local support.
              </p>
              <p>
                Our collection features internationally recognized brands such as{" "}
                <strong className="font-semibold text-[#0f2433]">
                  Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, Geekvape, Nasty
                  Bolt, iGET, and Pod Salt
                </strong>
                . Whether you are looking for high-puff disposables, refillable
                pod kits, nicotine salts, or original replacement coils, our
                catalog makes product discovery simple.
              </p>
              <p>
                We serve neighborhoods across Chennai—including{" "}
                <strong className="font-semibold text-[#0f2433]">
                  T. Nagar, Anna Nagar, Adyar, Velachery, OMR, Nungambakkam,
                  Alwarpet, Besant Nagar, Guindy, Porur, and ECR
                </strong>
                —with fast same-day express dispatch (within 30–60 mins),
                tamper-evident discreet packaging, and responsive order
                assistance.
              </p>
            </div>
          </div>

          {/* Right 3 Stacked Highlight Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d3a916]/15 text-[#8a6b05]">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#0f2433]">
                  100% Authentic
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Original products sourced from authorized channels with
                  verifiable scratch QR codes on every sealed box.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d3a916]/15 text-[#8a6b05]">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#0f2433]">
                  Same-Day Support
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Quick replies on order inquiries and 30–60 mins express
                  courier dispatch across Chennai pin codes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border-2 border-[#d3a916] bg-[#d3a916]/5 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d3a916] text-[#0f2433]">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#0f2433]">
                  Curated Range
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Best-selling devices &amp; rich imported flavors stocked and
                  ready for rapid dispatch across Chennai.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
