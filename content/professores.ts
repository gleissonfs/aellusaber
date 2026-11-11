/**
 * TODO(demo): todos os professores, titulações e registros abaixo são
 * fictícios e servem apenas para demonstrar o layout.
 */
export type Professor = {
  slug: string;
  nome: string;
  titulacao: string;
  crp: string;
  areas: string[];
  miniBio: string;
  bio: string;
};

export const professores: Professor[] = [
  {
    slug: "marina-alves",
    nome: "Marina Alves",
    titulacao: "Dra. em Psicologia Clínica",
    crp: "CRP 00/00000",
    areas: ["Terapia Cognitivo-Comportamental", "Ansiedade", "Depressão"],
    miniBio:
      "Psicóloga clínica com mais de 15 anos de atendimento e supervisão em TCC.",
    bio: "Marina Alves é psicóloga clínica e professora de pós-graduação. Atua no atendimento de adultos com transtornos de ansiedade e humor, além de supervisionar profissionais em formação. Sua prática é marcada pela articulação entre evidência científica e cuidado humano.",
  },
  {
    slug: "rafael-costa",
    nome: "Rafael Costa",
    titulacao: "Dr. em Avaliação Psicológica",
    crp: "CRP 00/00000",
    areas: ["Avaliação Psicológica", "Neuropsicologia", "Pesquisa"],
    miniBio:
      "Pesquisador e supervisor em avaliação psicológica e neuropsicologia clínica.",
    bio: "Rafael Costa dedica-se à avaliação psicológica em contextos clínicos e institucionais. Coordena grupos de estudo sobre instrumentos, interpretação integrada de dados e elaboração de documentos, com foco na qualidade técnica e na devolutiva ética.",
  },
  {
    slug: "camila-nogueira",
    nome: "Camila Nogueira",
    titulacao: "Ma. em Psicologia do Desenvolvimento",
    crp: "CRP 00/00000",
    areas: ["Infância e adolescência", "Parentalidade", "TCC"],
    miniBio:
      "Especialista em clínica infantojuvenil e orientação de famílias e cuidadores.",
    bio: "Camila Nogueira atua com crianças, adolescentes e famílias. Seu trabalho integra intervenções baseadas em evidências e acolhimento dos contextos de vida de cada pessoa, com atenção especial ao vínculo terapêutico e à orientação parental.",
  },
  {
    slug: "henrique-martins",
    nome: "Henrique Martins",
    titulacao: "Dr. em Saúde Coletiva",
    crp: "CRP 00/00000",
    areas: ["Saúde mental", "Ética", "Metodologia"],
    miniBio:
      "Professor e pesquisador em saúde mental, ética profissional e metodologia.",
    bio: "Henrique Martins pesquisa políticas de saúde mental e práticas de cuidado em rede. Na docência, trabalha metodologia científica, ética profissional e a construção de projetos clínicos socialmente situados.",
  },
];

export function getProfessor(slug: string): Professor | undefined {
  return professores.find((professor) => professor.slug === slug);
}
