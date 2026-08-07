"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { PROCESS_STEPS } from "@/lib/content-data";

export function Process() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative bg-void py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <Eyebrow>Como funciona</Eyebrow>
        <RevealText
          as="h2"
          text="Do primeiro traço à pele."
          className="mt-6 max-w-2xl font-display text-4xl leading-[1.06] text-bone sm:text-5xl lg:text-6xl"
        />

        <div className="relative mt-20 grid grid-cols-1 gap-x-6 gap-y-14 border-t border-white/[0.08] pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 40 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative pr-6"
            >
              <span className="font-display text-lg text-navy-light">
                {step.number}
              </span>
              <h3 className="mt-4 font-display text-2xl text-bone sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-mist">
                {step.description}
              </p>
              {i < PROCESS_STEPS.length - 1 && (
                <span className="absolute -right-3 top-1 hidden h-px w-6 bg-white/15 lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
