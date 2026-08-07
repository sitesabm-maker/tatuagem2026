"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center";
  light?: boolean;
};

/**
 * Elemento de assinatura visual do site: uma linha fina que se desenha como
 * um traço de agulha, ecoando o contorno de uma tatuagem em black & grey.
 */
export function Eyebrow({
  children,
  className,
  align = "left",
  light = false,
}: EyebrowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4",
        align === "center" && "justify-center",
        className,
      )}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-10 origin-left bg-navy-light sm:w-14"
      />
      <span
        className={cn(
          "font-sans text-[11px] uppercase tracking-eyebrow",
          light ? "text-bone/70" : "text-mist",
        )}
      >
        {children}
      </span>
    </div>
  );
}
