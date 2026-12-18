import type { Metadata, Viewport } from "next";
import { Anton, Permanent_Marker, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Providers } from "@/components/layout/Providers";
import { getCatalog } from "@/lib/catalog-source";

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

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const catalog = await getCatalog();
  return (
    <html lang="fr" className={`${marker.variable} ${grotesk.variable} ${anton.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-dvh">
        {/* L'habillage du site (navbar, footer, panier…) est dans SiteChrome : (site)/layout.tsx et not-found.tsx.
            La page /maintenance s'affiche seule, sans cet habillage. */}
        <Providers catalog={catalog}>{children}</Providers>
      </body>
    </html>
  );
}
