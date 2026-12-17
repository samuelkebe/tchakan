"use client";

import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/format";

/**
 * Quantité : boutons − / + ou saisie directe au clavier.
 * La valeur saisie est bornée entre 1 et `max` (stock disponible).
 */
export function QuantityInput({
  value,
  onChange,
  max,
  label,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  max: number;
  label: string;
  size?: "sm" | "md";
}) {
  const h = size === "sm" ? "h-9 w-9" : "h-12 w-12";
  // Texte du champ : peut être vide le temps de la saisie.
  const [draft, setDraft] = useState(String(value));

  useEffect(() => setDraft(String(value)), [value]);

  const clamp = (n: number) => Math.max(1, Math.min(max, n));

  function handleChange(text: string) {
    const digits = text.replace(/\D/g, "");
    if (!digits) return setDraft("");
    const n = clamp(Number(digits));
    setDraft(String(n));
    if (n !== value) onChange(n);
  }

  // Champ laissé vide : on réaffiche la quantité actuelle.
  const commit = () => setDraft(String(value));

  return (
    <div className="inline-flex items-center rounded-full border border-ink/15 bg-white" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        className={cn("grid place-items-center rounded-full transition-colors hover:bg-ink/5 disabled:opacity-30", h)}
        aria-label="Diminuer la quantité"
      >
        <Minus className="h-4 w-4" />
      </button>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={draft}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") (e.target as HTMLInputElement).blur();
          if (e.key === "ArrowUp") { e.preventDefault(); onChange(clamp(value + 1)); }
          if (e.key === "ArrowDown") { e.preventDefault(); onChange(clamp(value - 1)); }
        }}
        onFocus={(e) => e.target.select()}
        aria-label={`${label} (1 à ${max})`}
        className={cn(
          "w-10 bg-transparent text-center font-semibold tabular-nums outline-none focus:rounded-md focus:ring-2 focus:ring-sage/60",
          size === "sm" ? "text-sm" : "text-base",
        )}
      />
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={cn("grid place-items-center rounded-full transition-colors hover:bg-ink/5 disabled:opacity-30", h)}
        aria-label="Augmenter la quantité"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
