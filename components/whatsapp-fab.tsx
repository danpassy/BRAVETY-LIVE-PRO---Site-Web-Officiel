import { MessageCircle } from "lucide-react";

import { brand } from "@/lib/site-data";

export function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${brand.whatsappNumber}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter sur WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-[#07361a] shadow-lg transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
      WhatsApp
    </a>
  );
}
