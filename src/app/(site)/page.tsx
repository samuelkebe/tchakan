import { HeroSection } from "@/components/home/HeroSection";
import { IdentitySection } from "@/components/home/IdentitySection";
import { CollectionSection } from "@/components/home/CollectionSection";
import { CampaignSection, NewArrivalsSection } from "@/components/home/HomeSections";
import { CommunitySection } from "@/components/home/CommunitySection";
import { Newsletter } from "@/components/home/Newsletter";
import { siteConfig } from "@/config/site";
import { IdentitySpotlight } from "@/components/identity/IdentitySpotlight";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: "TCHAKAN",
    description: siteConfig.shortDescription,
    url: siteConfig.url,
    sameAs: [siteConfig.social.tiktok, siteConfig.social.instagram, siteConfig.social.facebook].filter(Boolean),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <IdentitySection />
      <CollectionSection />
      <NewArrivalsSection />
      <CampaignSection />
      <IdentitySpotlight slot="accueil" tone="paper" />
      <CommunitySection />
      <Newsletter />
    </>
  );
}
