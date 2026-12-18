"use client";

import { useCallback, useRef, useState } from "react";
import { X } from "lucide-react";
import { DialogCloseContext } from "./ActionForm";
import { cn } from "@/lib/format";

/**
 * Fenêtre modale native (<dialog>) ouverte par un bouton. Le contenu n'est monté qu'à l'ouverture,
 * pour repartir d'un formulaire vierge ; une action réussie à l'intérieur la referme.
 */
export function Dialog({
  trigger,
  title,
  description,
  children,
  triggerClassName = "adm-btn adm-btn-primary",
  wide = false,
}: {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
  triggerClassName?: string;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => ref.current?.close(), []);

  return (
    <>
      <button
        type="button"
        className={triggerClassName}
        onClick={() => {
          setOpen(true);
          requestAnimationFrame(() => ref.current?.showModal());
        }}
      >
        {trigger}
      </button>
      <dialog
        ref={ref}
        className={cn("adm-dialog", wide && "w-[min(56rem,calc(100vw-2rem))]")}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        {open && (
          <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ink/10 bg-white px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold">{title}</h2>
                {description && <p className="mt-0.5 text-sm text-ink/60">{description}</p>}
              </div>
              <button type="button" onClick={close} className="rounded-md p-1 text-ink/50 hover:bg-ink/5 hover:text-ink" aria-label="Fermer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-6 py-5">
              <DialogCloseContext.Provider value={close}>{children}</DialogCloseContext.Provider>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
