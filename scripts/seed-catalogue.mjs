/**
 * Charge le catalogue de démonstration du site (src/data/products.ts) dans l'API, pour
 * le développement local. Les produits dont le slug existe déjà sont ignorés.
 *
 *   node scripts/seed-catalogue.mjs
 *
 * Variables : TCHAKAN_API_URL (défaut http://localhost:8080), ADMIN_LOGIN, ADMIN_PASSWORD
 * (défaut : ADMIN_INITIAL_LOGIN / ADMIN_INITIAL_PASSWORD du fichier .env à la racine).
 * Nécessite Node 22.18+ (lecture directe du fichier TypeScript).
 */
import { readFileSync, existsSync } from "node:fs";
import { products } from "../src/data/products.ts";

const env = existsSync(".env")
  ? Object.fromEntries(
      readFileSync(".env", "utf8")
        .split(/\r?\n/)
        .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
        .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()]),
    )
  : {};

const API = (process.env.TCHAKAN_API_URL ?? "http://localhost:8080").replace(/\/$/, "");
const login = process.env.ADMIN_LOGIN ?? env.ADMIN_INITIAL_LOGIN ?? "admin";
const password = process.env.ADMIN_PASSWORD ?? env.ADMIN_INITIAL_PASSWORD;
if (!password) {
  console.error("Mot de passe admin manquant : ADMIN_PASSWORD ou ADMIN_INITIAL_PASSWORD dans .env");
  process.exit(1);
}

async function call(method, path, token, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status} ${text}`);
  return text ? JSON.parse(text) : null;
}

const { accessToken } = await call("POST", "/api/v1/auth/login", null, { login, motDePasse: password });
const categories = await call("GET", "/api/v1/public/categories");
const existing = new Set((await call("GET", "/api/v1/products", accessToken)).map((p) => p.slug));

let created = 0;
for (const p of products.filter((x) => x.published)) {
  if (existing.has(p.slug)) continue;
  const category = categories.find((c) => c.slug === p.category);
  const colors = p.colors.length ? p.colors.map((c) => c.name) : [null];
  const sizes = p.sizes.length ? p.sizes : [null];
  const combos = colors.flatMap((color) => sizes.map((size) => ({ color, size })));
  const blocked = (c) =>
    (p.unavailableVariants ?? []).some(
      (u) => (!u.color || u.color === c.color) && (!u.size || u.size === c.size),
    );
  // Le stock total du produit est réparti sur ses variantes disponibles.
  const open = combos.filter((c) => !blocked(c));
  let remaining = p.stock;
  const variants = combos.map((c) => {
    const isOpen = !blocked(c);
    const share = isOpen ? Math.ceil(remaining / Math.max(1, open.length - open.indexOf(c))) : 0;
    remaining -= share;
    return { color: c.color, size: c.size, available: isOpen, initialStock: share };
  });
  await call("POST", "/api/v1/products", accessToken, {
    name: p.name,
    slug: p.slug,
    description: [p.description, ...p.longDescription].join("\n\n"),
    price: p.price,
    categoryId: category?.id ?? null,
    available: true,
    variants,
  });
  created++;
  console.log(`+ ${p.name}`);
}
console.log(`${created} produit(s) créé(s), ${products.length - created} ignoré(s).`);
