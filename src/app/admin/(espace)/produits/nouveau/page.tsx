import type { Metadata } from "next";
import { Card, NoAccess, PageHeader } from "@/components/admin/ui";
import { api, can, getCurrentUser } from "@/lib/admin/api";
import { createProduct } from "@/lib/admin/actions/catalog";
import type { Category } from "@/lib/admin/types";
import { ProductForm } from "../ProductForm";

export const metadata: Metadata = { title: "Nouveau produit" };

export default async function NewProductPage() {
  const user = await getCurrentUser();
  if (!can(user, "GERER_PRODUITS")) return <NoAccess />;
  const categories = await api<Category[]>("/categories");
  return (
    <>
      <PageHeader
        back={{ href: "/admin/produits", label: "Produits" }}
        title="Nouveau produit"
        description="Après la création, tu pourras ajouter les variantes (tailles, couleurs, stock) et les photos."
      />
      <Card className="max-w-3xl">
        <ProductForm action={createProduct} categories={categories} />
      </Card>
    </>
  );
}
