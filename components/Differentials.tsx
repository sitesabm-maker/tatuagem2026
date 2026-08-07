"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";

const ITEMS = [
  {
    number: "01",
    title: "Especialidade única",
    description:
      "Foco total em Black & Grey Realism — sem dispersar entre dezenas de estilos diferentes.",
  },
  {
    number: "02",
    title: "Horário agendado",
    description:
      "Atendimento sem fila de espera. Cada sessão é reservada exclusivamente para você.",
  },
  {
    number: "03",
    title: "Acompanhamento pós-tattoo",
    description:
      "Orientação sobre cuidados disponível sempre que você precisar, mesmo depois da sessão.",
  },
  {
    number: "04",
    title: "Ambiente que transmite confiança",
    description:
      "Espaço limpo e acolhedor, pensado para deixar você à vontade do início ao fim.",
  },
];

export function Differentials() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative bg-charcoal py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <Eyebrow>Por que escolher</Eyebrow>
        <RevealText
          as="h2"
          text="Diferenciais"
          className="mt-6 font-display text-5xl text-bone sm:text-6xl lg:text-7xl"
        />

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 border-t border-white/[0.08] pt-12 sm:mt-20 sm:grid-cols-2 sm:pt-14 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <motion.div
              key={it.number}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 30 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-display text-lg text-navy-light">
                {it.number}
              </span>
              <h3 className="mt-4 font-display text-2xl leading-tight text-bone">
                {it.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-mist">
                {it.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
