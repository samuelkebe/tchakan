import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { TchakanMark } from "@/components/ui/TchakanMark";
import { BrushUnderline } from "@/components/ui/Brand";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { RetryCountdown } from "./RetryCountdown";

export const metadata: Metadata = {
  title: "En cours de maintenance",
  robots: { index: false, follow: false },
};

/**
 * Page affichée pendant un déploiement (voir src/proxy.ts et .github/workflows/maintenance.yml).
 * Toutes les URL du site y sont redirigées tant que l'interrupteur « maintenance » est actif.
 */
export default function MaintenancePage() {
  return (
    <main className="grain pattern-tribal relative grid min-h-dvh place-items-center overflow-hidden bg-ink px-6 py-16 text-center text-cream">
      <div className="flex max-w-xl flex-col items-center">
        <TchakanMark className="maintenance-spin h-24 w-24 text-cream md:h-28 md:w-28" title="TCHAKAN" />

        <p className="mt-6 font-brush text-3xl leading-none tracking-tight md:text-4xl">
          TCHAKAN<span className="align-super font-sans text-[0.6rem] font-bold">®</span>
        </p>

        <p className="eyebrow mt-10 text-[0.65rem] text-sage">On peaufine la vibe</p>
        <h1 className="relative mt-4 font-brush text-[2.6rem] leading-[1.05] sm:text-6xl">
          En cours de maintenance
          <BrushUnderline className="absolute -bottom-3 left-[10%] h-3 w-4/5 text-leaf" />
        </h1>
        <p className="mt-8 max-w-md text-base text-cream/75 md:text-lg">
          Le site se met à jour avec les nouveautés TCHAKAN. Réessaie plus tard, ce ne sera pas long.
        </p>

        <RetryCountdown />

        <a
          href={buildWhatsAppUrl("Bonjour TCHAKAN ! Le site est en maintenance, je souhaite passer commande.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage underline-offset-4 hover:text-cream hover:underline"
        >
          <WhatsAppIcon className="h-4 w-4" /> Une commande urgente ? Écris-nous au {siteConfig.whatsappDisplay}
        </a>
      </div>
    </main>
  );
}
