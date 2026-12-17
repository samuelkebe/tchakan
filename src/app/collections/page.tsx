import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CollectionSection } from "@/components/home/CollectionSection";
import { NewArrivalsSection } from "@/components/home/HomeSections";
import { IdentitySpotlight } from "@/components/identity/IdentitySpotlight";

export const metadata: Metadata = {
  title: "Collections",
  description: "Casquettes, t-shirts, hoodies et accessoires : explore les collections TCHAKAN.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Explore nos collections"
        intro="Chaque collection porte la même énergie : la force de nos origines et l'authenticité de notre style. Éditions limitées et nouvelles collections à venir."
      />
      <div className="-mt-16">
        <CollectionSection showHeading={false} />
      </div>
      <IdentitySpotlight slot="collections" tone="ink" />
      <NewArrivalsSection />
    </>
  );
}
