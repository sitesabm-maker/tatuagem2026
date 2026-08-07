import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

export function BeforeAfter() {
  return (
    <section id="resultados" className="relative bg-void py-28 sm:py-36">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Referência e Resultado</Eyebrow>
            <RevealText
              as="h2"
              text="Da referência ao resultado"
              className="mt-6 max-w-xl font-display text-4xl leading-[1.06] text-bone sm:text-5xl lg:text-6xl"
            />
          </div>
          <p className="max-w-xs font-sans text-sm text-mist">
            Arraste o divisor para comparar a referência inicial com a
            tatuagem finalizada.
          </p>
        </div>

        <div className="mt-14 sm:mt-16">
          <BeforeAfterSlider
            beforeSrc={null}
            afterSrc="/images/gallery/lion-chest.jpg"
            beforeAlt="Referência utilizada como ponto de partida do projeto"
            afterAlt="Tatuagem Black & Grey Realism finalizada — leão no peito"
            beforeLabel="Referência"
            afterLabel="Resultado"
          />
        </div>
      </div>
    </section>
  );
}
