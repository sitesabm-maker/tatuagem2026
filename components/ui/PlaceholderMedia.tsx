import Image from "next/image";
import { cn } from "@/lib/utils";

function seedFromString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

type PlaceholderMediaProps = {
  src?: string | null;
  alt: string;
  seed: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

/**
 * Renderiza a foto real quando `src` é informado. Caso contrário, exibe uma
 * "chapa" editorial de referência — pronta para ser substituída assim que a
 * foto correspondente for adicionada em /public/images/.
 */
export function PlaceholderMedia({
  src,
  alt,
  seed,
  sizes,
  className,
  priority,
}: PlaceholderMediaProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }

  const n = seedFromString(seed);
  const angle = 110 + (n % 90);
  const stop1 = 18 + (n % 12);
  const stop2 = 55 + (n % 20);

  return (
    <div
      className={cn(
        "noise-overlay relative h-full w-full overflow-hidden",
        className,
      )}
      style={{
        background: `linear-gradient(${angle}deg, var(--color-charcoal) 0%, var(--color-navy-deep) ${stop1}%, var(--color-void) ${stop2}%, var(--color-charcoal) 100%)`,
      }}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="font-display text-[13vw] leading-none text-white/[0.045] sm:text-[5.5vw]">
          LT
        </span>
      </div>
      <div className="absolute inset-0 border border-white/[0.06]" />
      <div className="absolute bottom-3 left-3 font-sans text-[10px] uppercase tracking-[0.25em] text-white/25">
        foto em breve
      </div>
    </div>
  );
}
