import { siteConfig } from "@/config/site";

/** Bandeau défilant. Les messages se modifient dans src/config/site.ts. */
export function AnnouncementBar() {
  const items = siteConfig.announcements;
  if (!items.length) return null;
  const row = [...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden bg-forest text-cream" role="region" aria-label="Annonces">
      <p className="sr-only">{items.join(" · ")}</p>
      <div aria-hidden className="flex w-max animate-marquee py-2.5 hover:[animation-play-state:paused]">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {row.map((text, i) => (
              <span key={`${half}-${i}`} className="eyebrow flex items-center gap-6 px-6 text-[0.65rem]">
                {text}
                <span className="text-sage">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
