import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { Annotation, SectionHeading } from "@/components/ui/Brand";
import { TikTokIcon } from "@/components/ui/Icons";
import { TikTokProfileEmbed, TikTokVideoEmbed } from "@/components/social/SocialEmbeds";

/** Section Communauté : les vraies vidéos TikTok de la marque (chargées à l'approche de l'écran). */
export function CommunitySection() {
  const ids = siteConfig.tiktokVideoIds;
  return (
    <section className="relative overflow-hidden bg-forest py-20 text-cream md:py-28" aria-labelledby="community-title">
      <div className="pattern-tribal absolute inset-0 opacity-70" aria-hidden />
      <div className="container-x relative">
        <Reveal className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div id="community-title">
            <SectionHeading tone="cream" eyebrow="Communauté" title={<>TCHAKAN, c&apos;est aussi une communauté</>} />
          </div>
          <div className="lg:pb-2">
            <p className="text-lg leading-relaxed text-mist">
              Les coulisses, les looks, les nouveautés en avant-première : suis la marque sur TikTok et partage ton style
              TCHAKAN.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={siteConfig.social.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                <TikTokIcon className="h-4 w-4" /> Suivre {siteConfig.social.tiktokHandle}
              </a>
              <Link href="/galerie" className="btn btn-outline-light">
                La galerie <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-14">
          {ids.length > 0 ? (
            <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
              {ids.slice(0, 4).map((id) => (
                <div key={id} className="w-[72%] shrink-0 snap-start sm:w-[45%] md:w-auto">
                  <TikTokVideoEmbed id={id} />
                </div>
              ))}
            </div>
          ) : (
            <TikTokProfileEmbed />
          )}
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 text-mist">
          <Annotation className="text-sage">Tu portes TCHAKAN ?</Annotation>
          <span className="text-sm">Identifie {siteConfig.social.tiktokHandle} sur TikTok pour apparaître ici.</span>
        </Reveal>
      </div>
    </section>
  );
}
