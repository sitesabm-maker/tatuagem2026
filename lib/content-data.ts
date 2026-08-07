export type Testimonial = {
  id: string;
  quote: string;
  author: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t01",
    quote:
      "Já fiz minha tatuagem com ele e simplesmente amei o resultado! O trabalho ficou exatamente como eu pedi, com muito capricho e atenção aos detalhes. O ambiente é super agradável, limpo e transmite confiança. Além disso, o atendimento foi excelente, me deixou muito à vontade do começo ao fim. Com certeza voltarei e recomendo de olhos fechados.",
    author: "Vanessa",
  },
  {
    id: "t02",
    quote:
      "Primeira tatuagem que fiz e super tranquilo lá no Studio, trabalho perfeito. Super recomendo, meu esposo já fez 4 tatuagens lá. Super confiável.",
    author: "Alessandra Regis",
  },
  {
    id: "t03",
    quote:
      "Já fiz 4 tatuagens nesse Studio e simplesmente amei. As artes são maravilhosas e o tatuador é muito atencioso.",
    author: "Bianca Schiavino Alves",
  },
  {
    id: "t04",
    quote:
      "O Alan é fera demais. A minha tattoo ficou exatamente como eu queria. Além da qualidade do seu trabalho, quero destacar o seu pós tattoo; ele está sempre à disposição pra tirar qualquer dúvida e orientar quanto aos cuidados. Parabéns. Recomendo demais!",
    author: "Irwing Jesus Lima",
  },
];

export const RATING = {
  score: "4,9",
  outOf: "5",
  count: 161,
};

export type Specialty = {
  id: string;
  label: string;
};

export const SPECIALTIES: Specialty[] = [
  { id: "s01", label: "Black & Grey Realism" },
  { id: "s02", label: "Tatuagens Realistas" },
  { id: "s03", label: "Traços Finos" },
  { id: "s04", label: "Pontilhismo" },
  { id: "s05", label: "Tatuagens Abstratas" },
  { id: "s06", label: "Tatuagens Femininas" },
  { id: "s07", label: "Tatuagens Masculinas" },
  { id: "s08", label: "Tatuagens para Braços" },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Conversa",
    description: "Entendemos sua ideia, referência e objetivo.",
  },
  {
    number: "02",
    title: "Projeto",
    description: "A ideia é transformada em uma composição personalizada.",
  },
  {
    number: "03",
    title: "Tatuagem",
    description:
      "Precisão, técnica e atenção aos detalhes durante todo o processo.",
  },
  {
    number: "04",
    title: "Resultado",
    description: "Uma obra criada para fazer parte da sua história.",
  },
];
