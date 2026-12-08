import { seoConfig } from "@/config/seo";
import { DynamicWhatsAppLink } from "@/components/providers/DynamicContactProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingWhatsApp() {
  const message = `Hi ${seoConfig.brandName}, I would like to place an order for Chennai express delivery.`;

  return (
    <DynamicWhatsAppLink
      message={message}
      aria-label="Order on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#0f2433]/15 bg-[#d3a916] px-4 py-3 text-xs font-extrabold text-[#0f2433] shadow-lg transition hover:bg-[#be9712]"
    >
      <WhatsAppIcon className="h-4 w-4" />
      <span>WhatsApp Order</span>
    </DynamicWhatsAppLink>
  );
}
