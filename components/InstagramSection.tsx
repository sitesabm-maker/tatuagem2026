import { AtSign } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { PlaceholderMedia } from "@/components/ui/PlaceholderMedia";
import { LINKS } from "@/lib/constants";

const FEED_SEEDS = ["ig-1", "ig-2", "ig-3", "ig-4", "ig-5", "ig-6"];

export function InstagramSection() {
  return (
    <section className="relative bg-charcoal py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Instagram</Eyebrow>
            <RevealText
              as="h2"
              text="Acompanhe o trabalho"
              className="mt-6 font-display text-4xl text-bone sm:text-5xl lg:text-6xl"
            />
            <p className="mt-4 font-sans text-sm text-mist sm:text-base">
              {LINKS.instagramHandle}
            </p>
          </div>
          <Button href={LINKS.instagram} icon>
            Ver Instagram
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-2 sm:mt-16 sm:gap-3 lg:grid-cols-6">
          {FEED_SEEDS.map((seed) => (
            <a
              key={seed}
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              className="group relative aspect-square overflow-hidden"
            >
              <PlaceholderMedia
                seed={seed}
                alt="Publicação recente do Instagram @allan_ferr"
                sizes="20vw"
                className="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-void/0 opacity-0 transition-all duration-300 group-hover:bg-void/60 group-hover:opacity-100">
                <AtSign size={20} strokeWidth={1.5} className="text-bone" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
