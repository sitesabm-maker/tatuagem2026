import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { Button } from "@/components/ui/Button";
import { LINKS } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-void py-32 sm:py-44">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(13,31,56,0.35),_transparent_65%)]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-10">
        <Eyebrow align="center">Vamos criar</Eyebrow>

        <RevealText
          as="h2"
          text="Pronto para transformar sua ideia em arte?"
          className="mx-auto mt-8 justify-center font-display text-4xl leading-[1.05] text-bone sm:text-6xl lg:text-7xl"
        />

        <p className="mx-auto mt-8 max-w-lg font-sans text-sm leading-relaxed text-mist sm:text-base">
          Conte sua ideia, envie suas referências e solicite seu orçamento.
        </p>

        <div className="mt-12">
          <Button href={LINKS.whatsapp} className="px-10 py-5 text-xs" icon>
            Solicitar orçamento
          </Button>
        </div>
      </div>
    </section>
  );
}
