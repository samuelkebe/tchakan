import type { Metadata } from "next";
import { InfoPage, ToComplete } from "@/components/ui/InfoPage";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  alternates: { canonical: "/cgv" },
};

export default function CgvPage() {
  return (
    <InfoPage eyebrow="Informations légales" title="Conditions générales de vente" draft>
      <h2>1. Objet</h2>
      <p>Les présentes conditions encadrent les ventes de produits TCHAKAN commandés via le site et finalisées sur WhatsApp.</p>
      <ToComplete>[Raison sociale, forme juridique, adresse du siège, numéro d&apos;immatriculation du vendeur]</ToComplete>

      <h2>2. Commande</h2>
      <p>
        Le client constitue son panier sur le site puis transmet un récapitulatif de commande via WhatsApp. La commande
        n&apos;est définitive qu&apos;après confirmation expresse de TCHAKAN sur WhatsApp (disponibilité, prix total, livraison
        et modalités de paiement).
      </p>

      <h2>3. Prix</h2>
      <p>Les prix sont indiqués en francs CFA (FCFA). Le total affiché sur le site est estimatif et hors frais de livraison.</p>
      <ToComplete>[Taxes applicables] · [Conditions de validité des promotions]</ToComplete>

      <h2>4. Paiement</h2>
      <p>Aucun paiement n&apos;est effectué sur le site. Les modalités de paiement sont convenues sur WhatsApp lors de la confirmation.</p>
      <ToComplete>[Moyens de paiement acceptés] · [Moment du paiement]</ToComplete>

      <h2>5. Livraison</h2>
      <ToComplete>[Zones, délais, frais, transfert des risques]</ToComplete>

      <h2>6. Échanges, retours et réclamations</h2>
      <ToComplete>[Conditions et délais d&apos;échange ou de retour, procédure de réclamation]</ToComplete>

      <h2>7. Droit applicable</h2>
      <ToComplete>[Droit applicable et juridiction compétente]</ToComplete>
    </InfoPage>
  );
}
