import Link from "next/link";
import { PageHeader } from "./PageHeader";
import { WhatsAppIcon } from "./Icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** Gabarit des pages d'information (FAQ, livraison, CGV…). */
export function InfoPage({
  eyebrow,
  title,
  intro,
  children,
  draft,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  children: React.ReactNode;
  /** Affiche l'avertissement « contenu à compléter ». */
  draft?: boolean;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <div className="container-x grid gap-12 pb-24 lg:grid-cols-[1fr_18rem]">
        <article className="prose-tchakan max-w-3xl">
          {draft && <ToComplete>Cette page est un modèle : les passages entre crochets doivent être complétés par TCHAKAN (idéalement relus par un professionnel du droit) avant la mise en ligne.</ToComplete>}
          {children}
        </article>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.5rem] bg-forest p-6 text-cream">
            <p className="brush-title text-2xl">Une question ?</p>
            <p className="mt-2 text-sm text-mist">L&apos;équipe TCHAKAN te répond directement sur WhatsApp.</p>
            <a
              href={buildWhatsAppUrl("Bonjour TCHAKAN ! J'ai une question.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-5 w-full"
            >
              <WhatsAppIcon className="h-5 w-5" /> Écrire
            </a>
            <Link href="/faq" className="mt-3 block text-center text-xs font-semibold uppercase tracking-[0.14em] text-sage underline underline-offset-4">
              Voir la FAQ
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}

/** Encadré pour le contenu que TCHAKAN doit fournir (rien n'est inventé). */
export function ToComplete({ children }: { children: React.ReactNode }) {
  return (
    <p className="!my-6 rounded-2xl border border-dashed border-amber-400 bg-amber-50 px-4 py-3 text-sm !text-amber-900">
      <strong>À compléter : </strong>
      {children}
    </p>
  );
}
