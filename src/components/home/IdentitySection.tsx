import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { media } from "@/config/media";
import { Visual } from "@/components/ui/Visual";
import { Reveal } from "@/components/ui/Reveal";
import { Annotation, BrushCircle } from "@/components/ui/Brand";

export function IdentitySection() {
  return (
    <section className="paper relative overflow-hidden py-20 md:py-32" aria-labelledby="identity-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-5">
          <Visual
            src={media.identity}
            alt="Lifestyle TCHAKAN"
            kind="portrait"
            tone="sage"
            sizes="(min-width: 1024px) 40vw, 100vw"
            label="Photo lifestyle à venir"
            className="aspect-[3/4] w-full max-w-md rounded-[2rem] lg:max-w-none"
          />
          <div className="absolute -bottom-6 right-0 rotate-3 rounded-2xl bg-forest px-5 py-4 text-cream shadow-xl sm:right-6 lg:-right-10">
            <p className="font-brush text-3xl leading-none">Bété</p>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-mist">Tchakan = force & authenticité</p>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow text-leaf">L&apos;esprit TCHAKAN</p>
            <h2 id="identity-title" className="brush-title mt-4 text-[clamp(2.4rem,11vw,2.9rem)] sm:text-6xl lg:text-[5rem]">
              Bien plus
              <br />
              qu&apos;un <br className="sm:hidden" />
              <span className="relative inline-block px-2 text-forest">
                vêtement.
                <BrushCircle className="absolute -inset-x-3 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] text-sage" />
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/80 md:text-xl">
              Tchakan, c&apos;est la force de nos origines et l&apos;authenticité de notre identité. Chaque pièce raconte une
              histoire, chaque détail exprime une personnalité. Nous ne suivons pas simplement les tendances, nous
              affirmons un état d&apos;esprit.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            {["Force", "Authenticité", "Identité"].map((v, i) => (
              <span key={v} className="flex items-center gap-3">
                <span className="font-brush text-sm text-leaf">0{i + 1}</span>
                <span className="text-sm font-bold uppercase tracking-[0.18em]">{v}</span>
              </span>
            ))}
          </Reveal>
          <Reveal delay={0.24} className="mt-10 flex items-center gap-6">
            <Link href="/notre-histoire" className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em]">
              <span className="underline decoration-sage decoration-2 underline-offset-[6px] group-hover:decoration-forest">
                Lire notre histoire
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Annotation className="hidden rotate-[-4deg] text-leaf sm:inline">une vibe, un état d&apos;esprit</Annotation>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
