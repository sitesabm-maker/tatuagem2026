"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

function subscribePointerFine(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerFineSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getPointerFineServerSnapshot() {
  return false;
}

type CursorState = "default" | "link" | "view";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    getPointerFineServerSnapshot,
  );
  const active = isDesktop && !prefersReducedMotion;

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 28, stiffness: 340, mass: 0.5 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  const ringX = useSpring(cursorX, { damping: 20, stiffness: 150, mass: 0.6 });
  const ringY = useSpring(cursorY, { damping: 20, stiffness: 150, mass: 0.6 });

  useEffect(() => {
    document.documentElement.classList.toggle("has-custom-cursor", active);
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, [active]);

  useEffect(() => {
    if (!active) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      const viewTarget = target.closest('[data-cursor="view"]');
      const linkTarget = target.closest(
        'a, button, [data-cursor="link"], input, textarea',
      );

      if (viewTarget) setState("view");
      else if (linkTarget) setState("link");
      else setState("default");
    };

    const hide = () => setIsVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", hide);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", hide);
    };
  }, [active, cursorX, cursorY, isVisible]);

  if (!active) return null;

  const isView = state === "view";
  const isLink = state === "link";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ opacity: isVisible ? 1 : 0, transition: "opacity 0.3s ease" }}
      aria-hidden="true"
    >
      <motion.div
        className="fixed left-0 top-0 rounded-full bg-bone"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          width: isView ? 0 : isLink ? 8 : 5,
          height: isView ? 0 : isLink ? 8 : 5,
          opacity: isView ? 0 : 1,
        }}
        transition={{ duration: 0.25 }}
      />
      <motion.div
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border border-navy-light/80 bg-navy-deep/10 backdrop-blur-[2px]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: isView ? 68 : isLink ? 52 : 30,
          height: isView ? 68 : isLink ? 52 : 30,
          backgroundColor: isLink
            ? "rgba(13,31,56,0.35)"
            : "rgba(13,31,56,0.12)",
        }}
        transition={{ width: { duration: 0.3 }, height: { duration: 0.3 } }}
      >
        <motion.span
          className="font-sans text-[10px] uppercase tracking-[0.2em] text-bone"
          animate={{ opacity: isView ? 1 : 0, scale: isView ? 1 : 0.6 }}
          transition={{ duration: 0.25 }}
        >
          Ver
        </motion.span>
      </motion.div>
    </div>
  );
}
