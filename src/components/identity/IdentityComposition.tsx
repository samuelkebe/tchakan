import Image from "next/image";
import type { CSSProperties } from "react";
import { ImageOff } from "lucide-react";
import type { CulturalIdentity } from "@/data/identity-types";
import { cn } from "@/lib/format";

/**
 * Composition « TCHAKAN — Identity Collection », construite sur la structure du print au dos du hoodie :
 * grand nom condensé en fondu, objet central sur un halo concentrique, colonnes d'ornements,
 * bloc « Le peuple … » et signature de marque.
 *
 * IMPORTANT : les ornements géométriques dessinés ici sont des signes graphiques TCHAKAN neutres.
 * Ils ne sont attribués à aucune culture. Seuls les symboles listés dans `identity.symbols`
 * (sourcés) sont présentés comme propres à un peuple.
 */
export function IdentityComposition({
  identity,
  variant = "card",
  priority,
  className,
}: {
  identity: CulturalIdentity;
  /** card : vignette (sans texte long) · full : composition complète avec le bloc historique */
  variant?: "card" | "full";
  priority?: boolean;
  className?: string;
}) {
  const { palette } = identity;
  const name = identity.name.toUpperCase();
  const seed = hash(identity.slug);
  // Taille du grand nom ajustée à sa longueur pour occuper toute la largeur.
  const titleSize = Math.min(44, 86 / (0.46 * Math.max(name.length, 3)));
  const glyphs = rotate(GLYPHS, seed % GLYPHS.length);
  const full = variant === "full";

  return (
    <div
      className={cn("@container relative isolate aspect-[4/5] w-full overflow-hidden select-none", className)}
      style={{ background: palette.bg, color: palette.text } as CSSProperties}
      role="img"
      aria-label={`Composition graphique TCHAKAN Identity Collection — ${identity.name}`}
    >
      {/* Grain papier */}
      <div className="grain pointer-events-none absolute inset-0 opacity-60" aria-hidden />

      {/* A. Grand nom, étiré verticalement et en fondu, comme sur le print */}
      <p
        aria-hidden
        className="absolute inset-x-0 top-[2.5%] origin-top pt-[0.1em] text-center font-condensed leading-[0.86] tracking-[-0.01em]"
        style={{
          fontSize: `${titleSize}cqw`,
          transform: "scaleY(1.45)",
          backgroundImage: `linear-gradient(to bottom, ${palette.title} 42%, ${palette.title}00 90%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {name}
      </p>

      {/* C. Colonnes d'ornements latérales */}
      {[0, 1].map((side) => (
        <div
          key={side}
          aria-hidden
          className={cn("absolute top-[31%] flex w-[7cqw] flex-col items-center gap-[1.6cqw]", side ? "right-[6%]" : "left-[6%]")}
          style={{ color: palette.accent }}
        >
          {(side ? [...glyphs].reverse() : glyphs).slice(0, 5).map((G, i) => (
            <G key={i} className="h-[4.6cqw] w-[4.6cqw]" />
          ))}
        </div>
      ))}

      {/* B. Objet central sur halo */}
      <div className={cn("absolute left-1/2 aspect-square -translate-x-1/2", full ? "top-[20%] w-[56%]" : "top-[22%] w-[66%]")}>
        <Halo className="absolute inset-x-[-14%] bottom-[2%] h-[38%] w-[128%]" color={palette.accent} variant={seed % 3} />
        {identity.visual ? (
          <Image
            src={identity.visual.src}
            alt={identity.visual.alt}
            fill
            priority={priority}
            sizes={full ? "(min-width: 1024px) 40vw, 90vw" : "(min-width: 1024px) 22vw, 60vw"}
            className="object-contain object-bottom drop-shadow-[0_1.5cqw_1.5cqw_rgba(0,0,0,0.3)]"
          />
        ) : (
          <div
            className="absolute inset-x-[18%] bottom-[16%] top-[8%] flex flex-col items-center justify-center gap-[1.5cqw] rounded-[3cqw] border-[0.4cqw] border-dashed px-[3cqw] text-center"
            style={{ borderColor: `${palette.accent}99`, background: `${palette.bg}cc` }}
          >
            <ImageOff className="h-[6cqw] w-[6cqw] opacity-60" aria-hidden />
            <span className="font-condensed text-[3.6cqw] uppercase leading-tight tracking-wide" style={{ color: palette.title }}>
              {identity.centralElement?.name ?? "Élément central à documenter"}
            </span>
            <span className="text-[2.3cqw] font-semibold uppercase tracking-[0.18em] opacity-70">Visuel à fournir</span>
          </div>
        )}
      </div>

      {/* D. Bloc « Le peuple … » */}
      <div className="absolute bottom-[6%] left-[7%] w-[50%]">
        <p className="font-condensed uppercase leading-none" style={{ color: palette.title }}>
          <span className="block text-[3.2cqw]">Le</span>
          <span className="block text-[5.4cqw]">Peuple {name}</span>
        </p>
        <div className="mt-[1.6cqw] flex gap-[1.8cqw]" style={{ color: palette.accent }} aria-hidden>
          {glyphs.slice(2, 6).map((G, i) => (
            <G key={i} className="h-[3.6cqw] w-[3.6cqw]" />
          ))}
        </div>
        {full ? (
          <p className="mt-[1.8cqw] line-clamp-5 text-[max(9px,2.1cqw)] font-medium leading-[1.4]">
            {identity.presentation ?? "Présentation historique en cours de documentation."}
          </p>
        ) : (
          <p className="mt-[1.6cqw] text-[2.6cqw] font-semibold uppercase tracking-[0.14em] opacity-75">
            {identity.family} · {identity.regions?.split(/[;,(]/)[0]?.trim() ?? "Côte d'Ivoire"}
          </p>
        )}
        <div className="mt-[2cqw] flex items-center gap-[1cqw] opacity-80" aria-hidden style={{ color: palette.accent }}>
          <span className="h-[1.2cqw] w-[1.2cqw] bg-current" />
          <span className="h-[1.2cqw] w-[1.2cqw] bg-current" />
          <span className="h-[0.35cqw] w-[6cqw] bg-current" />
          <span className="h-[1.6cqw] w-[1.6cqw] rotate-45 border-[0.35cqw] border-current" />
        </div>
      </div>

      {/* E. Signature */}
      <div className="absolute bottom-[6%] right-[7%] text-right">
        <p className="font-brush text-[6.2cqw] leading-none" style={{ color: palette.title }}>
          TCHAKAN<sup className="ml-[0.4cqw] align-super font-sans text-[2.2cqw]">®</sup>
        </p>
        <p className="mt-[1cqw] text-[2cqw] font-bold uppercase tracking-[0.22em]">Identity Collection</p>
        <p className="mt-[0.4cqw] text-[1.8cqw] font-semibold uppercase tracking-[0.22em] opacity-70">By Ellysha</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Ornements graphiques TCHAKAN (neutres, non attribués à une culture) */
/* ---------------------------------------------------------------- */

type Glyph = (p: { className?: string }) => React.ReactElement;
const sw = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const GLYPHS: Glyph[] = [
  ({ className }) => (
    <svg viewBox="0 0 24 24" className={className}><circle cx="12" cy="12" r="8" {...sw} /><circle cx="12" cy="12" r="2.6" fill="currentColor" /></svg>
  ),
  ({ className }) => (
    <svg viewBox="0 0 24 24" className={className}><path d="M12 3 21 12 12 21 3 12Z" {...sw} /><path d="M12 9 15 12 12 15 9 12Z" fill="currentColor" /></svg>
  ),
  ({ className }) => (
    <svg viewBox="0 0 24 24" className={className}><path d="M5 6h14M5 12h14M5 18h14" {...sw} /></svg>
  ),
  ({ className }) => (
    <svg viewBox="0 0 24 24" className={className}><path d="M5 5l14 14M19 5 5 19" {...sw} /></svg>
  ),
  ({ className }) => (
    <svg viewBox="0 0 24 24" className={className}><path d="M3 16l4.5-8 4.5 8 4.5-8 4.5 8" {...sw} /></svg>
  ),
  ({ className }) => (
    <svg viewBox="0 0 24 24" className={className}><path d="M5 5h14M7 5v13M12 5v13M17 5v13" {...sw} /></svg>
  ),
  ({ className }) => (
    <svg viewBox="0 0 24 24" className={className}><circle cx="7" cy="7" r="2.4" fill="currentColor" /><circle cx="17" cy="7" r="2.4" fill="currentColor" /><circle cx="7" cy="17" r="2.4" fill="currentColor" /><circle cx="17" cy="17" r="2.4" fill="currentColor" /></svg>
  ),
  ({ className }) => (
    <svg viewBox="0 0 24 24" className={className}><path d="M4 20V10a8 8 0 0 1 16 0v10" {...sw} /><path d="M12 20v-8" {...sw} /></svg>
  ),
];

function Halo({ className, color, variant }: { className?: string; color: string; variant: number }) {
  const rings = variant === 0 ? [46, 38, 30] : variant === 1 ? [48, 41, 34, 27] : [46, 36];
  return (
    <svg viewBox="0 0 100 40" className={className} aria-hidden preserveAspectRatio="none">
      <g fill="none" stroke={color} strokeLinecap="round">
        {rings.map((r, i) => (
          <ellipse key={r} cx="50" cy="20" rx={r} ry={r * 0.36} strokeWidth={i === 0 ? 0.35 : 0.9} strokeDasharray={i % 2 ? "1.2 1.6" : undefined} opacity={0.85 - i * 0.12} />
        ))}
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          const rx = rings[0] + 2.5, ry = rx * 0.36;
          return <line key={i} x1={r2(50 + Math.cos(a) * rx)} y1={r2(20 + Math.sin(a) * ry)} x2={r2(50 + Math.cos(a) * (rx + 2.2))} y2={r2(20 + Math.sin(a) * (ry + 0.8))} strokeWidth="0.5" opacity="0.7" />;
        })}
      </g>
    </svg>
  );
}

/** Arrondi : évite les écarts de calcul flottant entre serveur et navigateur (hydratation). */
const r2 = (n: number) => Math.round(n * 100) / 100;

function hash(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

function rotate<T>(list: T[], n: number) {
  return [...list.slice(n), ...list.slice(0, n)];
}
