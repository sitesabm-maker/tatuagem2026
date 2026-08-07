"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { FAQ_ITEMS } from "@/lib/faq-data";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-charcoal py-28 sm:py-36">
      <div className="mx-auto max-w-3xl px-6 sm:px-10 lg:px-16">
        <Eyebrow>Dúvidas</Eyebrow>
        <RevealText
          as="h2"
          text="Perguntas frequentes"
          className="mt-6 font-display text-4xl text-bone sm:text-5xl lg:text-6xl"
        />

        <div className="mt-14 border-t border-white/[0.08] sm:mt-16">
          {FAQ_ITEMS.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.question} className="border-b border-white/[0.08]">
                <button
                  type="button"
                  data-cursor="link"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left sm:py-7"
                >
                  <span className="font-display text-lg text-bone sm:text-xl">
                    {faq.question}
                  </span>
                  <Plus
                    size={20}
                    strokeWidth={1.5}
                    className="shrink-0 text-navy-light transition-transform duration-400"
                    style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-7 font-sans text-sm leading-relaxed text-mist sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
