/**
 * TODO(demo): os dois cursos abaixo são exemplos completos para demonstração.
 * Substitua títulos, cargas horárias, módulos, investimento e certificação
 * pelos dados oficiais antes da publicação.
 */
export type Modulo = {
  titulo: string;
  topicos: string[];
};

export type CursoFaq = {
  pergunta: string;
  resposta: string;
};

export type Accent = "plum" | "terracotta" | "sage";

export type Curso = {
  slug: string;
  titulo: string;
  area: string;
  modalidade: string;
  cargaHoraria: string;
  duracao: string;
  proximaTurma: string;
  dataInicioISO: string;
  publicoAlvo: string;
  resumo: string;
  descricao: string[];
  modulos: Modulo[];
  professores: string[];
  investimento: string;
  certificacao: string;
  faq: CursoFaq[];
  destaque: boolean;
  accent: Accent;
  icon: "brain" | "clipboard";
};

export const cursos: Curso[] = [
  {
    slug: "especializacao-em-terapia-cognitivo-comportamental",
    titulo: "Especialização em Terapia Cognitivo-Comportamental",
    area: "Terapia Cognitivo-Comportamental",
    modalidade: "Online ao vivo",
    cargaHoraria: "360 horas",
    duracao: "18 meses",
    proximaTurma: "Março de 2027",
    dataInicioISO: "2027-03-01",
    publicoAlvo:
      "Psicólogos(as) e estudantes de Psicologia a partir do penúltimo ano que desejam aprofundar a prática clínica com base na TCC.",
    resumo:
      "Uma formação completa em TCC, da formulação de caso às intervenções, com supervisão e prática desde o primeiro módulo.",
    descricao: [
      "A especialização em Terapia Cognitivo-Comportamental da Aellu foi desenhada para quem quer ir além da técnica: construir um raciocínio clínico sólido, formular casos com precisão e conduzir intervenções éticas e baseadas em evidências.",
      "Ao longo de 18 meses, você articula fundamentos teóricos, treino de habilidades e supervisão de casos. As aulas são online ao vivo, com espaço para discussão, estudos de caso e troca entre profissionais que já atuam na clínica.",
    ],
    modulos: [
      {
        titulo: "Fundamentos da TCC",
        topicos: [
          "História e modelos teóricos",
          "Modelo cognitivo e evidências",
          "Princípios da prática baseada em evidências",
        ],
      },
      {
        titulo: "Formulação de caso e aliança terapêutica",
        topicos: [
          "Mapas cognitivos e conceitualização",
          "Objetivos terapêuticos",
          "Construção e manutenção do vínculo",
        ],
      },
      {
        titulo: "Técnicas cognitivas e comportamentais",
        topicos: [
          "Reestruturação cognitiva",
          "Exposição e ativação comportamental",
          "Treino de habilidades sociais e regulação emocional",
        ],
      },
      {
        titulo: "Transtornos de ansiedade",
        topicos: [
          "Avaliação e diagnóstico diferencial",
          "Protocolos de exposição",
          "Manejo de esquiva e segurança",
        ],
      },
      {
        titulo: "Depressão e transtornos do humor",
        topicos: [
          "Ativação comportamental",
          "Trabalho com crenças centrais",
          "Prevenção de recaídas",
        ],
      },
      {
        titulo: "Prática supervisionada e ética",
        topicos: [
          "Discussão de casos reais",
          "Documentação clínica",
          "Limites e cuidados éticos",
        ],
      },
    ],
    professores: ["marina-alves", "henrique-martins"],
    investimento:
      "Consulte condições, bolsas e formas de pagamento com a coordenação.",
    certificacao:
      "Certificado de curso de especialização, conforme a carga horária cumprida e as normas institucionais.",
    faq: [
      {
        pergunta: "O curso é reconhecido?",
        resposta:
          "A Aellu emite certificado de curso de especialização. Antes de se inscrever, converse com a coordenação para conhecer a situação regulatória vigente e as exigências do seu conselho profissional.",
      },
      {
        pergunta: "As aulas são ao vivo?",
        resposta:
          "Sim. Os encontros acontecem online ao vivo, com espaço para perguntas, discussão de casos e atividades em grupo. As gravações ficam disponíveis por tempo limitado para quem não puder acompanhar.",
      },
      {
        pergunta: "Preciso ter CRP ativo?",
        resposta:
          "O curso é voltado a psicólogos(as) formados(as) e a estudantes a partir do penúltimo ano. Estudantes recebem certificado de participação conforme as regras institucionais.",
      },
      {
        pergunta: "Como funciona a inscrição?",
        resposta:
          "O primeiro passo é uma conversa com a coordenação pelo WhatsApp. Depois, você recebe o edital, o contrato e as orientações para efetivar a matrícula.",
      },
    ],
    destaque: true,
    accent: "plum",
    icon: "brain",
  },
  {
    slug: "avaliacao-psicologica-no-contexto-clinico",
    titulo: "Avaliação Psicológica no Contexto Clínico",
    area: "Avaliação Psicológica",
    modalidade: "Online ao vivo",
    cargaHoraria: "180 horas",
    duracao: "9 meses",
    proximaTurma: "Abril de 2027",
    dataInicioISO: "2027-04-01",
    publicoAlvo:
      "Psicólogos(as) que atuam ou desejam atuar com avaliação psicológica e precisam aprimorar a escolha, a aplicação e a interpretação de instrumentos.",
    resumo:
      "Do raciocínio avaliativo à devolutiva: um percurso prático para conduzir avaliações psicológicas com rigor e cuidado.",
    descricao: [
      "Avaliar é mais do que aplicar testes. Este curso propõe uma formação ampla sobre o processo de avaliação psicológica: compreender a demanda, escolher instrumentos adequados, integrar dados e comunicar resultados com clareza e responsabilidade.",
      "Com encontros online ao vivo e estudos de caso, você desenvolve um raciocínio avaliativo consistente, aprende a lidar com limites e incertezas e aprimora a elaboração de documentos e devolutivas.",
    ],
    modulos: [
      {
        titulo: "Fundamentos da avaliação psicológica",
        topicos: [
          "Ética e resolução profissional",
          "Raciocínio avaliativo",
          "Diferenças entre avaliar, testar e diagnosticar",
        ],
      },
      {
        titulo: "Entrevista clínica e anamnese",
        topicos: [
          "Construção da demanda",
          "Entrevistas estruturadas e semiestruturadas",
          "Levantamento de hipóteses",
        ],
      },
      {
        titulo: "Escolha e aplicação de instrumentos",
        topicos: [
          "Critérios psicométricos",
          "Adequação ao contexto e à população",
          "Cuidados na aplicação",
        ],
      },
      {
        titulo: "Integração e interpretação de dados",
        topicos: [
          "Análise convergente e divergente",
          "Formulação de conclusões",
          "Limites dos instrumentos",
        ],
      },
      {
        titulo: "Documentos e devolutiva ética",
        topicos: [
          "Estrutura de laudos e pareceres",
          "Comunicação com o paciente e a família",
          "Sigilo e compartilhamento de informações",
        ],
      },
    ],
    professores: ["rafael-costa", "camila-nogueira"],
    investimento:
      "Consulte condições, bolsas e formas de pagamento com a coordenação.",
    certificacao:
      "Certificado de curso de formação continuada, conforme a carga horária cumprida e as normas institucionais.",
    faq: [
      {
        pergunta: "Preciso ter experiência com testes?",
        resposta:
          "Não é obrigatório, mas o curso aproveita melhor quem já teve contato com avaliação ou atua na clínica. Os fundamentos são retomados ao longo do percurso.",
      },
      {
        pergunta: "Quais instrumentos serão abordados?",
        resposta:
          "O curso trabalha critérios de escolha e interpretação, com exemplos de diferentes instrumentos. A lista detalhada é apresentada no edital e pode variar a cada turma.",
      },
      {
        pergunta: "As aulas ficam gravadas?",
        resposta:
          "Sim. As gravações ficam disponíveis por tempo limitado, mas a participação ao vivo é recomendada por causa das discussões de caso e das atividades práticas.",
      },
      {
        pergunta: "Como funciona a inscrição?",
        resposta:
          "Fale com a coordenação pelo WhatsApp para receber o edital, tirar dúvidas e conhecer as condições de matrícula.",
      },
    ],
    destaque: true,
    accent: "terracotta",
    icon: "clipboard",
  },
];

export function getCurso(slug: string): Curso | undefined {
  return cursos.find((curso) => curso.slug === slug);
}
