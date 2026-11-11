/**
 * Configurações centrais do site.
 *
 * TODO(demo): substituir todos os dados marcados como placeholder antes da
 * publicação oficial. Consulte o checklist no README.md.
 */
export const site = {
  /** Nome curto, usado em prosa e títulos de página. */
  name: "Aellu",
  /** Assinatura da marca, presente no logotipo. */
  tagline: "Saúde e Saber",
  /** Nome completo da marca, para contextos institucionais. */
  brand: "Aellu — Saúde e Saber",
  legalName: "Aellu Saúde e Saber Educação e Desenvolvimento Humano Ltda.",
  shortDescription:
    "Formação continuada e especialização para psicólogos, com aulas online ao vivo e corpo docente em atuação.",
  description:
    "A Aellu é uma escola de formação continuada para psicólogos. Cursos de especialização com aulas online ao vivo, corpo docente em atuação, prática supervisionada e certificado incluso.",
  url: "https://aellusaber.com.br",
  locale: "pt_BR",
  language: "pt-BR",
  /**
   * TODO(demo): confirmar se o número é celular. O formato atual
   * (55 + 37 + 3215-0139) é de telefone fixo. Se for celular, incluir o 9:
   * 5537932150139.
   */
  whatsapp: {
    number: "553732150139",
    display: "(37) 3215-0139",
    defaultMessage:
      "Olá! Vim pelo site da Aellu e gostaria de saber mais sobre os cursos.",
  },
  /** TODO(demo): confirmar e-mail oficial. */
  email: "contato@aellusaber.com.br",
  /** TODO(demo): substituir pelo endereço real. */
  address: {
    street: "Rua das Acácias, 123 — Centro",
    city: "Belo Horizonte",
    state: "MG",
    zip: "30000-000",
    country: "BR",
  },
  /** TODO(demo): substituir pelo CNPJ real antes da publicação. */
  cnpj: "00.000.000/0001-00",
  hours: "Segunda a sexta, das 9h às 18h",
  /** TODO(demo): substituir pelos perfis oficiais. */
  social: {
    instagram: "https://www.instagram.com/aellusaber",
    linkedin: "https://www.linkedin.com/company/aellusaber",
    youtube: "https://www.youtube.com/@aellusaber",
  },
  /**
   * Enquanto `true`, o site é marcado como noindex e o rodapé exibe o aviso
   * de conteúdo demonstrativo. Alterar para `false` apenas na publicação.
   */
  demo: true,
} as const;

export const nav = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Cursos", href: "/cursos" },
  { label: "Professores", href: "/professores" },
  { label: "Contato", href: "/contato" },
] as const;
