import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { ADDRESS, LINKS } from "@/lib/constants";

const MAP_QUERY = encodeURIComponent(
  `${ADDRESS.line1}, ${ADDRESS.neighborhood}, ${ADDRESS.city}, ${ADDRESS.zip}`,
);
const MAP_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;

export function LocationSection() {
  return (
    <section id="localizacao" className="relative bg-void py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Onde Encontrar</Eyebrow>
            <RevealText
              as="h2"
              text="Onde encontrar"
              className="mt-6 font-display text-4xl text-bone sm:text-5xl lg:text-6xl"
            />

            <div className="mt-10 space-y-1 font-sans text-sm leading-relaxed text-mist sm:text-base">
              <p className="font-display text-xl text-bone">{ADDRESS.studio}</p>
              <p>{ADDRESS.line1}</p>
              <p>{ADDRESS.line2}</p>
              <p>{ADDRESS.neighborhood}</p>
              <p>{ADDRESS.city}</p>
              <p>{ADDRESS.zip}</p>
            </div>

            <p className="mt-8 border-l border-navy-light/60 pl-4 font-sans text-sm italic text-mist">
              Atendimento com horário agendado.
            </p>

            <div className="mt-10">
              <Button href={LINKS.maps} icon>
                Abrir no mapa
              </Button>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/[0.08] sm:aspect-[16/11]">
              <iframe
                title="Mapa — Studio Lan Tattoo"
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale invert-[0.92] contrast-[0.9]"
              />
              <div className="pointer-events-none absolute inset-0 border border-white/[0.08]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
