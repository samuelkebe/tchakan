import type { Metadata } from "next";
import { InfoPage, ToComplete } from "@/components/ui/InfoPage";

export const metadata: Metadata = {
  title: "Mentions légales",
  alternates: { canonical: "/mentions-legales" },
};

export default function LegalPage() {
  return (
    <InfoPage eyebrow="Informations légales" title="Mentions légales" draft>
      <h2>Éditeur du site</h2>
      <ToComplete>[Nom ou raison sociale] · [Forme juridique] · [Adresse] · [Numéro d&apos;immatriculation] · [Contact] · [Directeur ou directrice de la publication]</ToComplete>

      <h2>Hébergement</h2>
      <ToComplete>[Nom, adresse et contact de l&apos;hébergeur]</ToComplete>

      <h2>Propriété intellectuelle</h2>
      <p>
        La marque TCHAKAN, son logo, ses visuels et les contenus de ce site sont protégés. Toute reproduction sans
        autorisation préalable est interdite.
      </p>
    </InfoPage>
  );
}
