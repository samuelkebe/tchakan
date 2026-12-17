"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

/**
 * Apparition douce au défilement.
 * Si « réduire les animations » est actif, une règle CSS (globals.css, [data-reveal])
 * affiche le contenu immédiatement, sans écart d'hydratation serveur/client.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  ...rest
}: { delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      data-reveal=""
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
