import type { Metadata, Viewport } from "next";
import { Anton, Permanent_Marker, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Providers } from "@/components/layout/Providers";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartToast } from "@/components/cart/CartToast";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { IntroSplash } from "@/components/layout/IntroSplash";

/** Masque l'écran d'ouverture avant le premier affichage s'il a déjà été vu dans la session. */
const introScript = 'try{if(sessionStorage.getItem("tchakan-intro"))document.documentElement.dataset.intro="seen"}catch(e){}';

const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker", display: "swap" });
// Typographie condensée et épaisse des compositions « Identity Collection ».
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "TCHAKAN — Streetwear. Force. Authenticité. Identité.",
    template: "%s | TCHAKAN",
  },
  description: siteConfig.shortDescription,
  keywords: ["TCHAKAN", "streetwear", "casquettes", "t-shirts", "hoodies", "mode africaine", "commande WhatsApp"],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: "TCHAKAN",
    title: "TCHAKAN — Plus qu'un style. Une identité.",
    description: siteConfig.shortDescription,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#245B37",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${marker.variable} ${grotesk.variable} ${anton.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-dvh">
        <IntroSplash />
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream">
          Aller au contenu
        </a>
        <Providers>
          <Navbar />
          <AnnouncementBar />
          <main id="contenu">{children}</main>
          <Footer />
          <CartDrawer />
          <CartToast />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
