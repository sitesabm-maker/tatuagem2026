"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { RATING, TESTIMONIALS } from "@/lib/content-data";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(id);
  }, [paused]);

  const goTo = (i: number) => setIndex((i + TESTIMONIALS.length) % TESTIMONIALS.length);
  const current = TESTIMONIALS[index];

  return (
    <section id="avaliacoes" className="relative bg-charcoal py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-center text-center">
          <Eyebrow align="center">Depoimentos</Eyebrow>
          <RevealText
            as="h2"
            text="Quem já viveu a experiência"
            className="mt-6 justify-center font-display text-4xl text-bone sm:text-5xl lg:text-6xl"
          />

          <div className="mt-8 flex items-center gap-3">
            <div className="flex gap-1 text-navy-light">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span className="font-sans text-sm text-bone">
              {RATING.score} / {RATING.outOf}
            </span>
            <span className="font-sans text-sm text-mist">
              · {RATING.count} avaliações
            </span>
          </div>
        </div>

        <div
          className="relative mx-auto mt-16 max-w-3xl sm:mt-20"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[220px] overflow-hidden sm:min-h-[180px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <p className="font-display text-xl italic leading-relaxed text-bone sm:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <p className="mt-6 font-sans text-[11px] uppercase tracking-eyebrow text-navy-light">
                  {current.author}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              data-cursor="link"
              aria-label="Depoimento anterior"
              onClick={() => goTo(index - 1)}
              className="flex h-10 w-10 items-center justify-center border border-white/15 text-bone transition-colors hover:border-navy-light"
            >
              <ChevronLeft size={16} strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  data-cursor="link"
                  aria-label={`Ver depoimento de ${t.author}`}
                  onClick={() => goTo(i)}
                  className="p-1.5"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-400 ${
                      i === index ? "w-6 bg-navy-light" : "w-1.5 bg-white/20"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              data-cursor="link"
              aria-label="Próximo depoimento"
              onClick={() => goTo(index + 1)}
              className="flex h-10 w-10 items-center justify-center border border-white/15 text-bone transition-colors hover:border-navy-light"
            >
              <ChevronRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
