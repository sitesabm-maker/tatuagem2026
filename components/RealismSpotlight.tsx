"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";

const TRAITS = [
  { number: "01", label: "Sombras" },
  { number: "02", label: "Contraste" },
  { number: "03", label: "Profundidade" },
  { number: "04", label: "Detalhamento" },
];

export function RealismSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section className="relative overflow-hidden bg-void py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Especialidade</Eyebrow>
            <h2 className="mt-6 font-display text-[13vw] leading-[0.95] text-bone sm:text-6xl lg:text-[4.4vw]">
              Black &amp; Grey
              <br />
              Realism
            </h2>
            <p className="mt-7 max-w-sm font-sans text-sm leading-relaxed text-mist sm:text-base">
              Contraste, profundidade e precisão para transformar referências
              em tatuagens marcantes.
            </p>

            <div className="mt-14 border-t border-white/[0.08]">
              {TRAITS.map((trait, i) => (
                <motion.div
                  key={trait.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="flex items-center gap-6 border-b border-white/[0.08] py-5"
                >
                  <span className="font-sans text-xs text-mist-dim">
                    {trait.number}
                  </span>
                  <span className="font-display text-xl text-bone sm:text-2xl">
                    {trait.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div ref={ref} className="relative lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/11]">
              <motion.div
                className="absolute inset-0"
                style={
                  prefersReducedMotion ? undefined : { y, scale: 1.15 }
                }
              >
                <PlaceholderMedia
                  seed="realism-spotlight"
                  alt="Estudo de sombreado e contraste em tatuagem black & grey realism"
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
              </motion.div>
              <div className="pointer-events-none absolute -inset-px border border-white/[0.08]" />
            </div>

            <div className="pointer-events-none absolute -right-2 -top-10 hidden font-display text-[11rem] leading-none text-white/[0.03] sm:block lg:text-[14rem]">
              B&amp;G
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
