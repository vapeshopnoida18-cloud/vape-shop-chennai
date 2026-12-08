"use client";

import { useState, type FormEvent } from "react";
import { seoConfig } from "@/config/seo";
import { useDynamicContact } from "@/components/providers/DynamicContactProvider";

export function ContactInquiryForm() {
  const { buildWaHref } = useDynamicContact();
  const [name, setName] = useState("");
  const [locality, setLocality] = useState<string>(
    seoConfig.serviceAreas[0].name
  );
  const [device, setDevice] = useState("");
  const [notes, setNotes] = useState("");
  const [ageConfirmed, setAgeConfirmed] = useState(true);
  const [error, setError] = useState("");
  const [preparedText, setPreparedText] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      setPreparedText("");
      return;
    }
    if (!device.trim()) {
      setError("Please enter the device, brand, or flavor you are looking for.");
      setPreparedText("");
      return;
    }
    if (!ageConfirmed) {
      setError("Please confirm that you are 21 years of age or older.");
      setPreparedText("");
      return;
    }

    setError("");
    const message = `Hi ${seoConfig.brandName}, my name is ${name.trim()}. Locality: ${locality}. Looking for: ${device.trim()}.${
      notes.trim() ? ` Notes: ${notes.trim()}` : ""
    }`;
    setPreparedText(message);
  }

  const whatsappHref = preparedText ? buildWaHref(preparedText) : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0f2433]"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f2433] placeholder:text-slate-400 focus:border-[#d3a916] focus:outline-none focus:ring-2 focus:ring-[#d3a916]/30"
          />
        </div>

        <div>
          <label
            htmlFor="contact-locality"
            className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0f2433]"
          >
            Chennai Locality *
          </label>
          <select
            id="contact-locality"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f2433] focus:border-[#d3a916] focus:outline-none focus:ring-2 focus:ring-[#d3a916]/30"
          >
            {seoConfig.serviceAreas.map((area) => (
              <option key={area.name} value={area.name}>
                {area.name} ({area.eta})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-device"
          className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0f2433]"
        >
          Device / Brand / Flavor *
        </label>
        <input
          id="contact-device"
          type="text"
          required
          value={device}
          onChange={(e) => setDevice(e.target.value)}
          placeholder="e.g. Elf Bar BC5000, Uwell Caliburn G3 Pro, Lost Mary MT35000"
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f2433] placeholder:text-slate-400 focus:border-[#d3a916] focus:outline-none focus:ring-2 focus:ring-[#d3a916]/30"
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-notes"
          className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0f2433]"
        >
          Delivery Instructions (Optional)
        </label>
        <textarea
          id="contact-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Landmark, preferred delivery window, or coil/pod question..."
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f2433] placeholder:text-slate-400 focus:border-[#d3a916] focus:outline-none focus:ring-2 focus:ring-[#d3a916]/30"
        />
      </div>

      <div className="mt-4 flex items-start gap-2.5">
        <input
          id="contact-age-confirm"
          type="checkbox"
          checked={ageConfirmed}
          onChange={(e) => setAgeConfirmed(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#d3a916]"
        />
        <label
          htmlFor="contact-age-confirm"
          className="text-xs leading-relaxed text-slate-600"
        >
          I confirm I am an adult aged 21+ and eligible to inquire about vaping
          products in accordance with local regulations.
        </label>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
        >
          {error}
        </p>
      )}

      {preparedText && (
        <div
          role="status"
          className="mt-4 rounded-xl border border-[#d3a916] bg-[#d3a916]/10 p-4 text-xs text-[#0f2433]"
        >
          <p className="font-extrabold text-[#7c6106]">Inquiry prepared!</p>
          <p className="mt-1 leading-relaxed text-[#0f2433]">{preparedText}</p>
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#d3a916] px-4 py-2 text-xs font-extrabold text-[#0f2433] hover:bg-[#be9712]"
            >
              Send on WhatsApp →
            </a>
          ) : (
            <p className="mt-2 text-[11px] text-slate-600">
              Configure <code className="font-mono">NEXT_PUBLIC_WHATSAPP_NUMBER</code> in{" "}
              <code className="font-mono">.env.local</code> to enable one-click WhatsApp dispatch.
            </p>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#d3a916] px-5 py-3 text-sm font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
          </svg>
          <span>Prepare Quick Order Inquiry</span>
        </button>

        <span className="text-xs font-medium text-slate-500">
          Discreet packaging • Tamper-evident
        </span>
      </div>
    </form>
  );
}
