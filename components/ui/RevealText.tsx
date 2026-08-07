"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type RevealTextProps = {
  as?: "h1" | "h2" | "h3" | "p";
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
};

/**
 * Revela o texto palavra por palavra conforme entra na viewport — usado nos
 * títulos editoriais. Cai para um simples fade quando reduced-motion está ativo.
 */
export function RevealText({
  as = "p",
  text,
  className,
  delay = 0,
  once = true,
}: RevealTextProps) {
  const words = text.split(" ");
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const StaticTag = as;
    return <StaticTag className={className}>{text}</StaticTag>;
  }

  const tagMap = {
    h1: motion.h1,
    h2: motion.h2,
    h3: motion.h3,
    p: motion.p,
  } as const;
  const Tag = tagMap[as];

  return (
    <Tag className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => (
        <span key={i} className="mr-[0.28em] overflow-hidden pb-[0.15em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once, margin: "-10% 0px -10% 0px" }}
            transition={{
              duration: 0.85,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * 0.045,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
