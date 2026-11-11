export type FaqItem = {
  pergunta: string;
  resposta: string;
};

export const faqGeral: FaqItem[] = [
  {
    pergunta: "Para quem são os cursos da Aellu?",
    resposta:
      "Os cursos são voltados a psicólogos(as) que desejam aprofundar a prática clínica e a estudantes de Psicologia a partir do penúltimo ano, conforme os requisitos de cada formação.",
  },
  {
    pergunta: "As aulas são online ou presenciais?",
    resposta:
      "As turmas atuais são online ao vivo, com encontros síncronos, discussão de casos e atividades em grupo. As gravações ficam disponíveis por tempo limitado.",
  },
  {
    pergunta: "Como faço minha inscrição?",
    resposta:
      "A inscrição começa com uma conversa pelo WhatsApp. A coordenação apresenta o edital, as condições de pagamento e os documentos necessários para a matrícula.",
  },
  {
    pergunta: "Há bolsas ou condições especiais?",
    resposta:
      "A Aellu pode oferecer condições especiais para determinadas turmas. Fale com a coordenação para conhecer as opções disponíveis no momento.",
  },
  {
    pergunta: "O certificado é válido?",
    resposta:
      "Os cursos emitem certificado institucional conforme a carga horária e as normas de cada formação. Antes de se inscrever, confirme com a coordenação os detalhes e a situação regulatória aplicável.",
  },
];

export const faqContato: FaqItem[] = [
  {
    pergunta: "Qual é o melhor canal para falar com a Aellu?",
    resposta:
      "O WhatsApp é o canal mais rápido. Você também pode enviar um e-mail; respondemos em horário comercial, de segunda a sexta.",
  },
  {
    pergunta: "Quanto tempo leva para receber uma resposta?",
    resposta:
      "Buscamos responder em até um dia útil. Em períodos de inscrição, o volume de mensagens pode aumentar.",
  },
  {
    pergunta: "Posso visitar a escola?",
    resposta:
      "Nosso atendimento é principalmente online. Se precisar de um encontro presencial, fale com a coordenação para verificar a disponibilidade.",
  },
];
