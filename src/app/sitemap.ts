import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getCatalog } from "@/lib/catalog-source";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getCatalog();
  const base = siteConfig.url;
  const pages = ["", "/boutique", "/collections", "/galerie", "/notre-histoire", "/contact", "/faq", "/livraison-retours", "/guide-des-tailles", "/cgv", "/confidentialite", "/mentions-legales"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.6 })),
    ...products.map((p) => ({ url: `${base}/boutique/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
