"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";
import type { GalleryItem } from "@/lib/gallery-data";

type LightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  const current = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(((index ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft")
        onNavigate(((index ?? 0) - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-void/97 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={onClose}
            data-cursor="link"
            aria-label="Fechar"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center border border-white/15 text-bone transition-colors hover:border-navy-light sm:right-10 sm:top-8"
          >
            <X size={18} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((index! - 1 + items.length) % items.length)}
            data-cursor="link"
            aria-label="Trabalho anterior"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/15 text-bone transition-colors hover:border-navy-light sm:left-8"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((index! + 1) % items.length)}
            data-cursor="link"
            aria-label="Próximo trabalho"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/15 text-bone transition-colors hover:border-navy-light sm:right-8"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>

          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 sm:px-16"
          >
            <div className="relative aspect-[4/5] w-full max-w-xl sm:aspect-[3/4]">
              <PlaceholderMedia
                src={current.src}
                seed={current.id}
                alt={current.alt}
                sizes="(min-width: 640px) 60vw, 90vw"
              />
            </div>
            <div className="mt-6 flex flex-col items-center gap-1 text-center">
              <span className="font-sans text-[11px] uppercase tracking-eyebrow text-navy-light">
                {current.category}
              </span>
              <span className="font-sans text-xs text-mist">
                {index! + 1} / {items.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
