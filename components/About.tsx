"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { FadeIn } from "@/components/ui/FadeIn";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";

export function About() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-charcoal py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-5">
            <FadeIn variant="left" duration={1.1}>
              <div className="relative aspect-[3/4] w-full">
                <PlaceholderMedia
                  seed="allan-retrato"
                  alt="Retrato de Allan Ferreira, tatuador do Lan Tattoo"
                  sizes="(min-width: 1024px) 40vw, 90vw"
                />
                <div className="pointer-events-none absolute -inset-px border border-white/[0.08]" />
              </div>
            </FadeIn>

            <FadeIn variant="bottom" delay={0.25} duration={0.9}>
              <div className="relative -mt-16 ml-14 hidden aspect-[4/5] w-40 border-4 border-charcoal sm:block sm:w-48">
                <PlaceholderMedia
                  seed="allan-detalhe"
                  alt="Detalhe de tatuagem realizada por Allan Ferreira"
                  sizes="20vw"
                />
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-7 lg:pt-6">
            <Eyebrow>O Artista</Eyebrow>
            <RevealText
              as="h2"
              text="Allan Ferreira"
              className="mt-6 font-display text-5xl leading-[0.98] text-bone sm:text-6xl lg:text-[5vw]"
            />
            <p className="mt-3 font-sans text-[11px] uppercase tracking-eyebrow text-navy-light">
              Lan Tattoo
            </p>

            <div className="mt-9 max-w-xl space-y-5 font-sans text-sm leading-relaxed text-mist sm:text-base">
              <FadeIn variant="up" delay={0.05}>
                <p>
                  Allan Ferreira, conhecido como Lan Tattoo, é tatuador
                  especializado em Black &amp; Grey Realism, transformando
                  ideias e histórias em trabalhos marcantes através da arte na
                  pele.
                </p>
              </FadeIn>
              <FadeIn variant="up" delay={0.12}>
                <p>
                  Com um estilo inspirado no realismo e uma atenção especial
                  aos detalhes, Allan busca criar tatuagens que tenham não
                  apenas impacto visual, mas também significado para cada
                  cliente.
                </p>
              </FadeIn>
              <FadeIn variant="up" delay={0.19}>
                <p>
                  Cada projeto é pensado de forma personalizada, respeitando a
                  identidade, a ideia e o estilo de quem escolhe carregar sua
                  arte para sempre.
                </p>
              </FadeIn>
              <FadeIn variant="up" delay={0.26}>
                <p>
                  Seu trabalho representa a união entre técnica, precisão e
                  expressão artística, com o objetivo de entregar uma
                  experiência única e uma tatuagem feita para impressionar em
                  cada detalhe.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-16 left-0 select-none font-display text-[22vw] leading-none text-white/[0.025] sm:text-[14vw]">
        LAN
      </div>
    </section>
  );
}
