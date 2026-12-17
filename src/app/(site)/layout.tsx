import { SiteChrome } from "@/components/layout/SiteChrome";

/** Toutes les pages du site partagent l'habillage TCHAKAN. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
