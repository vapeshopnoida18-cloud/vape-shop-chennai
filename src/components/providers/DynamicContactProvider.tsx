"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";
import {
  SITE_NUMBER_API_URL,
  buildProductOrderWhatsAppHref,
  buildWhatsAppHref,
  normalizeTelHref,
  normalizeWhatsAppDigits,
  seoConfig,
} from "@/config/seo";

interface SiteNumberApiPayload {
  phone?: string;
  tel?: string;
  whatsapp?: string;
  whatsappDigits?: string;
}

interface DynamicContactState {
  phone: string;
  tel: string;
  whatsappDigits: string;
  buildWaHref: (message: string) => string;
  buildProductWaHref: (params: {
    name: string;
    price: string;
    slug: string;
    variant?: string;
    origin?: string;
  }) => string;
}

const DEFAULT_STATE: DynamicContactState = {
  phone: seoConfig.phone,
  tel: seoConfig.phone,
  whatsappDigits: normalizeWhatsAppDigits(seoConfig.whatsappNumber),
  buildWaHref: (message: string) => buildWhatsAppHref(message),
  buildProductWaHref: (params) => buildProductOrderWhatsAppHref(params),
};

const DynamicContactContext =
  createContext<DynamicContactState>(DEFAULT_STATE);

function parsePayload(data: SiteNumberApiPayload): {
  phone: string;
  tel: string;
  whatsappDigits: string;
} | null {
  if (!data || typeof data !== "object") return null;
  const rawPhone = (data.phone || "").trim();
  const rawTel = (data.tel || rawPhone).trim();
  const rawWa = (data.whatsappDigits || data.whatsapp || rawPhone).trim();
  const waDigits = normalizeWhatsAppDigits(rawWa);

  if (!rawPhone && !rawTel && !waDigits) return null;

  return {
    phone: rawPhone || seoConfig.phone,
    tel: rawTel || rawPhone || seoConfig.phone,
    whatsappDigits:
      waDigits || normalizeWhatsAppDigits(seoConfig.whatsappNumber),
  };
}

export function DynamicContactProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [contact, setContact] = useState<{
    phone: string;
    tel: string;
    whatsappDigits: string;
  }>({
    phone: seoConfig.phone,
    tel: seoConfig.phone,
    whatsappDigits: normalizeWhatsAppDigits(seoConfig.whatsappNumber),
  });

  useEffect(() => {
    let active = true;

    const applyData = (payload: SiteNumberApiPayload) => {
      if (!active) return;
      const parsed = parsePayload(payload);
      if (parsed) {
        setContact((prev) =>
          prev.phone === parsed.phone &&
          prev.tel === parsed.tel &&
          prev.whatsappDigits === parsed.whatsappDigits
            ? prev
            : parsed
        );
      }
    };

    const handleLoaded = (event: Event) => {
      const customEvent = event as CustomEvent<SiteNumberApiPayload>;
      if (customEvent.detail) {
        applyData(customEvent.detail);
      }
    };

    window.addEventListener("siteNumberLoaded", handleLoaded);

    fetch(`${SITE_NUMBER_API_URL}?t=${Date.now()}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SiteNumberApiPayload | null) => {
        if (data) applyData(data);
      })
      .catch(() => {});

    return () => {
      active = false;
      window.removeEventListener("siteNumberLoaded", handleLoaded);
    };
  }, []);

  const value = useMemo<DynamicContactState>(
    () => ({
      phone: contact.phone,
      tel: contact.tel,
      whatsappDigits: contact.whatsappDigits,
      buildWaHref: (message: string) =>
        buildWhatsAppHref(message, contact.whatsappDigits),
      buildProductWaHref: (params) =>
        buildProductOrderWhatsAppHref({
          ...params,
          whatsappNumber: contact.whatsappDigits,
        }),
    }),
    [contact]
  );

  return (
    <DynamicContactContext.Provider value={value}>
      {children}
    </DynamicContactContext.Provider>
  );
}

export function useDynamicContact(): DynamicContactState {
  return useContext(DynamicContactContext);
}

export function DynamicWhatsAppLink({
  message,
  children,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  message: string;
}) {
  const { buildWaHref } = useDynamicContact();

  return (
    <a
      {...props}
      href={buildWaHref(message)}
      data-whatsapp-link=""
      data-whatsapp-text={message}
      target={props.target ?? "_blank"}
      rel={props.rel ?? "noopener noreferrer"}
    >
      {children}
    </a>
  );
}

export function DynamicProductOrderLink({
  name,
  price,
  slug,
  variant,
  children,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  name: string;
  price: string;
  slug: string;
  variant?: string;
}) {
  const { buildProductWaHref } = useDynamicContact();

  return (
    <a
      {...props}
      href={buildProductWaHref({ name, price, slug, variant })}
      data-whatsapp-link=""
      data-whatsapp-text={`Hi ${seoConfig.brandName}, I want to order ${name} (${price})`}
      target={props.target ?? "_blank"}
      rel={props.rel ?? "noopener noreferrer"}
    >
      {children}
    </a>
  );
}

export function DynamicPhoneLink({
  showPhoneText = true,
  children,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  showPhoneText?: boolean;
}) {
  const { phone, tel } = useDynamicContact();

  return (
    <a
      {...props}
      href={normalizeTelHref(tel)}
      data-phone-link=""
      {...(showPhoneText ? { "data-phone-text": "" } : {})}
    >
      {children ?? phone}
    </a>
  );
}

export function DynamicPhoneText({ className }: { className?: string }) {
  const { phone } = useDynamicContact();
  return (
    <span data-phone="" className={className}>
      {phone}
    </span>
  );
}
