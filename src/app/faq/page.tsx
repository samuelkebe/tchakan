import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { InfoPage, ToComplete } from "@/components/ui/InfoPage";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Commandes WhatsApp, disponibilités, livraison, tailles et paiement : les réponses à vos questions.",
  alternates: { canonical: "/faq" },
};

type QA = { q: string; a: React.ReactNode; todo?: string };

const groups: { title: string; items: QA[] }[] = [
  {
    title: "Commander sur WhatsApp",
    items: [
      {
        q: "Comment passer commande ?",
        a: (
          <>
            <p>Ajoute tes pièces au panier en choisissant taille et couleur, puis clique sur « Passer commande sur WhatsApp ».</p>
            <p>Renseigne tes informations de livraison : WhatsApp s&apos;ouvre avec un récapitulatif complet de ta commande. Il ne te reste qu&apos;à envoyer le message.</p>
          </>
        ),
      },
      {
        q: "Ma commande est-elle confirmée dès l'envoi du message ?",
        a: <p>Non. L&apos;envoi du message transmet ta demande. L&apos;équipe TCHAKAN vérifie la disponibilité des articles puis te confirme la commande, la livraison et le paiement directement sur WhatsApp.</p>,
      },
      {
        q: "Je n'ai pas WhatsApp, comment faire ?",
        a: <p>WhatsApp est aujourd&apos;hui le canal de commande de la boutique. Le lien fonctionne sur téléphone comme sur ordinateur (WhatsApp Web). Pour toute autre demande, consulte la page <Link href="/contact">Contact</Link>.</p>,
      },
      {
        q: "Puis-je modifier ma commande après l'avoir envoyée ?",
        a: <p>Oui, tant qu&apos;elle n&apos;a pas été confirmée : réponds simplement dans la conversation WhatsApp en précisant la modification souhaitée.</p>,
      },
    ],
  },
  {
    title: "Disponibilités",
    items: [
      {
        q: "Les articles affichés sont-ils disponibles ?",
        a: <p>Le site indique la disponibilité de chaque produit (en stock, stock limité ou épuisé). La disponibilité définitive est toujours confirmée par l&apos;équipe sur WhatsApp avant validation.</p>,
      },
      {
        q: "Un produit est épuisé, sera-t-il réassorti ?",
        a: <p>Sur la fiche d&apos;un produit épuisé, utilise le lien « Être prévenu du retour en stock » pour poser la question sur WhatsApp. Les éditions limitées, elles, ne sont pas forcément rééditées.</p>,
      },
    ],
  },
  {
    title: "Livraison",
    items: [
      {
        q: "Où livrez-vous et en combien de temps ?",
        a: <p>Les zones, délais et frais de livraison te sont communiqués sur WhatsApp selon ta ville et ton quartier. Consulte aussi la page <Link href="/livraison-retours">Livraison et retours</Link>.</p>,
        todo: "zones desservies, délais indicatifs et tarifs de livraison.",
      },
    ],
  },
  {
    title: "Tailles",
    items: [
      {
        q: "Comment choisir ma taille ?",
        a: <p>Consulte le <Link href="/guide-des-tailles">guide des tailles</Link>. En cas de doute, demande conseil sur WhatsApp avant de confirmer : l&apos;équipe t&apos;aide à trouver la bonne taille.</p>,
      },
    ],
  },
  {
    title: "Paiement",
    items: [
      {
        q: "Puis-je payer en ligne ?",
        a: <p>Non, le site ne propose pas de paiement en ligne. Les moyens et le moment du paiement sont convenus avec l&apos;équipe sur WhatsApp, au moment de la confirmation de ta commande.</p>,
        todo: "liste des moyens de paiement acceptés (espèces à la livraison, mobile money, etc.).",
      },
      {
        q: "Les prix affichés sont-ils définitifs ?",
        a: <p>Les prix sont indiqués en FCFA. Le total affiché est un total estimé hors frais de livraison : le montant final t&apos;est confirmé sur WhatsApp.</p>,
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <InfoPage eyebrow="Aide" title="Questions fréquentes" intro="Tout ce qu'il faut savoir pour commander tes pièces TCHAKAN en toute simplicité.">
      {groups.map((g) => (
        <section key={g.title} className="mb-12">
          <h2 className="!mt-0 !mb-4 !text-sm !font-bold uppercase tracking-[0.18em] text-leaf">{g.title}</h2>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {g.items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="pb-6">
                  {item.a}
                  {item.todo && <ToComplete>{item.todo}</ToComplete>}
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}
    </InfoPage>
  );
}
