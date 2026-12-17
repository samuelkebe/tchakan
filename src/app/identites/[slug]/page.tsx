import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getIdentity, identities } from "@/data/identities";
import { IdentityComposition } from "@/components/identity/IdentityComposition";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/format";

export function generateStaticParams() {
  return identities.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const identity = getIdentity(slug);
  if (!identity) return {};
  return {
    title: `${identity.name} — Identity Collection`,
    description: identity.presentation ?? `Le peuple ${identity.name} dans la TCHAKAN Identity Collection.`,
    alternates: { canonical: `/identites/${identity.slug}` },
  };
}

export default async function IdentityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const identity = getIdentity(slug);
  if (!identity) notFound();

  const index = identities.findIndex((i) => i.slug === identity.slug);
  const prev = identities[(index - 1 + identities.length) % identities.length];
  const next = identities[(index + 1) % identities.length];

  return (
    <article className="container-x pb-24 pt-8 md:pt-12">
      <Link href="/identites" className="inline-flex items-center gap-2 text-sm font-semibold text-ink/60 hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Toutes nos identités
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgba(23,26,23,0.5)]">
            <IdentityComposition identity={identity} variant="full" priority />
          </div>
          <p className="mt-3 text-center text-xs text-ink/50">
            Composition graphique TCHAKAN — piste de print pour hoodie ou t-shirt.
          </p>
        </div>

        <div>
          <p className="eyebrow text-leaf">Identity Collection · Groupe {identity.family}</p>
          <h1 className="mt-6 pt-2 font-condensed text-[clamp(3.5rem,12vw,7rem)] uppercase leading-[0.88]">{identity.name}</h1>
          {identity.altNames.length > 0 && (
            <p className="mt-3 text-sm text-ink/55">Aussi appelés : {identity.altNames.join(", ")}</p>
          )}

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <Fact label="Groupe linguistique" value={identity.family} note={identity.familyNote} />
            <Fact label="Localisation" value={identity.regions} />
          </dl>

          <Section title="Le peuple">
            <Text value={identity.presentation} />
          </Section>

          <Section title="Arts et traditions">
            <Text value={identity.arts} />
          </Section>

          <Section title="Élément culturel documenté">
            {identity.centralElement ? (
              <>
                <p className="font-condensed text-2xl uppercase">{identity.centralElement.name}</p>
                <p className="mt-2">{identity.centralElement.description}</p>
                {identity.centralElement.caution && (
                  <p className="mt-4 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong>Précaution culturelle.</strong> {identity.centralElement.caution}
                    </span>
                  </p>
                )}
                <SourceLink url={identity.centralElement.source} />
              </>
            ) : (
              <ToComplete>Élément culturel central à documenter avant toute création.</ToComplete>
            )}
          </Section>

          <Section title="Symboles et motifs">
            {identity.symbols.length ? (
              <ul className="space-y-3">
                {identity.symbols.map((s) => (
                  <li key={s.name}>
                    <strong>{s.name}</strong> — {s.meaning} <SourceLink url={s.source} inline />
                  </li>
                ))}
              </ul>
            ) : (
              <ToComplete>
                Aucun symbole propre à ce peuple n&apos;a encore été documenté. Les ornements de la composition sont des signes graphiques
                TCHAKAN neutres, non attribués à cette culture.
              </ToComplete>
            )}
          </Section>

          <Section title="Visuel central">
            {identity.visual ? (
              <dl className="grid gap-1 text-sm">
                <div><dt className="inline font-semibold">Crédit : </dt><dd className="inline">{identity.visual.credit}</dd></div>
                <div><dt className="inline font-semibold">Licence : </dt><dd className="inline">{identity.visual.license}</dd></div>
                {identity.visual.restrictions && <div><dt className="inline font-semibold">Restrictions : </dt><dd className="inline">{identity.visual.restrictions}</dd></div>}
                <SourceLink url={identity.visual.sourceUrl} />
              </dl>
            ) : (
              <ToComplete>
                Visuel à fournir : photo détourée ou illustration originale, avec sa provenance, son attribution culturelle, son crédit, sa
                licence et ses éventuelles restrictions d&apos;utilisation.
              </ToComplete>
            )}
          </Section>

          {identity.print && (
            <Section title="Le print TCHAKAN">
              <a href={identity.print.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl bg-paper">
                <Image
                  src={identity.print.src}
                  alt={`Hoodie TCHAKAN Identity ${identity.name}, face et dos`}
                  width={2048}
                  height={1365}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="h-auto w-full"
                />
              </a>
              <p className="mt-3 text-sm">
                Objet central du print : <strong>{identity.print.objectName}</strong>.{" "}
                <a href={identity.print.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-ink/55 underline underline-offset-4 hover:text-forest">
                  Publication d&apos;origine
                </a>
              </p>
              {identity.family !== "Akan" && (
                <p className="mt-3 flex gap-2 text-xs text-ink/60">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    Le grand symbole en spirales (Dwennimmen) et les petits glyphes du print (dont Adinkrahene et Duafe) sont des symboles
                    adinkra d&apos;origine akan : ils ne sont pas propres au peuple {identity.name}.{" "}
                    <a href="https://prod.lsa.umich.edu/daas/engagement/adinkra_symbols.html" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      Source
                    </a>
                  </span>
                </p>
              )}
              <details className="mt-4 rounded-2xl border border-ink/10 bg-white p-4 text-sm">
                <summary className="cursor-pointer font-semibold">Texte imprimé au dos (transcription)</summary>
                <div className="mt-3 space-y-3 text-ink/75">
                  {identity.print.text.map((t, i) => (
                    <p key={i}>{t}</p>
                  ))}
                </div>
              </details>
              {identity.print.review.length > 0 ? (
                <ul className="mt-4 space-y-2 text-sm">
                  {identity.print.review.map((r, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        className={cn(
                          "mt-0.5 h-fit shrink-0 rounded-full px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide",
                          r.status === "vérifié" && "bg-mist text-forest",
                          r.status === "non vérifié" && "bg-ink/5 text-ink/60",
                          r.status === "à corriger" && "bg-amber-100 text-amber-900",
                        )}
                      >
                        {r.status}
                      </span>
                      <span>
                        <span className="italic">« {r.claim} »</span> — {r.note}{" "}
                        {r.source && <SourceLink url={r.source} inline />}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ToComplete>Vérification documentaire du texte imprimé en cours.</ToComplete>
              )}
            </Section>
          )}

          <Section title="Sources">
            {identity.sources.length ? (
              <ul className="space-y-2 text-sm">
                {identity.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 underline underline-offset-4 hover:text-forest">
                      {s.label} <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <ToComplete>Sources à ajouter.</ToComplete>
            )}
            <p className="mt-4 text-xs text-ink/50">
              Niveau de documentation : {identity.confidence}.{identity.notes && <> {identity.notes}</>}
            </p>
          </Section>

          <Reveal className="mt-12 rounded-[1.5rem] bg-forest p-7 text-cream">
            <p className="brush-title text-3xl">Porter son identité</p>
            <p className="mt-3 text-cream/75">
              Les pièces de l&apos;Identity Collection sont présentées dans la boutique et se commandent sur WhatsApp.
            </p>
            <Link href="/boutique" className="btn btn-light mt-6">
              Voir la boutique <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>

      <nav aria-label="Autres identités" className="mt-20 grid grid-cols-2 gap-4 border-t border-ink/10 pt-8">
        <Link href={`/identites/${prev.slug}`} className="group">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">← Précédente</span>
          <span className="mt-1 block font-condensed text-3xl uppercase group-hover:text-forest">{prev.name}</span>
        </Link>
        <Link href={`/identites/${next.slug}`} className="group text-right">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">Suivante →</span>
          <span className="mt-1 block font-condensed text-3xl uppercase group-hover:text-forest">{next.name}</span>
        </Link>
      </nav>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 border-t border-ink/10 pt-6">
      <h2 className="eyebrow text-ink/55">{title}</h2>
      <div className="mt-4 leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

function Fact({ label, value, note }: { label: string; value: string | null; note?: string | null }) {
  return (
    <div className="rounded-2xl bg-paper p-5">
      <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">{label}</dt>
      <dd className="mt-1.5 font-semibold">{value ?? <span className="text-ink/45">À compléter</span>}</dd>
      {note && <dd className="mt-1.5 text-xs text-ink/55">{note}</dd>}
    </div>
  );
}

function Text({ value }: { value: string | null }) {
  return value ? <p>{value}</p> : <ToComplete>Information à documenter à partir de sources fiables.</ToComplete>;
}

function ToComplete({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-ink/20 p-4 text-sm text-ink/55">{children}</p>;
}

function SourceLink({ url, inline }: { url: string; inline?: boolean }) {
  let host = url;
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {}
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center gap-1 text-xs text-ink/55 underline underline-offset-4 hover:text-forest", !inline && "mt-3")}
    >
      Source : {host} <ExternalLink className="h-3 w-3" />
    </a>
  );
}
