import type { Metadata } from "next";
import { InfoPage, ToComplete } from "@/components/ui/InfoPage";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  alternates: { canonical: "/confidentialite" },
};

export default function PrivacyPage() {
  return (
    <InfoPage eyebrow="Informations légales" title="Politique de confidentialité" draft>
      <h2>Ce que fait ce site</h2>
      <ul>
        <li>
          <strong>Panier :</strong> le contenu de ton panier est enregistré uniquement dans ton navigateur (stockage
          local) pour être conservé si tu recharges la page. Il n&apos;est pas envoyé à un serveur.
        </li>
        <li>
          <strong>Commande :</strong> les informations saisies dans le formulaire de commande (nom, téléphone, adresse…)
          servent uniquement à préremplir le message WhatsApp. Elles ne sont ni enregistrées ni transmises par le site :
          c&apos;est toi qui envoies le message depuis WhatsApp.
        </li>
        <li>
          <strong>Vidéos TikTok :</strong> les vidéos intégrées (accueil, galerie) sont chargées depuis TikTok lorsque tu
          fais défiler la page jusqu&apos;à elles ; TikTok peut alors déposer ses propres traceurs.
        </li>
      </ul>

      <h2>Données échangées sur WhatsApp</h2>
      <p>Les messages envoyés à TCHAKAN sur WhatsApp sont utilisés pour traiter ta commande et te répondre.</p>
      <ToComplete>[Responsable du traitement] · [Durée de conservation] · [Destinataires éventuels, ex. livreurs] · [Modalités d&apos;exercice de tes droits : accès, rectification, suppression] · [Contact]</ToComplete>

      <h2>Mesure d&apos;audience</h2>
      <ToComplete>[Outil de statistiques éventuellement utilisé et bandeau de consentement associé]</ToComplete>
    </InfoPage>
  );
}
