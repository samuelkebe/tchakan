import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartToast } from "@/components/cart/CartToast";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { IntroSplash } from "@/components/layout/IntroSplash";

/** Habillage commun des pages du site : écran d'ouverture, navbar, bandeau, footer, panier, bouton WhatsApp. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <IntroSplash />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
      >
        Aller au contenu
      </a>
      <Navbar />
      <AnnouncementBar />
      <main id="contenu">{children}</main>
      <Footer />
      <CartDrawer />
      <CartToast />
      <WhatsAppButton />
    </>
  );
}
