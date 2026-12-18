"use server";

import { redirect } from "next/navigation";
import { api, json } from "../api";
import { attempt, fail, id, text, type ActionState } from "../action-utils";
import type { Customer } from "../types";

function customerBody(fd: FormData) {
  return {
    name: text(fd, "name"),
    phone: text(fd, "phone"),
    email: text(fd, "email"),
    address: text(fd, "address"),
    district: text(fd, "district"),
    city: text(fd, "city"),
    country: text(fd, "country"),
  };
}

export async function createCustomer(_p: ActionState, fd: FormData): Promise<ActionState> {
  if (!text(fd, "name") || !text(fd, "phone")) return fail("Le nom et le téléphone sont obligatoires.");
  let created: Customer | null = null;
  const result = await attempt(async () => {
    created = await api<Customer>("/customers", { method: "POST", body: json(customerBody(fd)) });
  }, "Client créé.");
  if (result?.ok && created) redirect(`/admin/clients/${(created as Customer).id}`);
  return result;
}

export async function updateCustomer(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(() => api(`/customers/${id(fd)}`, { method: "PUT", body: json(customerBody(fd)) }), "Fiche enregistrée.");
}

export async function deleteCustomer(_p: ActionState, fd: FormData): Promise<ActionState> {
  const result = await attempt(() => api(`/customers/${id(fd)}`, { method: "DELETE" }), "Client supprimé.");
  if (result?.ok) redirect("/admin/clients");
  return result;
}
