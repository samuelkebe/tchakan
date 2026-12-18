"use server";

import { redirect } from "next/navigation";
import { api, json } from "../api";
import { attempt, checked, fail, id, int, num, text, type ActionState } from "../action-utils";
import type { Product } from "../types";

const site = { site: true };

/* ------------------------------------------------------------------ catégories */

function categoryBody(fd: FormData) {
  return {
    name: text(fd, "name"),
    slug: text(fd, "slug"),
    description: text(fd, "description"),
    active: checked(fd, "active"),
  };
}

export async function createCategory(_p: ActionState, fd: FormData): Promise<ActionState> {
  if (!text(fd, "name")) return fail("Le nom est obligatoire.");
  return attempt(() => api("/categories", { method: "POST", body: json(categoryBody(fd)) }), "Catégorie créée.", site);
}

export async function updateCategory(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(
    () => api(`/categories/${id(fd)}`, { method: "PUT", body: json(categoryBody(fd)) }),
    "Catégorie enregistrée.",
    site,
  );
}

export async function deleteCategory(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(() => api(`/categories/${id(fd)}`, { method: "DELETE" }), "Catégorie supprimée.", site);
}

/* ------------------------------------------------------------------ produits */

function productBody(fd: FormData) {
  return {
    name: text(fd, "name"),
    slug: text(fd, "slug"),
    description: text(fd, "description"),
    price: num(fd, "price"),
    categoryId: int(fd, "categoryId"),
    reference: text(fd, "reference"),
    available: checked(fd, "available"),
  };
}

export async function createProduct(_p: ActionState, fd: FormData): Promise<ActionState> {
  if (!text(fd, "name")) return fail("Le nom est obligatoire.");
  if (num(fd, "price") === null) return fail("Le prix est obligatoire.");
  let created: Product | null = null;
  const result = await attempt(async () => {
    created = await api<Product>("/products", { method: "POST", body: json({ ...productBody(fd), variants: [] }) });
  }, "Produit créé.", site);
  if (result?.ok && created) redirect(`/admin/produits/${(created as Product).id}?cree=1`);
  return result;
}

export async function updateProduct(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(
    () => api(`/products/${id(fd)}`, { method: "PUT", body: json(productBody(fd)) }),
    "Produit enregistré.",
    site,
  );
}

export async function deleteProduct(_p: ActionState, fd: FormData): Promise<ActionState> {
  const result = await attempt(() => api(`/products/${id(fd)}`, { method: "DELETE" }), "Produit supprimé.", site);
  if (result?.ok) redirect("/admin/produits");
  return result;
}

/* ------------------------------------------------------------------ variantes */

function variantBody(fd: FormData) {
  return {
    size: text(fd, "size"),
    color: text(fd, "color"),
    reference: text(fd, "reference"),
    priceOverride: num(fd, "priceOverride"),
    available: checked(fd, "available"),
    initialStock: int(fd, "initialStock"),
    lowStockThreshold: int(fd, "lowStockThreshold"),
  };
}

export async function addVariant(_p: ActionState, fd: FormData): Promise<ActionState> {
  if (!text(fd, "size") && !text(fd, "color")) return fail("Indique au moins une taille ou une couleur.");
  return attempt(
    () => api(`/products/${id(fd, "productId")}/variants`, { method: "POST", body: json(variantBody(fd)) }),
    "Variante ajoutée.",
    site,
  );
}

export async function updateVariant(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(
    () => api(`/products/variants/${id(fd)}`, { method: "PUT", body: json(variantBody(fd)) }),
    "Variante enregistrée.",
    site,
  );
}

export async function deleteVariant(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(() => api(`/products/variants/${id(fd)}`, { method: "DELETE" }), "Variante supprimée.", site);
}

/* ------------------------------------------------------------------ photos */

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export async function uploadImage(_p: ActionState, fd: FormData): Promise<ActionState> {
  const file = fd.get("file");
  if (!(file instanceof File) || file.size === 0) return fail("Choisis une photo.");
  if (!file.type.startsWith("image/")) return fail("Le fichier doit être une image.");
  if (file.size > MAX_IMAGE_BYTES) return fail("Photo trop lourde (8 Mo maximum).");
  return attempt(() => {
    const body = new FormData();
    body.append("file", file, file.name);
    const main = checked(fd, "main") ? "true" : "false";
    return api(`/products/${id(fd, "productId")}/images?main=${main}`, { method: "POST", body });
  }, "Photo ajoutée.", site);
}

export async function setMainImage(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(
    () => api(`/products/${id(fd, "productId")}/images/${id(fd)}/main`, { method: "PUT" }),
    "Photo principale changée.",
    site,
  );
}

export async function deleteImage(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(
    () => api(`/products/${id(fd, "productId")}/images/${id(fd)}`, { method: "DELETE" }),
    "Photo supprimée.",
    site,
  );
}
