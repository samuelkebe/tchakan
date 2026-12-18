import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/catalog";
import { getCatalog } from "@/lib/catalog-source";
import { siteConfig } from "@/config/site";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { SectionHeading } from "@/components/ui/Brand";
import { IdentitySpotlight } from "@/components/identity/IdentitySpotlight";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug((await getCatalog()).products, slug);
  if (!product) return { title: "Produit introuvable" };
  return {
    title: product.name,
    description: `${product.name} — ${product.description} Commande sur WhatsApp.`,
    alternates: { canonical: `/boutique/${product.slug}` },
    openGraph: {
      title: `${product.name} | TCHAKAN`,
      description: product.description,
      images: product.images[0] ? [{ url: product.images[0] }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const { products } = await getCatalog();
  const product = getProductBySlug(products, slug);
  if (!product) notFound();

  const related = getRelatedProducts(products, product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    brand: { "@type": "Brand", name: "TCHAKAN" },
    image: product.images.map((i) => (i.startsWith("http") ? i : `${siteConfig.url}${i}`)),
    offers: {
      "@type": "Offer",
      priceCurrency: siteConfig.currency.iso,
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${siteConfig.url}/boutique/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetails product={product} />
      <IdentitySpotlight slot="produit" tone="paper" />
      {related.length > 0 && (
        <section className="border-t border-ink/10 bg-white py-20" aria-labelledby="related-title">
          <div className="container-x">
            <div id="related-title" className="mb-12">
              <SectionHeading eyebrow="À découvrir aussi" title="Produits similaires" />
            </div>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
