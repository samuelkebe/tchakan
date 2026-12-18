import type { Product } from "@/data/types";
import { siteConfig } from "@/config/site";
import { isOnSale } from "@/lib/catalog";
import { cn, formatPrice } from "@/lib/format";

export function Price({ product, className, large }: { product: Product; className?: string; large?: boolean }) {
  const sale = isOnSale(product);
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2", className)}>
      <span className={cn("font-bold", large ? "text-2xl" : "text-[0.95rem]", sale && "text-forest")}>
        {formatPrice(product.price)}
      </span>
      {sale && (
        <s className={cn("text-ink/45", large ? "text-base" : "text-sm")}>
          <span className="sr-only">Ancien prix : </span>
          {formatPrice(product.compareAtPrice!)}
        </s>
      )}
    </p>
  );
}

export function ProductBadges({ product, className }: { product: Product; className?: string }) {
  const sale = isOnSale(product);
  const pct = sale ? Math.round((1 - product.price / product.compareAtPrice!) * 100) : 0;
  const items: { label: string; cls: string }[] = [];
  if (product.stock <= 0) items.push({ label: "Épuisé", cls: "bg-ink text-cream" });
  if (product.badge === "nouveau") items.push({ label: "Nouveau", cls: "bg-cream text-ink" });
  if (product.badge === "edition-limitee") items.push({ label: "Édition limitée", cls: "bg-ink text-sage" });
  if (sale) items.push({ label: `-${pct} %`, cls: "bg-leaf text-cream" });
  if (product.isDemo && siteConfig.showDemoBadges)
    items.push({ label: "Démo", cls: "border border-dashed border-ink/40 bg-cream/80 text-ink/70" });
  if (!items.length) return null;
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((b) => (
        <span key={b.label} className={cn("rounded-full px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em]", b.cls)}>
          {b.label}
        </span>
      ))}
    </div>
  );
}

export function categoryTone(slug: Product["category"]) {
  const tones: Record<string, "mist" | "paper" | "sage"> = { casquettes: "mist", "t-shirts": "paper", hoodies: "sage", accessoires: "mist" };
  return tones[slug] ?? "mist";
}
