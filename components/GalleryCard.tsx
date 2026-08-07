"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/lib/gallery-data";

const SIZE_CLASSES: Record<GalleryItem["size"], string> = {
  sm: "col-span-6 sm:col-span-3 lg:col-span-3 aspect-square",
  md: "col-span-6 lg:col-span-4 aspect-[4/5]",
  lg: "col-span-12 sm:col-span-6 lg:col-span-6 aspect-[5/6]",
  tall: "col-span-6 lg:col-span-3 aspect-[3/4.4]",
  wide: "col-span-12 lg:col-span-6 aspect-[16/10]",
};

const ENTRANCE: Record<string, Variants> = {
  left: { hidden: { opacity: 0, x: -70 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 70 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.82 }, show: { opacity: 1, scale: 1 } },
  bottom: { hidden: { opacity: 0, y: 80 }, show: { opacity: 1, y: 0 } },
  parallax: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  zoomOut: { hidden: { opacity: 0, scale: 1.22 }, show: { opacity: 1, scale: 1 } },
};

type GalleryCardProps = {
  item: GalleryItem;
  index: number;
  onOpen: (index: number) => void;
};

export function GalleryCard({ item, index, onOpen }: GalleryCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <motion.div
      ref={ref}
      variants={prefersReducedMotion ? undefined : ENTRANCE[item.variant]}
      initial={prefersReducedMotion ? undefined : "hidden"}
      whileInView={prefersReducedMotion ? undefined : "show"}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={cn("group relative overflow-hidden", SIZE_CLASSES[item.size])}
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        data-cursor="view"
        aria-label={`Ver trabalho: ${item.alt}`}
        className="relative block h-full w-full text-left"
      >
        <motion.div
          className="absolute inset-0"
          style={
            item.variant === "parallax" && !prefersReducedMotion
              ? { y: parallaxY, scale: 1.16 }
              : undefined
          }
        >
          <PlaceholderMedia
            src={item.src}
            seed={item.id}
            alt={item.alt}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-void/85 via-void/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95" />

        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-6">
          <span className="font-sans text-[10px] uppercase tracking-eyebrow text-navy-light">
            {item.category}
          </span>
          <span className="mt-1.5 flex items-center gap-2 font-sans text-xs uppercase tracking-eyebrow text-bone">
            Ver trabalho
            <span className="h-px w-5 bg-bone/60" />
          </span>
        </div>

        <div className="pointer-events-none absolute inset-0 border border-white/[0.07] transition-colors duration-500 group-hover:border-navy-light/50" />
      </button>
    </motion.div>
  );
}
