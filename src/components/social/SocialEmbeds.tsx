"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { TikTokIcon, FacebookIcon } from "@/components/ui/Icons";

/** Ne monte le contenu tiers qu'à l'approche de l'écran (performance). */
function useNearViewport<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  return { ref, near };
}

/**
 * Flux du profil TikTok (dernières vidéos publiées), via l'intégration officielle
 * « creator embed ». Se met à jour automatiquement à chaque nouvelle vidéo.
 */
export function TikTokProfileEmbed() {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  const handle = siteConfig.social.tiktokHandle.replace("@", "");

  useEffect(() => {
    if (!near) return;
    // Recharger le script pour qu'il transforme le bloc qui vient d'être monté.
    document.querySelectorAll('script[data-tiktok-embed]').forEach((s) => s.remove());
    const s = document.createElement("script");
    s.src = "https://www.tiktok.com/embed.js";
    s.async = true;
    s.dataset.tiktokEmbed = "";
    document.body.appendChild(s);
  }, [near]);

  return (
    <div ref={ref} className="flex min-h-[22rem] w-full justify-center overflow-hidden rounded-[1.5rem]">
      {near ? (
        <blockquote
          className="tiktok-embed !m-0 w-full !max-w-[780px]"
          cite={siteConfig.social.tiktok}
          data-unique-id={handle}
          data-embed-type="creator"
          style={{ minWidth: 288 }}
        >
          <section>
            <a target="_blank" rel="noopener noreferrer" href={`${siteConfig.social.tiktok}?refer=creator_embed`}>
              {siteConfig.social.tiktokHandle}
            </a>
          </section>
        </blockquote>
      ) : (
        <EmbedPlaceholder icon={<TikTokIcon className="h-6 w-6" />} label="Chargement des vidéos TikTok…" />
      )}
    </div>
  );
}

/** Vidéo TikTok précise (identifiant numérique), chargée au clic. */
export function TikTokVideoEmbed({ id }: { id: string }) {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref} className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-ink">
      {near && (
        <iframe
          src={`https://www.tiktok.com/embed/v2/${id}`}
          title="Vidéo TikTok TCHAKAN"
          allow="encrypted-media; fullscreen"
          loading="lazy"
          className="absolute inset-0 h-full w-full"
        />
      )}
    </div>
  );
}

/**
 * Lien vers une photo ou publication Facebook.
 * (Facebook bloque l'intégration de ces photos de page : on renvoie vers la publication.)
 */
export function FacebookPostCard({ href, index }: { href: string; index: number }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grain relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-forest p-4 text-cream sm:p-6"
    >
      <span className="pattern-tribal absolute inset-0" aria-hidden />
      <span className="relative z-[2] grid h-12 w-12 place-items-center rounded-full bg-cream text-forest transition-transform group-hover:-rotate-6">
        <FacebookIcon className="h-5 w-5" />
      </span>
      <span className="relative z-[2]">
        <span className="eyebrow text-sage">Photo {String(index + 1).padStart(2, "0")}</span>
        <span className="brush-title mt-2 block text-xl sm:text-3xl">Voir sur Facebook</span>
        <span className="mt-2 hidden text-sm text-mist sm:block">Nouvel onglet</span>
      </span>
    </a>
  );
}

function EmbedPlaceholder({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex h-[22rem] w-full flex-col items-center justify-center gap-3 text-ink/50">
      {icon}
      <span className="text-sm">{label}</span>
    </div>
  );
}
