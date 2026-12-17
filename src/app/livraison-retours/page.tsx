import type { Metadata } from "next";
import { InfoPage, ToComplete } from "@/components/ui/InfoPage";

export const metadata: Metadata = {
  title: "Livraison et retours",
  description: "Informations de livraison et de retour des commandes TCHAKAN.",
  alternates: { canonical: "/livraison-retours" },
};

export default function ShippingPage() {
  return (
    <InfoPage eyebrow="Aide" title="Livraison et retours" draft>
      <h2>Comment se passe la livraison ?</h2>
      <p>
        Après l&apos;envoi de ta commande sur WhatsApp, l&apos;équipe TCHAKAN te confirme la disponibilité des articles, les
        frais de livraison et le délai selon ta ville et ton quartier. La livraison est organisée une fois la commande
        validée ensemble.
      </p>
      <ToComplete>[Zones desservies] · [Délais indicatifs par zone] · [Frais de livraison] · [Mode de livraison : livreur, point de retrait…]</ToComplete>

      <h2>Suivi de commande</h2>
      <p>Le suivi se fait directement dans ta conversation WhatsApp avec TCHAKAN.</p>

      <h2>Échanges et retours</h2>
      <p>Pour toute demande d&apos;échange ou de retour, contacte l&apos;équipe sur WhatsApp en précisant ta commande.</p>
      <ToComplete>[Conditions d&apos;échange ou de retour] · [Délai pour en faire la demande] · [État requis des articles] · [Prise en charge des frais] · [Articles exclus, ex. éditions limitées]</ToComplete>
    </InfoPage>
  );
}
