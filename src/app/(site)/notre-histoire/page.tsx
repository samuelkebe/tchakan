import type { Metadata } from "next";
import Link from "next/link";
import { media } from "@/config/media";
import { Visual } from "@/components/ui/Visual";
import { Reveal } from "@/components/ui/Reveal";
import { Annotation, BrushCircle, BrushUnderline } from "@/components/ui/Brand";
import { IdentitySpotlight } from "@/components/identity/IdentitySpotlight";

export const metadata: Metadata = {
  title: "Notre histoire",
  description: "Tchakan signifie force et authenticité en langue bété. Découvrez les racines, les valeurs et la vision de la marque.",
  alternates: { canonical: "/notre-histoire" },
};

const values = [
  { title: "Force", text: "La force de nos origines, que chaque pièce porte fièrement." },
  { title: "Authenticité", text: "Être soi, sans filtre. Nous affirmons un état d'esprit plutôt que de suivre les tendances." },
  { title: "Identité", text: "Chaque pièce raconte une histoire, chaque détail exprime une personnalité." },
];

export default function StoryPage() {
  return (
    <>
      {/* Ouverture */}
      <section className="container-x pb-16 pt-10 md:pt-16">
        <p className="eyebrow text-leaf">Notre histoire</p>
        <h1 className="mt-5 font-brush uppercase leading-[0.86]">
          <span className="block text-[3.3rem] sm:text-7xl lg:text-[8rem]">Nos racines.</span>
          <span className="block text-[3.3rem] text-leaf sm:text-7xl lg:ml-[12%] lg:text-[8rem]">Notre force.</span>
          <span className="relative block w-fit text-[3.3rem] sm:text-7xl lg:ml-[4%] lg:text-[8rem]">
            Notre identité.
            <BrushUnderline className="absolute -bottom-3 left-0 h-4 w-full text-sage" />
          </span>
        </h1>
      </section>

      <Reveal className="container-x">
        <Visual
          src={media.storyHero}
          alt="L'univers TCHAKAN"
          kind="portrait"
          tone="forest"
          sizes="100vw"
          label="Photo lifestyle à venir"
          className="aspect-[4/5] w-full rounded-[2rem] sm:aspect-[16/8]"
        />
      </Reveal>

      {/* Le nom */}
      <section className="container-x grid gap-10 py-20 md:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-leaf">Le nom</p>
          <p className="mt-5 font-brush text-[5rem] leading-none text-forest sm:text-[7rem]">
            <span className="relative inline-block px-2">
              Tchakan
              <BrushCircle className="absolute -inset-x-4 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+2rem)] text-sage" />
            </span>
          </p>
          <Annotation className="mt-4 block text-leaf">langue bété → force & authenticité</Annotation>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <p className="text-xl leading-relaxed md:text-2xl">
            Issu de la langue bété, <strong>Tchakan signifie force et authenticité</strong> : deux valeurs que la marque
            porte fièrement à travers chacune de ses pièces.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">
            Tchakan, c&apos;est la force de nos origines et l&apos;authenticité de notre identité. Un nom qui rappelle d&apos;où
            l&apos;on vient, et qui donne l&apos;élan pour affirmer qui l&apos;on est.
          </p>
        </Reveal>
      </section>

      {/* Valeurs */}
      <section className="grain relative overflow-hidden bg-forest py-20 text-cream md:py-28">
        <div className="pattern-tribal absolute inset-0" aria-hidden />
        <div className="container-x relative">
          <Reveal>
            <p className="eyebrow text-sage">Nos valeurs</p>
            <h2 className="brush-title mt-4 text-[2.8rem] sm:text-6xl">Ce que l&apos;on porte</h2>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="border-t border-cream/20 pt-6">
                <p className="font-brush text-lg text-sage">0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-bold uppercase tracking-tight">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Authenticité & inspiration : composition asymétrique */}
      <section className="container-x grid items-center gap-12 py-20 md:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-6 lg:col-start-1">
          <Visual
            src={media.storyRoots}
            alt="Inspiration culturelle TCHAKAN"
            kind="portrait"
            tone="sage"
            sizes="(min-width: 1024px) 50vw, 100vw"
            label="Photo à venir"
            className="aspect-[4/5] w-full rounded-[2rem] lg:-rotate-1"
          />
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="eyebrow text-leaf">Authenticité & inspiration</p>
            <h2 className="brush-title mt-4 text-[2.6rem] sm:text-5xl">La culture comme moteur</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              TCHAKAN célèbre l&apos;identité, la culture et l&apos;expression personnelle. La marque puise dans ses racines
              africaines pour créer un streetwear contemporain, sincère et assumé.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              L&apos;authenticité n&apos;est pas une tendance : c&apos;est le point de départ. Porter TCHAKAN, c&apos;est afficher
              ce que l&apos;on est, avec fierté.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vision */}
      <section className="paper py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-leaf">Vision</p>
              <h2 className="brush-title mt-4 text-[2.6rem] sm:text-5xl">Une vibe. Un état d&apos;esprit.</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/75">
                Casquettes, t-shirts, hoodies, accessoires, puis de futures collections et éditions limitées : TCHAKAN
                grandit avec sa communauté, pièce après pièce.
              </p>
              <blockquote className="mt-8 border-l-4 border-sage pl-5 text-xl font-semibold leading-snug md:text-2xl">
                « Tchakan, c&apos;est plus qu&apos;un vêtement, c&apos;est une vibe, un état d&apos;esprit. »
              </blockquote>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/boutique" className="btn btn-primary">
                  Découvrir la collection
                </Link>
                <Link href="/contact" className="btn btn-outline-dark">
                  Nous contacter
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <Visual
              src={media.storyVision}
              alt="La vision TCHAKAN"
              kind="campaign"
              tone="ink"
              sizes="(min-width: 1024px) 40vw, 100vw"
              label="Photo à venir"
              className="aspect-square w-full rounded-[2rem] lg:rotate-2"
            />
          </Reveal>
        </div>
      </section>
      <IdentitySpotlight slot="notre-histoire" tone="paper" />
    </>
  );
}
