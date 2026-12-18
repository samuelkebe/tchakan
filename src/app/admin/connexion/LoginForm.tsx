"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, Loader2 } from "lucide-react";
import { login } from "@/lib/admin/actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="adm-btn adm-btn-dark mt-2 h-11 w-full">
      {pending && <Loader2 className="h-4 w-4 animate-spin" />}
      Se connecter
    </button>
  );
}

export function LoginForm({ next, notice }: { next?: string; notice?: string }) {
  const [state, action] = useActionState(login, null);
  return (
    <form action={action} className="space-y-4">
      {next && <input type="hidden" name="next" value={next} />}
      {notice && !state && <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">{notice}</p>}
      <label className="block">
        <span className="adm-label">Identifiant</span>
        <input name="login" autoComplete="username" required autoFocus className="adm-input h-11" />
      </label>
      <label className="block">
        <span className="adm-label">Mot de passe</span>
        <input name="motDePasse" type="password" autoComplete="current-password" required className="adm-input h-11" />
      </label>
      {state && !state.ok && (
        <p role="alert" className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {state.message}
        </p>
      )}
      <SubmitButton />
    </form>
  );
}
