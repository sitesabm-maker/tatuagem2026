"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";
import { SPECIALTIES } from "@/lib/content-data";
import { LINKS } from "@/lib/constants";

export function Specialties() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="relative bg-void py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <Eyebrow>O que trabalho</Eyebrow>
        <RevealText
          as="h2"
          text="Especialidades"
          className="mt-6 font-display text-5xl text-bone sm:text-6xl lg:text-7xl"
        />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="border-t border-white/[0.08] lg:col-span-7">
            {SPECIALTIES.map((service, i) => (
              <a
                key={service.id}
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                onMouseEnter={() => setHovered(service.id)}
                onMouseLeave={() => setHovered(null)}
                className="group relative flex items-center justify-between gap-6 border-b border-white/[0.08] py-6 transition-colors duration-300 sm:py-7"
              >
                <span className="absolute inset-y-0 left-0 w-0 bg-navy-deep/40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                <span className="relative flex items-baseline gap-5">
                  <span className="font-sans text-xs text-mist-dim">
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl text-bone transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                    {service.label}
                  </span>
                </span>
                <ArrowUpRight
                  className="relative h-5 w-5 shrink-0 -translate-x-2 text-navy-light opacity-0 transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100"
                  strokeWidth={1.5}
                />
              </a>
            ))}

            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="mt-10 inline-flex items-center gap-3 border border-navy-light px-7 py-4 font-sans text-[11px] uppercase tracking-eyebrow text-bone transition-colors duration-300 hover:bg-navy-deep"
            >
              Agendamento online
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>

          <div className="relative hidden overflow-hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hovered ?? "default"}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <PlaceholderMedia
                    seed={hovered ?? "specialties-default"}
                    alt="Referência visual da especialidade selecionada"
                    sizes="35vw"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute -inset-px border border-white/[0.08]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
