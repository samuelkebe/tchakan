"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { TchakanMark } from "@/components/ui/TchakanMark";

/** Même clé que le script de <head> dans app/layout.tsx. */
const STORAGE_KEY = "tchakan-intro";
/** Durée d'affichage du logo avant l'ouverture (ms). */
const HOLD = 2300;
/** Durée du vol du logo vers la navbar (s). */
const FLIGHT = 1.05;
const EASE_FLIGHT = [0.83, 0, 0.17, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type Flight = { x: number; y: number; scale: number; color: string };

/** Décalage et échelle pour amener `from` exactement sur `to` (centre sur centre). */
function flightTo(from: Element | null, to: Element | null, fallbackColor: string): Flight | null {
  if (!from || !to) return null;
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  if (!a.width || !b.width) return null;
  return {
    x: b.left + b.width / 2 - (a.left + a.width / 2),
    y: b.top + b.height / 2 - (a.top + a.height / 2),
    scale: b.width / a.width,
    color: getComputedStyle(to).color || fallbackColor,
  };
}

/**
 * Écran d'ouverture.
 * 1. Le symbole se dessine, le nom TCHAKAN® et « By Ellysha Collection » apparaissent.
 * 2. Transition : le symbole et le nom s'envolent jusqu'au logo de la navbar (en passant du crème
 *    à l'encre), pendant que le fond sombre s'ouvre en cercle depuis le logo et dévoile le site.
 * Affiché une fois par session ; un clic ou une touche permet de passer.
 * Un script dans <head> (app/layout.tsx) le masque avant affichage s'il a déjà été vu.
 */
export function IntroSplash() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"show" | "open" | "done">("show");
  const [markFlight, setMarkFlight] = useState<Flight | null>(null);
  const [wordFlight, setWordFlight] = useState<Flight | null>(null);

  const markRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  // Ouverture en cercle : rayon du « trou » dans le fond sombre, centré sur le logo.
  const hole = useMotionValue(0);
  const cx = useMotionValue(50);
  const cy = useMotionValue(50);
  const ringSize = useTransform(hole, (h) => h * 2);
  const ringLeft = useMotionTemplate`${cx}%`;
  const ringTop = useMotionTemplate`${cy}%`;
  const mask = useMotionTemplate`radial-gradient(circle at ${cx}% ${cy}%, transparent ${hole}px, #000 calc(${hole}px + 1.5px))`;

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro === "seen") {
      setPhase("done");
      return;
    }
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    html.style.overflow = "hidden";
    const skip = () => setPhase((p) => (p === "show" ? "open" : p));
    const t = setTimeout(skip, reduce ? 900 : HOLD);
    window.addEventListener("keydown", skip);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", skip);
      html.style.overflow = "";
    };
  }, [reduce]);

  useEffect(() => {
    if (phase !== "open") return;
    const html = document.documentElement;
    html.style.overflow = "";
    const finish = () => {
      html.dataset.intro = "seen"; // réaffiche le logo de la navbar, pile sous le logo arrivé
      setPhase("done");
    };
    if (reduce) {
      const t = setTimeout(finish, 450);
      return () => clearTimeout(t);
    }

    const m = flightTo(markRef.current, document.querySelector('[data-intro-target="mark"]'), "#171a17");
    const w = flightTo(wordRef.current, document.querySelector('[data-intro-target="word"]'), "#171a17");
    setMarkFlight(m);
    setWordFlight(w);

    // Le cercle s'ouvre depuis le centre du symbole jusqu'à couvrir tout l'écran.
    const r = markRef.current?.getBoundingClientRect();
    if (r) {
      cx.set(((r.left + r.width / 2) / innerWidth) * 100);
      cy.set(((r.top + r.height / 2) / innerHeight) * 100);
    }
    const controls = animate(hole, Math.hypot(innerWidth, innerHeight), {
      duration: 1.15,
      delay: 0.2,
      ease: [0.65, 0, 0.35, 1],
    });
    const t = setTimeout(finish, (FLIGHT + 0.15) * 1000);
    return () => {
      clearTimeout(t);
      controls.stop();
    };
  }, [phase, reduce, hole, cx, cy]);

  if (phase === "done") return null;
  const opening = phase === "open";
  const flightTransition = { duration: FLIGHT, ease: EASE_FLIGHT };

  return (
    <motion.div
      id="intro-splash"
      className="fixed inset-0 z-[200] cursor-pointer"
      onClick={() => setPhase((p) => (p === "show" ? "open" : p))}
      aria-hidden={opening}
      animate={opening && reduce ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Fond sombre, percé d'un cercle grandissant pendant la transition. */}
      <motion.div
        className="grain pattern-tribal absolute inset-0 bg-ink"
        style={opening && !reduce ? { maskImage: mask, WebkitMaskImage: mask } : undefined}
      />
      {/* Anneau sauge qui suit le bord du cercle. */}
      {opening && !reduce && (
        <motion.div
          className="pointer-events-none absolute rounded-full border-2 border-sage"
          style={{ width: ringSize, height: ringSize, left: ringLeft, top: ringTop, x: "-50%", y: "-50%" }}
          animate={{ opacity: [1, 1, 0] }}
          transition={{ duration: 1.35, times: [0, 0.7, 1] }}
        />
      )}

      <div className="absolute inset-0 grid place-items-center text-cream">
        <div className="flex flex-col items-center" role="status" aria-label="TCHAKAN — chargement du site">
          {/* Symbole : vole jusqu'au symbole de la navbar. */}
          <motion.div
            ref={markRef}
            animate={markFlight ? { ...markFlight } : { x: 0, y: 0, scale: 1, color: "#f7f5ed" }}
            transition={flightTransition}
          >
            <motion.div
              initial={reduce ? false : { rotate: -90, scale: 0.6 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1.4, ease: EASE_OUT }}
            >
              <TchakanMark draw={!reduce} className="h-28 w-28 md:h-36 md:w-36" />
            </motion.div>
          </motion.div>

          {/* Nom : vole jusqu'au nom de la navbar (le cadre ne rogne plus pendant le vol). */}
          <motion.div
            ref={wordRef}
            className="mt-6 w-fit"
            animate={wordFlight ? { ...wordFlight } : { x: 0, y: 0, scale: 1, color: "#f7f5ed" }}
            transition={{ ...flightTransition, delay: 0.04 }}
          >
            <div className={opening ? undefined : "overflow-hidden"}>
              <motion.p
                className="relative font-brush text-5xl leading-none tracking-tight md:text-6xl"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 1.0, ease: EASE_OUT }}
              >
                TCHAKAN
                <span className="absolute -right-4 top-0 font-sans text-sm font-bold">®</span>
              </motion.p>
            </div>
          </motion.div>

          {/* Accroche et barre de progression : s'effacent au début de la transition. */}
          <motion.div
            className="flex flex-col items-center"
            animate={opening ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
            transition={{ duration: opening ? 0.3 : 0 }}
          >
            <motion.p
              className="eyebrow mt-4 text-[0.62rem] text-sage"
              initial={reduce ? false : { opacity: 0, letterSpacing: "0.6em" }}
              animate={{ opacity: 1, letterSpacing: "0.32em" }}
              transition={{ duration: 0.9, delay: 1.35 }}
            >
              By Ellysha Collection
            </motion.p>
            <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-cream/15">
              <motion.div
                className="h-full bg-sage"
                style={{ transformOrigin: "left" }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: (reduce ? 900 : HOLD) / 1000, ease: "linear" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
