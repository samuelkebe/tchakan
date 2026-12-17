import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShopView } from "@/components/shop/ShopView";
import { IdentitySpotlight } from "@/components/identity/IdentitySpotlight";

export const metadata: Metadata = {
  title: "Boutique",
  description: "Casquettes, t-shirts, hoodies et accessoires TCHAKAN. Commande simple et rapide sur WhatsApp.",
  alternates: { canonical: "/boutique" },
};

export default function ShopPage() {
  return (
    <>
      <PageHeader eyebrow="Boutique" title="Toute la collection" note="choisis ta pièce, commande sur WhatsApp" />
      <Suspense fallback={<div className="container-x min-h-[60vh]" />}>
        <ShopView />
      </Suspense>
      <IdentitySpotlight slot="boutique" tone="paper" className="mt-20" />
    </>
  );
}
