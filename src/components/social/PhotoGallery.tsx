"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryPhoto } from "@/config/media";

/** Grille de photos en colonnes (masonry) avec agrandissement plein écran. */
export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const go = useCallback((dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, go]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3 md:gap-5">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-[1.25rem] bg-paper text-left md:mb-5"
            aria-label={`Agrandir : ${p.caption}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              sizes="(min-width: 768px) 30vw, 50vw"
              className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/75 to-transparent p-3 pt-12 text-cream opacity-100 transition-opacity md:p-4 md:opacity-0 md:group-hover:opacity-100">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] md:text-sm">{p.caption}</span>
              <Expand className="hidden h-4 w-4 shrink-0 md:block" aria-hidden />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            className="fixed inset-0 z-[70] flex flex-col bg-ink/95 text-cream"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <div className="flex items-center justify-between px-4 py-3 md:px-8">
              <p className="text-sm">
                <span className="font-semibold">{current.caption}</span>
                <span className="ml-3 text-cream/50">
                  {open + 1} / {photos.length}
                </span>
              </p>
              <button type="button" autoFocus onClick={close} className="grid h-11 w-11 place-items-center rounded-full hover:bg-cream/10" aria-label="Fermer">
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.src}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain p-2 md:p-6" />
                </motion.div>
              </AnimatePresence>
              {photos.length > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 backdrop-blur hover:bg-cream/20 md:left-6" aria-label="Photo précédente">
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button type="button" onClick={() => go(1)} className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 backdrop-blur hover:bg-cream/20 md:right-6" aria-label="Photo suivante">
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
