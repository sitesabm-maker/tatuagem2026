"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LINKS } from "@/lib/constants";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.5 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-void"
    >
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0">
          {prefersReducedMotion ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/images/hero/hero-poster.jpg"
              alt="Detalhe de tatuagem Black & Grey Realism, olhos de tigre em antebraço"
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/hero/hero-poster.jpg"
              aria-label="Detalhe em movimento de tatuagem Black & Grey Realism, olhos de tigre em antebraço"
              className="h-full w-full scale-105 object-cover"
            >
              <source src="/video/hero-black-grey-realism.mp4" type="video/mp4" />
            </video>
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/55 to-void/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-void/85 via-void/20 to-transparent" />
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full px-6 pb-24 pt-40 sm:px-10 sm:pb-28 lg:px-16"
      >
        <div className="max-w-3xl">
          <motion.div variants={item} className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-navy-light sm:w-14" />
            <span className="font-sans text-[11px] uppercase tracking-eyebrow text-bone/75">
              Black &amp; Grey Realism · São Paulo
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-[15vw] leading-[0.92] text-bone sm:text-[9vw] lg:text-[6.4vw]"
          >
            LAN TATTOO
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 font-display text-xl italic text-bone/90 sm:text-2xl"
          >
            &ldquo;Arte, precisão e realismo em cada detalhe.&rdquo;
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-mist sm:text-base"
          >
            Transformando histórias, ideias e personalidade em obras de arte
            na pele.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="group relative inline-flex items-center justify-center overflow-hidden border border-navy-light bg-navy-deep px-8 py-4 text-center font-sans text-[11px] uppercase tracking-eyebrow text-bone transition-colors duration-500 hover:text-void"
            >
              <span className="absolute inset-0 -translate-x-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
              <span className="relative z-10">Fazer um orçamento</span>
            </a>
            <a
              href="#trabalhos"
              data-cursor="link"
              className="inline-flex items-center justify-center border border-white/25 px-8 py-4 text-center font-sans text-[11px] uppercase tracking-eyebrow text-bone transition-colors duration-300 hover:border-navy-light"
            >
              Ver trabalhos
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 right-6 z-10 hidden flex-col items-center gap-3 sm:right-10 sm:flex lg:right-16"
      >
        <span className="[writing-mode:vertical-rl] font-sans text-[10px] uppercase tracking-[0.3em] text-bone/60">
          Scroll to explore
        </span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-bone"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
