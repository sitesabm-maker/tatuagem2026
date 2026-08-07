"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";

const KEYWORDS = ["Black & Grey", "Realism", "Precisão", "Detalhes"];

export function ArtStatement() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="estilo" className="relative bg-void py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow>A Arte na Pele</Eyebrow>

            <RevealText
              as="h2"
              text="Mais que uma tatuagem. Uma obra na pele."
              className="mt-7 max-w-2xl font-display text-4xl leading-[1.08] text-bone sm:text-5xl lg:text-6xl"
            />

            <div className="mt-10 max-w-xl space-y-5 font-sans text-sm leading-relaxed text-mist sm:text-base">
              <FadeIn variant="up" delay={0.05}>
                <p>
                  Uma tatuagem carrega histórias, sentimentos, personalidade e
                  momentos que merecem ser eternizados.
                </p>
              </FadeIn>
              <FadeIn variant="up" delay={0.15}>
                <p>
                  No Black &amp; Grey Realism, cada detalhe faz diferença.
                  Sombras, contrastes, profundidade e textura se unem para
                  transformar uma ideia em uma verdadeira obra de arte, criada
                  especialmente para cada pessoa.
                </p>
              </FadeIn>
              <FadeIn variant="up" delay={0.25}>
                <p>
                  Cada projeto é desenvolvido com atenção aos mínimos
                  detalhes, buscando representar com fidelidade aquilo que o
                  cliente deseja transmitir — seja uma homenagem, uma memória,
                  um símbolo ou simplesmente a paixão pela arte.
                </p>
              </FadeIn>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <FadeIn variant="right" duration={1.1}>
              <div className="relative aspect-[4/5] w-full">
                <PlaceholderMedia
                  seed="art-statement"
                  alt="Detalhe de sombreado em tatuagem black & grey realism"
                  sizes="(min-width: 1024px) 40vw, 90vw"
                />
                <div className="pointer-events-none absolute -inset-px border border-white/[0.08]" />
              </div>
            </FadeIn>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -left-6 hidden w-40 border border-navy-light/50 bg-void/90 p-5 backdrop-blur sm:block"
            >
              <p className="font-display text-3xl text-bone">4,9 ★</p>
              <p className="mt-1 font-sans text-[10px] uppercase tracking-eyebrow text-mist">
                161 avaliações
              </p>
            </motion.div>
          </div>
        </div>

        <div className="mt-24 border-t border-white/[0.08] sm:mt-32">
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {KEYWORDS.map((word, i) => (
              <motion.div
                key={word}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-r border-white/[0.08] px-2 py-10 sm:px-6 sm:py-14"
              >
                <span className="font-sans text-[10px] uppercase tracking-eyebrow text-mist-dim">
                  0{i + 1}
                </span>
                <p className="mt-3 font-display text-xl leading-tight text-bone sm:text-2xl lg:text-3xl">
                  {word}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
