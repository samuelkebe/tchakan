import Link from "next/link";
import { Lock } from "lucide-react";
import type { Tone } from "@/lib/admin/labels";
import { cn } from "@/lib/format";

export function PageHeader({
  title,
  description,
  actions,
  back,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {back && (
          <Link href={back.href} className="mb-2 inline-block text-sm text-ink/55 hover:text-forest">
            ← {back.label}
          </Link>
        )}
        <h1 className="font-condensed text-3xl uppercase tracking-wide md:text-4xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-ink/60">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Card({
  title,
  actions,
  children,
  className,
  flush = false,
}: {
  title?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Sans marge intérieure (tableaux). */
  flush?: boolean;
}) {
  return (
    <section className={cn("adm-card overflow-hidden", className)}>
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/[0.07] px-5 py-3.5">
          {title && <h2 className="text-[0.95rem] font-semibold">{title}</h2>}
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={flush ? "" : "p-5"}>{children}</div>
    </section>
  );
}

const TONES: Record<Tone, string> = {
  neutral: "bg-ink/[0.06] text-ink/70",
  amber: "bg-amber-100 text-amber-800",
  blue: "bg-sky-100 text-sky-800",
  leaf: "bg-mist text-forest",
  forest: "bg-forest text-cream",
  red: "bg-red-100 text-red-700",
};

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold", TONES[tone])}>
      {children}
    </span>
  );
}

export function Stat({
  label,
  value,
  hint,
  href,
  tone = "neutral",
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  href?: string;
  tone?: "neutral" | "alert" | "good";
}) {
  const body = (
    <>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/55">{label}</p>
      <p
        className={cn(
          "mt-2 font-condensed text-4xl tabular-nums leading-none",
          tone === "alert" && "text-amber-700",
          tone === "good" && "text-forest",
        )}
      >
        {value}
      </p>
      {hint && <p className="mt-2 text-xs text-ink/55">{hint}</p>}
    </>
  );
  return href ? (
    <Link href={href} className="adm-card block p-5 transition-colors hover:border-forest/40">
      {body}
    </Link>
  ) : (
    <div className="adm-card p-5">{body}</div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="px-6 py-14 text-center">
      <p className="font-semibold">{title}</p>
      {children && <div className="mx-auto mt-1 max-w-md text-sm text-ink/60">{children}</div>}
    </div>
  );
}

export function NoAccess() {
  return (
    <div className="adm-card mx-auto mt-10 max-w-lg p-8 text-center">
      <Lock className="mx-auto h-8 w-8 text-ink/40" />
      <h1 className="mt-3 text-lg font-semibold">Accès réservé</h1>
      <p className="mt-1 text-sm text-ink/60">
        Ton profil ne donne pas accès à cette page. Demande à un administrateur d&apos;ajouter le droit correspondant.
      </p>
      <Link href="/admin" className="adm-btn adm-btn-ghost mt-5">
        Retour au tableau de bord
      </Link>
    </div>
  );
}

export function ApiUnavailable({ message }: { message: string }) {
  return (
    <div className="adm-card border-red-200 bg-red-50/60 p-6">
      <p className="font-semibold text-red-800">Impossible de charger les données</p>
      <p className="mt-1 text-sm text-red-700">{message}</p>
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="adm-label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink/50">{hint}</span>}
    </label>
  );
}

export function Toggle({ name, label, defaultChecked, hint }: { name: string; label: string; defaultChecked?: boolean; hint?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="relative mt-0.5 h-5 w-9 shrink-0 rounded-full bg-ink/20 transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-forest peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-leaf/40" />
      <span className="text-sm">
        <span className="font-medium">{label}</span>
        {hint && <span className="block text-xs text-ink/55">{hint}</span>}
      </span>
    </label>
  );
}

/** Onglets de filtre par lien (?param=valeur), sans JavaScript. */
export function FilterTabs({
  items,
  active,
}: {
  items: { href: string; label: string; count?: number; key: string }[];
  active: string;
}) {
  return (
    <nav className="no-scrollbar -mx-1 mb-4 flex gap-1 overflow-x-auto px-1" aria-label="Filtres">
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          aria-current={item.key === active ? "page" : undefined}
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
            item.key === active ? "bg-ink text-cream" : "text-ink/65 hover:bg-ink/[0.06] hover:text-ink",
          )}
        >
          {item.label}
          {item.count !== undefined && (
            <span className={cn("rounded-full px-1.5 text-xs tabular-nums", item.key === active ? "bg-cream/20" : "bg-ink/[0.07]")}>
              {item.count}
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
}
