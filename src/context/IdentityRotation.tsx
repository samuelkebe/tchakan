"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { identities, getIdentity } from "@/data/identities";
import type { CulturalIdentity } from "@/data/identity-types";

/**
 * Rotation des identités culturelles par session.
 *
 * - À la première visite d'une session (onglet), chaque rubrique qui demande une identité en reçoit une
 *   tirée au hasard, sans répétition tant que la bibliothèque n'est pas épuisée.
 * - Les associations sont gardées dans sessionStorage : elles restent stables pendant toute la navigation
 *   (rechargements et changements de page compris), et sont renouvelées à la session suivante.
 * - Une identité retirée de la bibliothèque est simplement réattribuée.
 */

const STORAGE_KEY = "tchakan-identities-v1";

type Assignments = Record<string, string>;

interface RotationValue {
  ready: boolean;
  identityFor: (slot: string) => CulturalIdentity | null;
}

const RotationContext = createContext<RotationValue | null>(null);

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function IdentityRotationProvider({ children }: { children: ReactNode }) {
  const [assignments, setAssignments] = useState<Assignments>({});
  const [ready, setReady] = useState(false);
  // Pioche mélangée : chaque nouvelle rubrique prend la prochaine identité non encore utilisée.
  const deck = useRef<string[]>([]);
  const pending = useRef<Assignments>({});

  useEffect(() => {
    let saved: Assignments = {};
    try {
      saved = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || "{}") as Assignments;
    } catch {}
    const valid = Object.fromEntries(Object.entries(saved).filter(([, slug]) => getIdentity(slug)));
    const used = new Set(Object.values(valid));
    deck.current = shuffle(identities.map((i) => i.slug).filter((s) => !used.has(s)));
    pending.current = valid;
    setAssignments(valid);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
    } catch {}
  }, [assignments, ready]);

  const identityFor = useCallback(
    (slot: string) => {
      if (!ready || identities.length === 0) return null;
      const known = assignments[slot] ?? pending.current[slot];
      if (known) return getIdentity(known) ?? null;
      // Pioche épuisée : on remélange toute la bibliothèque (les répétitions ne deviennent possibles qu'à ce moment).
      if (deck.current.length === 0) deck.current = shuffle(identities.map((i) => i.slug));
      const slug = deck.current.shift()!;
      pending.current = { ...pending.current, [slot]: slug };
      // Mise à jour différée pour ne pas modifier l'état pendant le rendu.
      queueMicrotask(() => setAssignments((a) => (a[slot] ? a : { ...a, [slot]: slug })));
      return getIdentity(slug) ?? null;
    },
    [assignments, ready],
  );

  return <RotationContext.Provider value={{ ready, identityFor }}>{children}</RotationContext.Provider>;
}

/** Identité attribuée à une rubrique pour toute la session (null avant l'hydratation). */
export function useSessionIdentity(slot: string): CulturalIdentity | null {
  const ctx = useContext(RotationContext);
  if (!ctx) throw new Error("useSessionIdentity doit être utilisé dans <IdentityRotationProvider>");
  return ctx.identityFor(slot);
}
