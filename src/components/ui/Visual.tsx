import Image from "next/image";
import { cn } from "@/lib/format";

/** Silhouette du visuel provisoire ; une catégorie inconnue (créée dans le back-office) prend le motif par défaut. */
export type VisualKind = "casquettes" | "t-shirts" | "hoodies" | "accessoires" | "portrait" | "campaign" | (string & {});
export type VisualTone = "forest" | "leaf" | "sage" | "mist" | "ink" | "paper";

const tones: Record<VisualTone, { bg: string; fg: string; word: string }> = {
  forest: { bg: "bg-forest", fg: "text-mist", word: "text-cream/[0.07]" },
  leaf: { bg: "bg-leaf", fg: "text-cream", word: "text-cream/[0.09]" },
  sage: { bg: "bg-sage", fg: "text-forest", word: "text-forest/[0.09]" },
  mist: { bg: "bg-mist", fg: "text-forest", word: "text-forest/[0.08]" },
  ink: { bg: "bg-ink", fg: "text-sage", word: "text-cream/[0.06]" },
  paper: { bg: "bg-paper", fg: "text-forest", word: "text-ink/[0.06]" },
};

/**
 * Affiche une vraie photo si `src` est fourni ; sinon une composition graphique
 * TCHAKAN signalée « Photo à venir ». Aucune image n'est inventée.
 */
export function Visual({
  src,
  alt,
  kind = "campaign",
  tone = "forest",
  className,
  sizes = "100vw",
  priority = false,
  label = "Photo à venir",
  showLabel = true,
  imgClassName,
  productColor,
}: {
  src?: string | null;
  alt: string;
  kind?: VisualKind;
  tone?: VisualTone;
  className?: string;
  sizes?: string;
  priority?: boolean;
  label?: string;
  showLabel?: boolean;
  imgClassName?: string;
  /** Couleur de la pièce dessinée dans le visuel de remplacement. */
  productColor?: string;
}) {
  // Ne pas imposer "relative" quand l'appelant positionne le visuel (absolute/fixed).
  const pos = /(^|\s)(absolute|fixed)(\s|$)/.test(className ?? "") ? "" : "relative";
  if (src) {
    return (
      <div className={cn(pos, "overflow-hidden bg-paper", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imgClassName)}
        />
      </div>
    );
  }

  const t = tones[tone];
  return (
    <div role="img" aria-label={`${alt} (visuel provisoire)`} className={cn("grain overflow-hidden", pos, t.bg, className)}>
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -left-[6%] top-1/2 -translate-y-1/2 -rotate-6 select-none whitespace-nowrap font-brush leading-none",
          t.word,
        )}
        style={{ fontSize: "min(42vw, 15rem)" }}
      >
        TCHAKAN
      </span>
      <div className={cn("absolute inset-0 flex items-center justify-center p-[14%]", t.fg)}>
        <Silhouette kind={kind} fill={productColor} />
      </div>
      {showLabel && (
        <span
          className={cn(
            "absolute bottom-3 left-3 z-[2] rounded-full border border-current/30 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] opacity-70",
            t.fg,
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}

function Silhouette({ kind, fill }: { kind: VisualKind; fill?: string }) {
  const common = {
    className: "h-full w-full max-h-[78%] drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)]",
    viewBox: "0 0 200 200",
    "aria-hidden": true,
  } as const;
  const body = fill ?? "currentColor";
  const stroke = "rgba(23,26,23,0.25)";

  switch (kind) {
    case "casquettes":
      return (
        <svg {...common}>
          <path d="M42 122C40 74 66 52 102 52s60 24 58 70z" fill={body} stroke={stroke} strokeWidth="1.5" />
          <path d="M42 122c40-8 100-6 146 8-6 12-26 14-48 12-34-3-66-6-98-6z" fill={body} stroke={stroke} strokeWidth="1.5" />
          <path d="M102 52c-4 20-6 46-4 72" fill="none" stroke={stroke} strokeWidth="1.5" />
          <circle cx="102" cy="52" r="4" fill={stroke} />
          <text x="76" y="104" className="font-brush" fontSize="15" fill={stroke} transform="rotate(-4 100 100)">TCHAKAN</text>
        </svg>
      );
    case "t-shirts":
      return (
        <svg {...common}>
          <path d="M70 30l-42 20-16 36 28 12 10-18v96h100V80l10 18 28-12-16-36-42-20c-4 14-16 22-30 22S74 44 70 30z" fill={body} stroke={stroke} strokeWidth="1.5" />
          <text x="72" y="96" className="font-brush" fontSize="15" fill={stroke} transform="rotate(-4 100 100)">TCHAKAN</text>
        </svg>
      );
    case "hoodies":
      return (
        <svg {...common}>
          <path d="M66 40c4-20 18-28 34-28s30 8 34 28l36 16 18 86-28 8-12-54v86H52V96l-12 54-28-8 18-86z" fill={body} stroke={stroke} strokeWidth="1.5" />
          <path d="M76 44c4 14 12 22 24 22s20-8 24-22" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M94 66v22M106 66v22" stroke={stroke} strokeWidth="1.5" />
          <path d="M70 140h60l-6 22H76z" fill="none" stroke={stroke} strokeWidth="1.5" />
          <text x="72" y="122" className="font-brush" fontSize="14" fill={stroke} transform="rotate(-4 100 120)">TCHAKAN</text>
        </svg>
      );
    case "accessoires":
      return (
        <svg {...common}>
          <path d="M76 78c0-30 10-42 24-42s24 12 24 42" fill="none" stroke={body === "currentColor" ? "currentColor" : body} strokeWidth="6" strokeLinecap="round" />
          <path d="M50 76h100l10 104H40z" fill={body} stroke={stroke} strokeWidth="1.5" />
          <text x="68" y="136" className="font-brush" fontSize="16" fill={stroke} transform="rotate(-4 100 130)">TCHAKAN</text>
        </svg>
      );
    case "portrait":
      return (
        <svg {...common}>
          <circle cx="100" cy="66" r="30" fill="currentColor" opacity="0.9" />
          <path d="M34 200c4-54 30-84 66-84s62 30 66 84z" fill="currentColor" opacity="0.9" />
          <path d="M66 52c4-22 20-32 34-32s30 10 34 32c-20-6-48-6-68 0z" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M30 150C40 80 90 40 150 46c-20 26-24 70-8 110-40 10-80 8-112-6z" fill="currentColor" opacity="0.25" />
          <path d="M60 170c10-50 40-90 100-100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
          <circle cx="140" cy="60" r="10" fill="currentColor" opacity="0.6" />
        </svg>
      );
  }
}
