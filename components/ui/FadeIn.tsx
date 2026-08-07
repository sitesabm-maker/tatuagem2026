"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

export type FadeVariant =
  | "left"
  | "right"
  | "scale"
  | "bottom"
  | "up"
  | "zoomOut";

const VARIANTS: Record<FadeVariant, Variants> = {
  left: {
    hidden: { opacity: 0, x: -60 },
    show: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 60 },
    show: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.86 },
    show: { opacity: 1, scale: 1 },
  },
  bottom: {
    hidden: { opacity: 0, y: 70 },
    show: { opacity: 1, y: 0 },
  },
  up: {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0 },
  },
  zoomOut: {
    hidden: { opacity: 0, scale: 1.18 },
    show: { opacity: 1, scale: 1 },
  },
};

type FadeInProps = {
  children: React.ReactNode;
  variant?: FadeVariant;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  amount?: number;
};

export function FadeIn({
  children,
  variant = "up",
  delay = 0,
  duration = 0.9,
  className,
  once = true,
  amount = 0.2,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      variants={VARIANTS[variant]}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
