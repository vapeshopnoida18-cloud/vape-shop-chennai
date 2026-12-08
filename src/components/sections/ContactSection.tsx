"use client";

import { useState, type FormEvent } from "react";
import { seoConfig } from "@/config/seo";
import {
  DynamicPhoneLink,
  useDynamicContact,
} from "@/components/providers/DynamicContactProvider";

export function ContactSection() {
  const { phone, buildWaHref } = useDynamicContact();
  const [name, setName] = useState("");
  const [area, setArea] = useState<string>(seoConfig.serviceAreas[0].name);
  const [product, setProduct] = useState("");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!ageConfirmed) {
      setStatus("error");
      setErrorMessage("Please confirm that you are 21 years of age or older.");
      return;
    }

    setErrorMessage("");
    setStatus("submitted");
  }

  const waMessage = `Hi ${seoConfig.brandName}, my name is ${name || "Customer"}. Area: ${area}. Interested in: ${product || "Available devices"}.`;
  const directWa = buildWaHref(waMessage);

  return (
    <section
      id="contact"
      className="border-b border-slate-200 bg-slate-50/60 py-14 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
              Order &amp; Stock Inquiry
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
              Check Availability in Your Chennai Area
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Confirm live stock, flavor options, and 30–60 minute express
              delivery coverage in your Chennai neighborhood.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-500">
                  Service City
                </span>
                <span className="font-bold text-[#0f2433]">
                  {seoConfig.city}, {seoConfig.region}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-500">
                  Express Dispatch
                </span>
                <span className="font-bold text-[#9a7808]">
                  {seoConfig.deliveryEta}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-500">
                  Age Policy
                </span>
                <span className="font-bold text-[#0f2433]">
                  Adults 21+ Only
                </span>
              </div>
              {phone && (
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">Phone</span>
                  <DynamicPhoneLink className="font-bold text-[#0f2433] underline decoration-[#d3a916]" />
                </div>
              )}
              {seoConfig.email && (
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">Email</span>
                  <a
                    href={`mailto:${seoConfig.email}`}
                    className="font-bold text-[#0f2433] underline decoration-[#d3a916]"
                  >
                    {seoConfig.email}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-bold text-[#0f2433]"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f2433] focus:border-[#d3a916] focus:outline-none focus:ring-2 focus:ring-[#d3a916]/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-area"
                    className="block text-xs font-bold text-[#0f2433]"
                  >
                    Chennai Neighborhood
                  </label>
                  <select
                    id="inquiry-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f2433] focus:border-[#d3a916] focus:outline-none focus:ring-2 focus:ring-[#d3a916]/30"
                  >
                    {seoConfig.serviceAreas.map((item) => (
                      <option key={item.name} value={item.name}>
                        {item.name} ({item.eta})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="inquiry-product"
                  className="block text-xs font-bold text-[#0f2433]"
                >
                  Device, Pod Kit, or Flavor Interest
                </label>
                <input
                  id="inquiry-product"
                  type="text"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  placeholder="e.g. Elf Bar BC5000, Uwell Caliburn G3 Pro, Pod Salt..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f2433] focus:border-[#d3a916] focus:outline-none focus:ring-2 focus:ring-[#d3a916]/30"
                />
              </div>

              <div className="mt-4 flex items-start gap-2.5">
                <input
                  id="age-confirm"
                  type="checkbox"
                  checked={ageConfirmed}
                  onChange={(e) => setAgeConfirmed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#d3a916]"
                />
                <label
                  htmlFor="age-confirm"
                  className="text-xs leading-relaxed text-slate-600"
                >
                  I confirm I am an adult aged 21+ and understand this form
                  prepares a local stock inquiry without storing personal data
                  on public caches.
                </label>
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
                >
                  {errorMessage}
                </p>
              )}

              {status === "submitted" && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-[#d3a916] bg-[#d3a916]/10 p-4 text-xs text-[#0f2433]"
                >
                  <p className="font-bold">
                    Inquiry prepared for {area} ({name}).
                  </p>
                  {directWa ? (
                    <a
                      href={directWa}
                      data-whatsapp-link=""
                      data-whatsapp-text={waMessage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex rounded-lg bg-[#d3a916] px-3.5 py-2 font-bold text-[#0f2433] hover:bg-[#be9712]"
                    >
                      Continue on WhatsApp →
                    </a>
                  ) : (
                    <p className="mt-1 text-slate-600">
                      Connect your verified WhatsApp or phone number in
                      environment configuration to enable one-click dispatch.
                    </p>
                  )}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="rounded-xl bg-[#d3a916] px-5 py-3 text-sm font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
                >
                  Prepare Stock Inquiry
                </button>
                {directWa && (
                  <a
                    href={directWa}
                    data-whatsapp-link=""
                    data-whatsapp-text={waMessage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                  >
                    Direct WhatsApp
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
