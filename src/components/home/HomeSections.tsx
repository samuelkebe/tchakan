import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLatestProducts } from "@/lib/catalog";
import { getCatalog } from "@/lib/catalog-source";
import { media } from "@/config/media";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { Reveal } from "@/components/ui/Reveal";
import { Visual } from "@/components/ui/Visual";
import { Annotation, BrushUnderline, SectionHeading } from "@/components/ui/Brand";

export async function NewArrivalsSection() {
  const latest = getLatestProducts((await getCatalog()).products, 4);
  if (!latest.length) return null;
  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="new-title">
      <div className="container-x">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div id="new-title">
            <SectionHeading eyebrow="Nouveautés" title="Les dernières pièces" />
          </div>
          <Link href="/boutique?tri=nouveautes" className="group inline-flex items-center gap-2 self-start text-sm font-bold uppercase tracking-[0.14em] md:self-auto">
            <span className="underline decoration-sage decoration-2 underline-offset-[6px] group-hover:decoration-forest">Tout voir</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <ProductGrid products={latest} />
      </div>
    </section>
  );
}

export function CampaignSection() {
  return (
    <section className="relative overflow-hidden bg-ink text-cream" aria-labelledby="campaign-title">
      <Visual
        src={media.campaign}
        alt="Campagne TCHAKAN"
        kind="campaign"
        tone="ink"
        sizes="100vw"
        label="Photo de campagne à venir"
        className="absolute inset-0"
      />
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-ink/80 via-ink/40 to-transparent" aria-hidden />
      <div className="container-x relative z-[3] flex min-h-[80svh] flex-col justify-center py-24 md:min-h-[88vh]">
        <Reveal>
          <p className="eyebrow text-sage">Campagne</p>
          <h2 id="campaign-title" className="mt-5 font-brush uppercase leading-[0.85]">
            <span className="block text-[3.4rem] sm:text-7xl lg:text-[8.5rem]">Porte ton</span>
            <span className="relative block w-fit text-[3.4rem] text-sage sm:text-7xl lg:text-[8.5rem]">
              identité.
              <BrushUnderline className="absolute -bottom-3 left-0 h-4 w-full text-cream/80" />
            </span>
            <span className="mt-6 block text-[2.2rem] sm:text-5xl lg:text-[4.5rem]">Affirme ta force.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/boutique" className="btn btn-light">
            Shopper la collection
          </Link>
          <Annotation className="self-center text-mist sm:ml-4">— TCHAKAN, une vibe, un état d&apos;esprit</Annotation>
        </Reveal>
      </div>
    </section>
  );
}
