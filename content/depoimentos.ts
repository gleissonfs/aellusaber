/**
 * TODO(demo): depoimentos fictícios para demonstração do layout. Substituir
 * por depoimentos reais, com autorização de uso e identificação.
 */
export type Depoimento = {
  nome: string;
  contexto: string;
  texto: string;
};

export const depoimentos: Depoimento[] = [
  {
    nome: "Ana P.",
    contexto: "Psicóloga clínica · Turma 2025",
    texto:
      "A formação mudou a forma como eu conduzo meus atendimentos. Saí com um raciocínio clínico mais claro e com a sensação de não estar sozinha na prática.",
  },
  {
    nome: "Bruno M.",
    contexto: "Psicólogo · Avaliação Psicológica",
    texto:
      "As discussões de caso e a supervisão fizeram toda a diferença. É raro encontrar um curso que una tanto rigor técnico e acolhimento.",
  },
  {
    nome: "Carla S.",
    contexto: "Psicóloga infantojuvenil · Turma 2024",
    texto:
      "Aprendi a sustentar dúvidas e a construir hipóteses com mais segurança. Hoje me sinto muito mais preparada para os desafios da clínica.",
  },
];
