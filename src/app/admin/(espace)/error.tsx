"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";

/** Erreur de chargement d'une page de l'admin (API en erreur, droit retiré entre-temps…). */
export default function AdminError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="adm-card mx-auto mt-10 max-w-lg p-8 text-center">
      <AlertCircle className="mx-auto h-8 w-8 text-red-600" />
      <h1 className="mt-3 text-lg font-semibold">Cette page n&apos;a pas pu se charger</h1>
      <p className="mt-1 text-sm text-ink/60">
        {process.env.NODE_ENV === "development" ? error.message : "L'API a renvoyé une erreur. Réessaie dans un instant."}
      </p>
      <button type="button" onClick={() => retry()} className="adm-btn adm-btn-dark mt-5">
        Réessayer
      </button>
    </div>
  );
}
