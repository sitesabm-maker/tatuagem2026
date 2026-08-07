"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";
import { cn } from "@/lib/utils";

type BeforeAfterSliderProps = {
  beforeSrc: string | null;
  afterSrc: string | null;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
};

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel = "Antes",
  afterLabel = "Depois",
  className,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(100, Math.max(0, raw)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPercent((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPercent((p) => Math.min(100, p + 5));
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative aspect-[4/5] w-full touch-none select-none overflow-hidden sm:aspect-[16/10]",
        className,
      )}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <div className="absolute inset-0">
        <PlaceholderMedia src={afterSrc} seed="after" alt={afterAlt} sizes="(min-width: 1024px) 55vw, 100vw" />
      </div>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <PlaceholderMedia src={beforeSrc} seed="before" alt={beforeAlt} sizes="(min-width: 1024px) 55vw, 100vw" />
      </div>

      <div className="pointer-events-none absolute left-4 top-4 font-sans text-[10px] uppercase tracking-eyebrow text-bone/80">
        {beforeLabel}
      </div>
      <div className="pointer-events-none absolute right-4 top-4 font-sans text-[10px] uppercase tracking-eyebrow text-bone/80">
        {afterLabel}
      </div>

      <div
        className="absolute inset-y-0 w-px bg-bone/80"
        style={{ left: `${percent}%` }}
      />

      <div
        role="slider"
        tabIndex={0}
        aria-label="Comparar referência e resultado"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        data-cursor="link"
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full border border-navy-light bg-void/90 text-bone outline-none backdrop-blur focus-visible:ring-2 focus-visible:ring-navy-light active:cursor-grabbing"
        style={{ left: `${percent}%` }}
      >
        <MoveHorizontal size={18} strokeWidth={1.5} />
      </div>
    </div>
  );
}
