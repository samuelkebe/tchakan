"use client";

import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/format";

/** Bouton WhatsApp flottant (masqué sur la page de commande et quand le panier est ouvert). */
export function WhatsAppButton() {
  const pathname = usePathname();
  const { isOpen } = useCart();
  if (pathname.startsWith("/commande")) return null;

  return (
    <a
      href={buildWhatsAppUrl("Bonjour TCHAKAN ! J'ai une question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à TCHAKAN sur WhatsApp"
      className={cn(
        "group fixed bottom-5 right-5 z-30 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-whatsapp pl-4 pr-4 text-white shadow-[0_14px_34px_-10px_rgba(31,168,85,0.75)] transition-all duration-300 hover:gap-2 hover:pr-5 md:bottom-8 md:right-8",
        isOpen && "pointer-events-none translate-y-24 opacity-0",
      )}
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-300 group-hover:max-w-40">
        Une question ?
      </span>
    </a>
  );
}
