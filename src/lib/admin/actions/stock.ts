"use server";

import { api, json } from "../api";
import { attempt, fail, id, int, text, type ActionState } from "../action-utils";
import type { MovementType } from "../types";

const TYPES: MovementType[] = ["IN", "OUT", "ADJUSTMENT", "RETURN"];

/** IN / RETURN ajoutent, OUT retire, ADJUSTMENT fixe la quantité comptée (inventaire). */
export async function createMovement(_p: ActionState, fd: FormData): Promise<ActionState> {
  const type = text(fd, "type") as MovementType | null;
  const quantity = int(fd, "quantity");
  if (!type || !TYPES.includes(type)) return fail("Choisis le type de mouvement.");
  if (quantity === null || quantity < 0) return fail("Indique une quantité positive.");
  if (type !== "ADJUSTMENT" && quantity === 0) return fail("La quantité doit être supérieure à 0.");
  return attempt(
    () =>
      api("/stock-movements", {
        method: "POST",
        body: json({
          variantId: id(fd, "variantId"),
          type,
          quantity,
          reason: text(fd, "reason"),
          orderReference: text(fd, "orderReference"),
        }),
      }),
    "Mouvement enregistré.",
    { site: true },
  );
}

export async function updateStockSettings(_p: ActionState, fd: FormData): Promise<ActionState> {
  return attempt(
    () =>
      api(`/stocks/${id(fd)}/settings`, {
        method: "PUT",
        body: json({ lowStockThreshold: int(fd, "lowStockThreshold"), reorderQuantity: int(fd, "reorderQuantity") }),
      }),
    "Seuils enregistrés.",
  );
}
