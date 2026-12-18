"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes,
  ExternalLink,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  ScrollText,
  ShieldCheck,
  ShoppingBag,
  Tags,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { TchakanMark } from "@/components/ui/TchakanMark";
import { logout } from "@/lib/admin/actions/auth";
import type { Permission } from "@/lib/admin/types";
import { cn } from "@/lib/format";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Un de ces droits suffit pour voir l'entrée. */
  any: Permission[];
  badge?: "orders" | "stock";
}

const SECTIONS: { title?: string; items: NavItem[] }[] = [
  {
    items: [{ href: "/admin", label: "Tableau de bord", icon: LayoutDashboard, any: ["TABLEAU_DE_BORD"] }],
  },
  {
    title: "Boutique",
    items: [
      { href: "/admin/commandes", label: "Commandes", icon: ShoppingBag, any: ["CONSULTER_COMMANDES"], badge: "orders" },
      { href: "/admin/produits", label: "Produits", icon: Package, any: ["CONSULTER_PRODUITS"] },
      { href: "/admin/categories", label: "Catégories", icon: Tags, any: ["CONSULTER_PRODUITS"] },
      { href: "/admin/stock", label: "Stock", icon: Boxes, any: ["CONSULTER_STOCK"], badge: "stock" },
      { href: "/admin/clients", label: "Clients", icon: Users, any: ["CONSULTER_CLIENTS"] },
    ],
  },
  {
    title: "Administration",
    items: [
      { href: "/admin/utilisateurs", label: "Utilisateurs", icon: UserCog, any: ["GERER_UTILISATEURS"] },
      { href: "/admin/profils", label: "Profils & sécurité", icon: ShieldCheck, any: ["GERER_PROFILS"] },
      { href: "/admin/journal", label: "Journal d'accès", icon: ScrollText, any: ["CONSULTER_JOURNAL"] },
    ],
  },
];

export interface ShellUser {
  name: string;
  login: string;
  profiles: string[];
  permissions: Permission[];
}

export function AdminShell({
  user,
  counts,
  children,
}: {
  user: ShellUser;
  counts: { orders: number; stock: number };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  const sections = SECTIONS.map((s) => ({
    ...s,
    items: s.items.filter((i) => i.any.some((p) => user.permissions.includes(p))),
  })).filter((s) => s.items.length);

  const nav = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-5 pb-6 pt-6">
        <TchakanMark className="h-9 w-9 text-cream" />
        <div className="leading-none">
          <p className="font-brush text-xl tracking-tight">TCHAKAN</p>
          <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-sage">Back-office</p>
        </div>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3" aria-label="Navigation du back-office">
        {sections.map((section, i) => (
          <div key={section.title ?? i}>
            {section.title && (
              <p className="mb-1.5 px-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-cream/40">{section.title}</p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(item.href);
                const badge = item.badge ? counts[item.badge] : 0;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        active ? "bg-cream text-ink" : "text-cream/75 hover:bg-cream/[0.08] hover:text-cream",
                      )}
                    >
                      <item.icon className={cn("h-[1.1rem] w-[1.1rem] shrink-0", active ? "text-forest" : "text-cream/55")} />
                      <span className="flex-1">{item.label}</span>
                      {badge > 0 && (
                        <span
                          className={cn(
                            "rounded-full px-1.5 py-px text-[0.68rem] font-bold tabular-nums",
                            item.badge === "orders" ? "bg-amber-400 text-ink" : "bg-cream/15 text-cream",
                            active && item.badge === "stock" && "bg-ink/10 text-ink",
                          )}
                          title={item.badge === "orders" ? "Commandes à confirmer" : "Variantes en stock bas ou en rupture"}
                        >
                          {badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-1 border-t border-cream/10 p-3">
        <Link href="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-cream/65 hover:bg-cream/[0.08] hover:text-cream">
          <ExternalLink className="h-4 w-4" /> Voir la boutique
        </Link>
        <Link
          href="/admin/compte"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-cream/[0.08] hover:text-cream",
            isActive("/admin/compte") ? "bg-cream/[0.08] text-cream" : "text-cream/65",
          )}
        >
          <KeyRound className="h-4 w-4" /> Mon compte
        </Link>
        <div className="mt-2 flex items-center gap-3 rounded-lg bg-cream/[0.06] px-3 py-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sage text-xs font-bold uppercase text-ink">
            {user.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-cream/50">{user.profiles.join(", ").toLowerCase().replace(/_/g, " ")}</p>
          </div>
          <form action={logout}>
            <button type="submit" className="rounded-md p-1.5 text-cream/60 hover:bg-cream/10 hover:text-cream" title="Se déconnecter" aria-label="Se déconnecter">
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-[#f4f2ea] lg:pl-64">
      {/* Barre latérale fixe (grand écran) */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 bg-ink text-cream lg:block">{nav}</aside>

      {/* Barre du haut + tiroir (mobile, tablette) */}
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-ink/10 bg-ink px-4 py-3 text-cream lg:hidden">
        <button type="button" onClick={() => setOpen(true)} className="rounded-md p-1.5 hover:bg-cream/10" aria-label="Ouvrir le menu">
          <Menu className="h-5 w-5" />
        </button>
        <TchakanMark className="h-7 w-7" />
        <span className="font-brush text-lg">TCHAKAN</span>
        {counts.orders > 0 && user.permissions.includes("CONSULTER_COMMANDES") && (
          <Link href="/admin/commandes?statut=PENDING_CONFIRMATION" className="ml-auto rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-ink">
            {counts.orders} à confirmer
          </Link>
        )}
      </header>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="absolute inset-0 bg-ink/60" onClick={() => setOpen(false)} aria-label="Fermer le menu" />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-ink text-cream shadow-2xl">
            <button type="button" onClick={() => setOpen(false)} className="absolute right-3 top-6 rounded-md p-1.5 text-cream/70 hover:bg-cream/10" aria-label="Fermer le menu">
              <X className="h-5 w-5" />
            </button>
            {nav}
          </aside>
        </div>
      )}

      <main className="mx-auto w-full max-w-[90rem] px-4 py-6 md:px-8 md:py-8">{children}</main>
    </div>
  );
}
