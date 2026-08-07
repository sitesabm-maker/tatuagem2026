"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Counter } from "@/components/ui/Counter";

const STATS = [
  { value: 4.9, decimals: 1, suffix: "/5", label: "Avaliação média" },
  { value: 161, decimals: 0, suffix: "", label: "Avaliações no Google" },
  { value: 100, decimals: 0, suffix: "%", label: "Dedicação ao Black & Grey Realism" },
];

export function SocialProof() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative border-y border-white/[0.08] bg-void py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center border-white/[0.08] px-4 text-center sm:border-l sm:first:border-l-0"
            >
              <p className="font-display text-5xl text-bone sm:text-6xl">
                <Counter value={stat.value} decimals={stat.decimals} />
                <span className="text-navy-light">{stat.suffix}</span>
              </p>
              <p className="mt-3 font-sans text-[11px] uppercase tracking-eyebrow text-mist">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
