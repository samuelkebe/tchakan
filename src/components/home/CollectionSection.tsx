import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProductsByCategory } from "@/lib/catalog";
import { getCatalog } from "@/lib/catalog-source";
import { Visual, type VisualTone } from "@/components/ui/Visual";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Brand";
import { cn } from "@/lib/format";

const tones: VisualTone[] = ["forest", "mist", "ink", "sage"];
/** Grille asymétrique : la première et la dernière carte sont plus hautes sur grand écran. */
const layout = ["lg:row-span-2", "", "", "lg:col-start-2 lg:row-start-2"];

export async function CollectionSection({ title = "Explore nos collections", showHeading = true }: { title?: string; showHeading?: boolean }) {
  const { categories, products } = await getCatalog();
  if (!categories.length) {
    return showHeading ? null : (
      <p className="container-x py-20 text-center text-ink/60">Les collections TCHAKAN arrivent très vite.</p>
    );
  }
  return (
    <section className="py-20 md:py-28" aria-labelledby={showHeading ? "collections-title" : undefined}>
      <div className="container-x">
        {showHeading && (
          <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div id="collections-title">
              <SectionHeading eyebrow="Collections" title={title} />
            </div>
            <Link href="/collections" className="btn btn-outline-dark self-start md:self-auto">
              Toutes les collections
            </Link>
          </Reveal>
        )}
        <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:auto-rows-[18rem] lg:grid-cols-3">
          {categories.map((c, i) => {
            const count = getProductsByCategory(products, c.slug).length;
            return (
              <Reveal key={c.slug} delay={i * 0.07} className={cn(layout[i], i === 3 && "lg:col-span-2")}>
                <Link
                  href={`/boutique?categorie=${c.slug}`}
                  className="group relative block h-full min-h-[22rem] overflow-hidden rounded-[1.75rem] lg:min-h-0"
                >
                  <Visual
                    src={c.image}
                    alt={c.name}
                    kind={c.slug}
                    tone={tones[i % tones.length]}
                    showLabel={false}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 z-[2] bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 z-[3] flex items-end justify-between gap-4 p-6 text-cream md:p-7">
                    <div>
                      <p className="eyebrow text-[0.62rem] text-mist">
                        {c.tagline && <>{c.tagline} · </>}
                        {count} pièce{count > 1 ? "s" : ""}
                      </p>
                      <h3 className="brush-title mt-2 text-4xl md:text-5xl">{c.name}</h3>
                    </div>
                    <span className="flex shrink-0 items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink transition-colors group-hover:bg-sage">
                      Explorer <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
