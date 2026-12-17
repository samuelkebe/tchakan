import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { IdentitiesGallery } from "@/components/identity/IdentitiesGallery";
import { families } from "@/data/identities";

export const metadata: Metadata = {
  title: "Nos identités — Identity Collection",
  description:
    "TCHAKAN Identity Collection : des compositions graphiques streetwear inspirées des peuples de Côte d'Ivoire, avec leur histoire et leurs sources.",
  alternates: { canonical: "/identites" },
};

export default function IdentitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="TCHAKAN — Identity Collection"
        title="Nos identités"
        intro="Chaque peuple de Côte d'Ivoire a son histoire, ses arts, ses objets. L'Identity Collection les met en avant à travers des compositions graphiques pensées comme des prints de hoodies et de t-shirts, sur le modèle de notre hoodie Identity."
        note="force. authenticité. identité."
      />

      <div className="container-x pb-24">
        <IdentitiesGallery />

        <Reveal className="mt-24 grid gap-8 rounded-[1.75rem] bg-paper p-8 md:grid-cols-2 md:p-12">
          <div>
            <h2 className="brush-title text-3xl md:text-4xl">Une démarche documentée</h2>
            <p className="mt-4 text-ink/70">
              Les informations présentées proviennent de sources publiques (musées, institutions, travaux de recherche), citées sur chaque
              fiche. Rien n&apos;est inventé : quand une information n&apos;est pas vérifiée, elle est signalée comme « à compléter ».
            </p>
            <p className="mt-4 text-ink/70">
              Certains objets sont liés à des contextes sacrés ou initiatiques. Ils sont signalés comme tels et ne sont pas utilisés comme
              simples décorations. Une correction, une source, un savoir à partager ?{" "}
              <Link href="/contact" className="font-semibold underline underline-offset-4">Écris-nous</Link>.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-4 self-center">
            {families.map((f) => (
              <div key={f.name} className="rounded-2xl bg-cream p-5">
                <dt className="font-condensed text-2xl uppercase">{f.name}</dt>
                <dd className="mt-1 text-sm text-ink/65">{f.description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </>
  );
}
