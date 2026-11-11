import { site } from "@/content/site";
import { whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/icons";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(site.whatsapp.defaultMessage, site.whatsapp.number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0f7a40] px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-12px_rgba(18,140,74,0.65)] transition hover:-translate-y-0.5 hover:bg-[#0b6333] sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">Fale conosco</span>
    </a>
  );
}
