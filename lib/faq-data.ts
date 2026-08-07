export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Como funciona o atendimento?",
    answer:
      "O atendimento é feito exclusivamente com horário agendado. Você entra em contato pelo WhatsApp, conta sua ideia e alinhamos os próximos passos a partir daí.",
  },
  {
    question: "Preciso agendar com antecedência?",
    answer:
      "Sim. Não há atendimento por ordem de chegada — todos os horários são reservados previamente pelo WhatsApp.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "As formas de pagamento são combinadas diretamente durante o agendamento. Fale pelo WhatsApp para confirmar as opções disponíveis.",
  },
  {
    question: "Quanto tempo dura uma sessão?",
    answer:
      "O tempo varia de acordo com o tamanho, a complexidade e a região do corpo. Isso é definido já na conversa inicial, durante a avaliação da sua ideia.",
  },
  {
    question: "Como faço para agendar minha tatuagem?",
    answer:
      "Basta enviar uma mensagem pelo WhatsApp com sua ideia e referências. A partir disso, alinhamos os detalhes do projeto e o melhor horário.",
  },
];
