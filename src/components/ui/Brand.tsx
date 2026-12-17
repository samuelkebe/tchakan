import Link from "next/link";
import { cn } from "@/lib/format";
import { TchakanMark } from "./TchakanMark";

/**
 * Logo TCHAKAN : symbole (spirales) + nom en lettering marqueur, comme le logo de la marque.
 * `introTarget` : point d'arrivée du logo de l'écran d'ouverture (logo de la navbar).
 */
export function Logo({
  className,
  tone = "ink",
  introTarget = false,
}: {
  className?: string;
  tone?: "ink" | "cream";
  introTarget?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="TCHAKAN, retour à l'accueil"
      className={cn(
        "group relative inline-flex items-center gap-2 leading-none md:gap-2.5",
        tone === "cream" ? "text-cream" : "text-ink",
        className,
      )}
    >
      <span data-intro-target={introTarget ? "mark" : undefined} className="inline-flex">
        <TchakanMark className="h-9 w-9 transition-transform duration-700 ease-out group-hover:rotate-180 md:h-10 md:w-10" />
      </span>
      <span data-intro-target={introTarget ? "word" : undefined} className="relative font-brush text-[1.45rem] tracking-tight md:text-[1.7rem]">
        TCHAKAN
        <span className="absolute -right-2.5 -top-0.5 font-sans text-[0.5rem] font-bold md:-right-3">®</span>
      </span>
    </Link>
  );
}

/** Soulignement tracé à la main. */
export function BrushUnderline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 14" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M3 9.5C38 4.8 74 3.6 110 5.2c33 1.4 70 3.9 107 1.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Cercle dessiné au feutre, pour entourer un mot. */
export function BrushCircle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M150 10C108 0 38 6 14 28 -6 48 40 74 104 72c62-2 96-20 90-42C188 10 140 6 96 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Flèche manuscrite pour les annotations. */
export function ScribbleArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 60" aria-hidden className={className}>
      <path d="M4 8c22 2 46 14 58 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M52 44l10 6 4-12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Petite annotation manuscrite (courte : jamais pour du texte long). */
export function Annotation({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("font-brush text-base leading-tight md:text-lg", className)}>{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  className,
  align = "left",
  tone = "ink",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  className?: string;
  align?: "left" | "center";
  tone?: "ink" | "cream";
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-4", tone === "cream" ? "text-mist" : "text-leaf")}>{eyebrow}</p>
      )}
      <h2
        className={cn(
          "brush-title text-[2.6rem] sm:text-5xl lg:text-[4.2rem]",
          tone === "cream" ? "text-cream" : "text-ink",
        )}
      >
        {title}
      </h2>
    </div>
  );
}
