"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { media } from "@/config/media";
import { Visual } from "@/components/ui/Visual";
import { Annotation, BrushUnderline, ScribbleArrow } from "@/components/ui/Brand";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-cream" aria-labelledby="hero-title">
      <div className="container-x grid items-center gap-8 pb-14 pt-4 md:pb-20 lg:min-h-[calc(100dvh-7.5rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:py-10">
        {/* Visuel de campagne */}
        <motion.div
          className="relative order-1 lg:order-2"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease }}
        >
          <Visual
            src={media.hero}
            alt="Campagne TCHAKAN : look streetwear"
            kind="portrait"
            tone="forest"
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            label="Photo de campagne à venir"
            className="aspect-[4/5] w-full rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5] lg:max-h-[78dvh]"
          />
          <motion.div
            className="absolute -left-3 top-6 z-[3] -rotate-6 rounded-xl bg-cream px-4 py-2 shadow-lg md:-left-8 md:top-10"
            initial={{ opacity: 0, y: 12, rotate: -14 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ delay: 0.9, duration: 0.7, ease }}
          >
            <Annotation className="text-forest">force & authenticité</Annotation>
          </motion.div>
          <div className="absolute bottom-5 right-5 z-[3] hidden max-w-[13rem] rounded-2xl bg-ink/85 p-4 text-cream backdrop-blur md:block">
            <p className="eyebrow text-[0.6rem] text-sage">Signature</p>
            <p className="mt-1.5 text-sm leading-snug">« Plus qu&apos;un vêtement, c&apos;est une vibe, un état d&apos;esprit. »</p>
          </div>
        </motion.div>

        {/* Texte */}
        <div className="relative z-[2] order-2 lg:order-1 lg:pr-6">
          <motion.p
            className="eyebrow text-leaf"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            Streetwear · Culture · Identité
          </motion.p>

          <h1 id="hero-title" className="mt-4">
            <motion.span
              className="relative block w-fit font-brush text-[clamp(3.6rem,18vw,7.5rem)] leading-[0.82] text-forest lg:text-[clamp(6.5rem,9.2vw,10rem)]"
              initial={{ opacity: 0, y: 40, rotate: -4 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ duration: 0.9, delay: 0.1, ease }}
            >
              TCHAKAN
              <motion.span
                className="absolute -bottom-2 left-1 block h-4 w-[96%] text-sage md:h-6"
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 0.8, delay: 0.75, ease }}
              >
                <BrushUnderline className="h-full w-full" />
              </motion.span>
            </motion.span>
            <motion.span
              className="mt-7 block text-[1.65rem] font-bold uppercase leading-[1.02] tracking-tight sm:text-4xl lg:text-[2.75rem]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease }}
            >
              Plus qu&apos;un style.
              <br />
              <span className="text-leaf">Une identité.</span>
            </motion.span>
          </h1>

          <motion.p
            className="mt-5 max-w-md text-lg leading-relaxed text-ink/75"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
          >
            La force de nos origines, l&apos;authenticité de notre style.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease }}
          >
            <Link href="/boutique" className="btn btn-primary group">
              Découvrir la collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/notre-histoire" className="btn btn-outline-dark">
              Notre univers
            </Link>
          </motion.div>

          <div className="mt-10 hidden items-center gap-3 text-forest lg:flex" aria-hidden>
            <ScribbleArrow className="h-10 w-12 -scale-x-100 rotate-[200deg]" />
            <Annotation>défile, la vibe continue</Annotation>
          </div>
        </div>
      </div>
    </section>
  );
}
