import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CheckoutForm } from "@/components/cart/CheckoutForm";

export const metadata: Metadata = {
  title: "Commande WhatsApp",
  description: "Finalise ta commande TCHAKAN sur WhatsApp.",
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Commande"
        title="Ta commande"
        intro="Renseigne tes informations : nous préparons un récapitulatif complet que tu envoies à TCHAKAN sur WhatsApp."
      />
      <CheckoutForm />
    </>
  );
}
