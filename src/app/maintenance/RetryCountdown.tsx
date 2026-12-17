"use client";

import { useEffect, useState } from "react";
import { RotateCw } from "lucide-react";

/** Délai avant une nouvelle tentative automatique (s). */
const DELAY = 30;

/** Bouton « Réessayer » + rechargement automatique : le site revient dès la fin du déploiement. */
export function RetryCountdown() {
  const [left, setLeft] = useState(DELAY);

  useEffect(() => {
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (left <= 0) window.location.reload();
  }, [left]);

  return (
    <div className="mt-10 flex flex-col items-center gap-3">
      <button type="button" onClick={() => window.location.reload()} className="btn btn-light min-h-14 px-8">
        <RotateCw className="h-4 w-4" /> Réessayer
      </button>
      <p className="text-xs text-cream/50" aria-live="polite">
        Nouvelle tentative automatique dans {Math.max(left, 0)} s
      </p>
    </div>
  );
}
