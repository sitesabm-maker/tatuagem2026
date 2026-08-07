"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { GalleryCard } from "@/components/GalleryCard";
import { Lightbox } from "@/components/Lightbox";
import { GALLERY_ITEMS } from "@/lib/gallery-data";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="trabalhos" className="relative bg-charcoal py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Portfólio</Eyebrow>
            <RevealText
              as="h2"
              text="Trabalhos"
              className="mt-6 font-display text-5xl text-bone sm:text-6xl lg:text-7xl"
            />
            <p className="mt-4 max-w-md font-sans text-sm text-mist sm:text-base">
              Algumas histórias transformadas em arte.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-3 sm:mt-20 sm:gap-4">
          {GALLERY_ITEMS.map((item, i) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={i}
              onOpen={setActiveIndex}
            />
          ))}
        </div>
      </div>

      <Lightbox
        items={GALLERY_ITEMS}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
