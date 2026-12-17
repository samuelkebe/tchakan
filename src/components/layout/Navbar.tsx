"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/format";
import { Logo } from "@/components/ui/Brand";
import { TikTokIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { SearchOverlay } from "./SearchOverlay";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Navbar() {
  const pathname = usePathname();
  const { count, openCart, hydrated, lastAdded } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme les panneaux à chaque navigation.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300",
          scrolled ? "bg-cream/90 shadow-[0_1px_0_rgba(23,26,23,0.08)] backdrop-blur-md" : "bg-cream",
        )}
      >
        <nav className="container-x relative flex h-16 items-center justify-between gap-4 md:h-20" aria-label="Navigation principale">
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="-ml-2 grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5"
              aria-label="Ouvrir le menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
            <Logo introTarget />
          </div>

          <ul className="hidden items-center gap-4 lg:flex xl:gap-7">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-[0.82rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-forest",
                    "after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-leaf after:transition-transform after:duration-300 hover:after:scale-x-100",
                    isActive(l.href) && "text-forest after:scale-x-100",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5"
              aria-label="Rechercher un produit"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={openCart}
              className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5"
              aria-label={`Ouvrir le panier${hydrated ? `, ${count} article${count > 1 ? "s" : ""}` : ""}`}
            >
              <ShoppingBag className="h-5 w-5" />
              {hydrated && count > 0 && (
                <span
                  key={lastAdded?.at}
                  className="absolute right-0.5 top-0.5 grid h-5 min-w-5 animate-bump place-items-center rounded-full bg-leaf px-1 text-[0.65rem] font-bold text-cream"
                >
                  {count}
                </span>
              )}
            </button>
            <Link href="/boutique" className="btn btn-primary ml-2 hidden min-h-0 px-5 py-3 text-[0.72rem] md:inline-flex lg:hidden xl:inline-flex">
              Commander
            </Link>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-50 flex flex-col bg-forest text-cream lg:hidden"
            initial={{ clipPath: "circle(0% at 32px 32px)" }}
            animate={{ clipPath: "circle(150% at 32px 32px)" }}
            exit={{ clipPath: "circle(0% at 32px 32px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={(e) => e.key === "Escape" && setMenuOpen(false)}
          >
            <div className="grain pattern-tribal absolute inset-0 -z-10" aria-hidden />
            <div className="container-x flex h-16 items-center justify-between">
              <Logo tone="cream" />
              <button
                type="button"
                autoFocus
                onClick={() => setMenuOpen(false)}
                className="-mr-2 grid h-11 w-11 place-items-center rounded-full hover:bg-cream/10"
                aria-label="Fermer le menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <ul className="container-x mt-8 flex flex-1 flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5 }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "brush-title block py-2 text-[2.6rem] transition-colors hover:text-sage",
                      isActive(l.href) && "text-sage",
                    )}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container-x flex flex-col gap-3 pb-10">
              <a
                href={buildWhatsAppUrl("Bonjour TCHAKAN ! J'aimerais avoir des informations.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <WhatsAppIcon className="h-5 w-5" /> Nous écrire sur WhatsApp
              </a>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light w-full"
              >
                <TikTokIcon className="h-4 w-4" /> {siteConfig.social.tiktokHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
