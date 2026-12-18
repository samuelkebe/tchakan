import type { Metadata } from "next";
import Link from "next/link";
import { ImageOff, Plus, Search } from "lucide-react";
import { Badge, Card, EmptyState, FilterTabs, NoAccess, PageHeader } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import type { Category, Product, Stock } from "@/lib/admin/types";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Produits" };

const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ categorie?: string; q?: string }> }) {
  const user = await getCurrentUser();
  if (!can(user, "CONSULTER_PRODUITS")) return <NoAccess />;
  const { categorie = "toutes", q = "" } = await searchParams;
  const seeStock = can(user, "CONSULTER_STOCK");

  const [products, categories, stocks] = await Promise.all([
    api<Product[]>("/products"),
    api<Category[]>("/categories"),
    seeStock ? api<Stock[]>("/stocks") : Promise.resolve([] as Stock[]),
  ]);
  const stockByVariant = new Map(stocks.map((s) => [s.variant.id, s]));
  const query = normalize(q.trim());
  const shown = products
    .filter((p) => categorie === "toutes" || p.category?.slug === categorie || (categorie === "sans" && !p.category))
    .filter((p) => !query || normalize(`${p.name} ${p.reference ?? ""}`).includes(query))
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));

  const href = (slug: string) => `/admin/produits?${new URLSearchParams({ categorie: slug, ...(q ? { q } : {}) })}`;

  return (
    <>
      <PageHeader
        title="Produits"
        description={`${products.length} produit${products.length > 1 ? "s" : ""} au catalogue`}
        actions={
          can(user, "GERER_PRODUITS") && (
            <Link href="/admin/produits/nouveau" className="adm-btn adm-btn-primary">
              <Plus className="h-4 w-4" /> Nouveau produit
            </Link>
          )
        }
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <FilterTabs
          active={categorie}
          items={[
            { key: "toutes", label: "Toutes", href: href("toutes"), count: products.length },
            ...categories.map((c) => ({
              key: c.slug,
              label: c.name,
              href: href(c.slug),
              count: products.filter((p) => p.category?.id === c.id).length,
            })),
          ]}
        />
        <form className="relative mb-4 w-full sm:w-64" role="search">
          <input type="hidden" name="categorie" value={categorie} />
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input name="q" defaultValue={q} placeholder="Nom ou référence" className="adm-input pl-9" aria-label="Rechercher un produit" />
        </form>
      </div>

      <Card flush>
        {shown.length ? (
          <div className="overflow-x-auto">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Produit</th>
                  <th>Catégorie</th>
                  <th className="num">Prix</th>
                  <th className="num">Variantes</th>
                  {seeStock && <th className="num">En stock</th>}
                  <th>Site</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((p) => {
                  const main = p.images.find((i) => i.main) ?? p.images[0];
                  const variantStocks = p.variants.map((v) => stockByVariant.get(v.id));
                  const total = variantStocks.reduce((n, s) => n + (s?.quantity ?? 0), 0);
                  const alerts = variantStocks.filter((s) => s?.lowStock).length;
                  return (
                    <tr key={p.id}>
                      <td>
                        <Link href={`/admin/produits/${p.id}`} className="group flex items-center gap-3">
                          <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-paper">
                            {main ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={main.url} alt="" className="h-full w-full object-cover" />
                            ) : (
                              <ImageOff className="h-4 w-4 text-ink/30" />
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block font-semibold group-hover:text-forest group-hover:underline">{p.name}</span>
                            {p.reference && <span className="block text-xs text-ink/50">{p.reference}</span>}
                          </span>
                        </Link>
                      </td>
                      <td className="text-ink/70">{p.category?.name ?? "—"}</td>
                      <td className="num font-medium">{formatPrice(Number(p.price))}</td>
                      <td className="num">{p.variants.length}</td>
                      {seeStock && (
                        <td className="num">
                          {total}
                          {alerts > 0 && <span className="ml-2 text-xs font-semibold text-amber-700">⚠ {alerts}</span>}
                        </td>
                      )}
                      <td>{p.available ? <Badge tone="leaf">En vente</Badge> : <Badge>Masqué</Badge>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title="Aucun produit">
            {q || categorie !== "toutes" ? "Aucun produit ne correspond à ce filtre." : "Crée ton premier produit pour remplir la boutique."}
          </EmptyState>
        )}
      </Card>
    </>
  );
}
