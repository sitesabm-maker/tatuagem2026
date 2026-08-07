"use client";

import { useState } from "react";
import { LINKS } from "@/lib/constants";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className="h-6 w-6">
      <path d="M16.02 3C9.4 3 4 8.38 4 15c0 2.28.63 4.4 1.72 6.22L3 29l7.98-2.63A11.9 11.9 0 0 0 16.02 27C22.63 27 28 21.62 28 15S22.63 3 16.02 3Zm0 21.75c-1.98 0-3.83-.55-5.4-1.5l-.39-.23-4.73 1.56 1.54-4.6-.25-.4A9.7 9.7 0 0 1 5.3 15c0-5.9 4.8-10.7 10.72-10.7S26.73 9.1 26.73 15 21.94 24.75 16.02 24.75Zm5.86-8.02c-.32-.16-1.9-.94-2.2-1.04-.29-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.38.24-.7.08-.32-.16-1.34-.5-2.55-1.59-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.72-1.75-.99-2.39-.26-.63-.53-.55-.72-.56-.19-.01-.4-.01-.62-.01-.21 0-.56.08-.86.4-.29.32-1.13 1.11-1.13 2.7 0 1.59 1.16 3.12 1.32 3.34.16.21 2.28 3.5 5.53 4.9.77.33 1.38.53 1.85.68.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={LINKS.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="link"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Solicitar orçamento pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 sm:bottom-8 sm:right-8"
    >
      <span
        className="hidden whitespace-nowrap rounded-sm border border-white/10 bg-void/90 px-4 py-2 font-sans text-[11px] uppercase tracking-eyebrow text-bone shadow-lg backdrop-blur transition-all duration-300 sm:block"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(0)" : "translateX(8px)",
        }}
      >
        Solicite seu orçamento
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-navy-light bg-gradient-to-br from-navy to-navy-deep text-bone shadow-[0_12px_30px_-8px_rgba(0,0,0,0.7)]">
        <span className="absolute inset-0 rounded-full animate-pulse-soft" />
        <WhatsAppIcon />
      </span>
    </a>
  );
}
