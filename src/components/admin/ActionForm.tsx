"use client";

import { createContext, useActionState, useContext, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { ActionState } from "@/lib/admin/action-utils";
import { cn } from "@/lib/format";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

/** Fourni par <Dialog> : ferme la fenêtre quand l'action réussit. */
export const DialogCloseContext = createContext<(() => void) | null>(null);

/**
 * Formulaire relié à une action serveur : bouton en attente pendant l'envoi, message de résultat
 * sous le formulaire, confirmation optionnelle avant envoi (suppression, annulation…).
 */
export function ActionForm({
  action,
  children,
  className,
  confirm,
  resetOnSuccess = false,
  quiet = false,
}: {
  action: Action;
  children: React.ReactNode;
  className?: string;
  /** Question posée avant l'envoi. */
  confirm?: string;
  resetOnSuccess?: boolean;
  /** N'affiche que les erreurs (boutons d'action en ligne). */
  quiet?: boolean;
}) {
  const [state, formAction] = useActionState(action, null);
  const formRef = useRef<HTMLFormElement>(null);
  const closeDialog = useContext(DialogCloseContext);

  useEffect(() => {
    if (!state?.ok) return;
    if (resetOnSuccess) formRef.current?.reset();
    closeDialog?.();
  }, [state, resetOnSuccess, closeDialog]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className={className}
      onSubmit={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
    >
      {children}
      {state && !(quiet && state.ok) && (
        <p
          key={state.at}
          role={state.ok ? "status" : "alert"}
          className={cn(
            "mt-3 flex items-start gap-2 rounded-lg px-3 py-2 text-sm",
            state.ok ? "bg-mist/60 text-forest" : "bg-red-50 text-red-700",
          )}
        >
          {state.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
          <span>{state.message}</span>
        </p>
      )}
    </form>
  );
}

export function Submit({
  children,
  variant = "primary",
  size,
  className,
  name,
  value,
}: {
  children: React.ReactNode;
  variant?: "primary" | "dark" | "ghost" | "danger";
  size?: "sm";
  className?: string;
  name?: string;
  value?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      name={name}
      value={value}
      disabled={pending}
      className={cn("adm-btn", `adm-btn-${variant}`, size === "sm" && "adm-btn-sm", className)}
    >
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
