"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/format";

/** Tracés du symbole TCHAKAN (spirales en cornes de bélier), viewBox 0 0 200 200. */
const SPIRAL = "M92.0 92.0L77.2 91.2L79.2 89.9L81.0 88.4L82.8 86.9L84.4 85.2L85.9 83.5L87.3 81.7L88.7 79.9L89.9 77.9L90.9 76.0L91.9 73.9L92.7 71.9L93.4 69.8L94.0 67.6L94.5 65.5L94.8 63.3L95.0 61.2L95.1 59.0L95.0 56.9L94.8 54.8L94.6 52.7L94.1 50.6L93.6 48.6L93.0 46.6L92.2 44.7L91.4 42.8L90.4 41.0L89.4 39.3L88.2 37.6L87.0 36.0L85.7 34.5L84.3 33.1L82.9 31.8L81.3 30.6L79.8 29.5L78.1 28.4L76.5 27.5L74.7 26.7L73.0 26.0L71.2 25.3L69.4 24.8L67.6 24.4L65.8 24.2L64.0 24.0L62.2 23.9L60.4 23.9L58.6 24.1L56.8 24.3L55.1 24.6L53.4 25.1L51.7 25.6L50.1 26.2L48.5 26.9L47.0 27.7L45.6 28.6L44.2 29.5L42.9 30.6L41.6 31.6L40.4 32.8L39.4 34.0L38.3 35.2L37.4 36.6L36.5 37.9L35.8 39.3L35.1 40.7L34.5 42.1L34.0 43.6L33.6 45.1L33.3 46.5L33.0 48.0L32.9 49.5L32.8 51.0L32.9 52.5L33.0 53.9L33.2 55.4L33.5 56.8L33.8 58.1L34.3 59.5L34.8 60.8L35.3 62.0L36.0 63.2L36.7 64.4L37.5 65.5L38.3 66.5L39.2 67.5L40.1 68.5L41.1 69.3L42.1 70.1L43.1 70.8L44.2 71.5L45.3 72.1L46.4 72.6L47.5 73.1L48.7 73.4L49.8 73.7L51.0 74.0L52.2 74.1L53.3 74.2L54.5 74.2L55.6 74.2L56.7 74.1L57.8 73.9L58.9 73.7L59.9 73.4L60.9 73.0L61.9 72.6L62.9 72.1L63.8 71.6L64.6 71.1L65.4 70.5L66.2 69.8L66.9 69.1L67.6 68.4L68.2 67.7L68.8 66.9L69.3 66.1L69.7 65.3L70.1 64.5L70.5 63.7L70.8 62.8L71.0 62.0L71.2 61.1L71.3 60.3L71.4 59.5L71.4 58.6L71.4 57.8L71.3 57.0L71.2 56.2L71.0 55.5L70.8 54.7L70.5 54.0L70.2 53.3L69.9 52.7L69.5 52.0L69.1 51.4L68.7 50.9L68.3 50.4L67.8 49.9L67.3 49.5L66.8 49.1L66.2 48.7L65.7 48.4L65.2 48.1L64.6 47.9L64.0 47.7L63.5 47.5L62.9 47.4L62.4 47.3L61.8 47.3L61.3 47.3L60.8 47.3L60.3 47.4L59.8 47.5L59.3 47.6L58.9 47.7L58.4 47.9L58.0 48.1L57.6 48.4L57.3 48.6L57.0 48.9L56.7 49.2";
const BAR = "M4 100C34 93 70 91 100 91C130 91 166 93 196 100C166 107 130 109 100 109C70 109 34 107 4 100Z";
const DIAMOND = "M100 86L117 100L100 114L83 100Z";
/** Les 4 spirales : l'originale (haut gauche) et ses miroirs. */
const QUADRANTS = [undefined, "matrix(-1 0 0 1 200 0)", "matrix(1 0 0 -1 0 200)", "matrix(-1 0 0 -1 200 200)"];

/**
 * Symbole du logo TCHAKAN, vectoriel (net à toutes les tailles), couleur = currentColor.
 * `draw` : les spirales se dessinent puis la barre apparaît (écran d'ouverture).
 */
export function TchakanMark({ className, draw = false, title }: { className?: string; draw?: boolean; title?: string }) {
  const maskId = `tchakan-mark-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <mask id={maskId}>
          <rect width="200" height="200" fill="#fff" />
          <path d={DIAMOND} fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        {QUADRANTS.map((t, i) => (
          <g key={i} transform={t}>
            <motion.path
              d={SPIRAL}
              fill="none"
              stroke="currentColor"
              strokeWidth={16}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={draw ? { pathLength: 0 } : false}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.15 + i * 0.08, ease: [0.65, 0, 0.35, 1] }}
            />
          </g>
        ))}
        <motion.path
          d={BAR}
          fill="currentColor"
          style={{ transformOrigin: "100px 100px" }}
          initial={draw ? { scaleX: 0 } : false}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: draw ? 1.05 : 0, ease: [0.22, 1, 0.36, 1] }}
        />
      </g>
    </svg>
  );
}
