import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { media } from "@/config/media";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { PhotoGallery } from "@/components/social/PhotoGallery";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FacebookPostCard, TikTokProfileEmbed, TikTokVideoEmbed } from "@/components/social/SocialEmbeds";
import { IdentitySpotlight } from "@/components/identity/IdentitySpotlight";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Photos et vidéos TCHAKAN publiées sur TikTok et Facebook : les looks, les pièces et la communauté.",
  alternates: { canonical: "/galerie" },
};

export default function GalleryPage() {
  const { social, facebookPosts, tiktokVideoIds } = siteConfig;
  return (
    <>
      <PageHeader
        eyebrow="Galerie"
        title="La vibe en images"
        intro="Les photos et vidéos publiées par TCHAKAN sur ses réseaux : les pièces portées, les coulisses et la communauté."
        note="repérée une pièce ? commande-la sur WhatsApp"
      />

      <div className="container-x space-y-24 pb-24">
        {media.community.length > 0 && (
          <section aria-labelledby="g-photos">
            <Reveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 id="g-photos" className="brush-title text-4xl md:text-5xl">Les pièces portées</h2>
              <a
                href={buildWhatsAppUrl("Bonjour TCHAKAN ! J'ai vu une pièce dans votre galerie et j'aimerais avoir des informations.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp self-start"
              >
                <WhatsAppIcon className="h-5 w-5" /> Une pièce te plaît ?
              </a>
            </Reveal>
            <PhotoGallery photos={media.community} />
          </section>
        )}

        {/* TikTok */}
        <section aria-labelledby="g-tiktok">
          <Reveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="g-tiktok" className="brush-title flex items-center gap-3 text-4xl md:text-5xl">
              <TikTokIcon className="h-8 w-8" /> Sur TikTok
            </h2>
            <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-primary self-start">
              Suivre {social.tiktokHandle}
            </a>
          </Reveal>
          {tiktokVideoIds.length > 0 && (
            <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {tiktokVideoIds.map((id) => (
                <TikTokVideoEmbed key={id} id={id} />
              ))}
            </div>
          )}
          <TikTokProfileEmbed />
        </section>

        {/* Facebook */}
        {(facebookPosts.length > 0 || social.facebook) && (
          <section aria-labelledby="g-facebook">
            <Reveal className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 id="g-facebook" className="brush-title flex items-center gap-3 text-4xl md:text-5xl">
                <FacebookIcon className="h-8 w-8" /> Sur Facebook
              </h2>
              {social.facebook && (
                <a href={`${social.facebook}/photos`} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark self-start">
                  Voir toutes les photos
                </a>
              )}
            </Reveal>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
              {facebookPosts.map((href, i) => (
                <FacebookPostCard key={href} href={href} index={i} />
              ))}
            </div>
          </section>
        )}

      </div>
      <IdentitySpotlight slot="galerie" tone="paper" />
    </>
  );
}
