import type { Metadata } from "next";

import { ButtonLink } from "@/components/ButtonLink";
import { FacultyCard } from "@/components/FacultyCard";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ArrowRight,
  BookOpen,
  Check,
  HeartHandshake,
  Quote,
  Shield,
  Sparkles,
  Users,
  WhatsAppIcon,
} from "@/components/icons";
import { professores } from "@/content/professores";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a Aellu: uma escola de formação continuada para psicólogos, feita por quem vive a clínica e acredita no aprendizado ao longo da vida.",
  alternates: { canonical: "/sobre/" },
};

const valores = [
  {
    icon: HeartHandshake,
    title: "Cuidado com o tempo de cada um",
    text: "Respeitamos trajetórias, contextos e ritmos. A formação não precisa ser uma corrida.",
  },
  {
    icon: BookOpen,
    title: "Rigor sem rigidez",
    text: "Evidência científica e pensamento crítico, sem perder a sensibilidade para o que é humano.",
  },
  {
    icon: Shield,
    title: "Ética em primeiro lugar",
    text: "Discutimos limites, sigilo, poder e responsabilidade em cada decisão clínica.",
  },
];

const jeito = [
  {
    icon: Users,
    title: "Aprender em comunidade",
    text: "Turmas pequenas, encontros ao vivo e uma rede de colegas que continua depois do curso.",
  },
  {
    icon: Sparkles,
    title: "Teoria que vira prática",
    text: "Estudos de caso, exercícios e supervisão para transformar conceitos em repertório clínico.",
  },
  {
    icon: Check,
    title: "Acompanhamento próximo",
    text: "Coordenação acessível e docentes presentes, do primeiro encontro à devolutiva final.",
  },
];

const whatsappHref = whatsappLink(
  site.whatsapp.defaultMessage,
  site.whatsapp.number,
);

export default function SobrePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-plum-900/10">
        <div
          className="pointer-events-none absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-terracotta-200/40 blur-3xl"
          aria-hidden
        />
        <div className="container-page relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
          <div className="animate-fade-up">
            <p className="eyebrow">{site.brand}</p>
            <h1 className="mt-4 max-w-2xl text-[2.6rem] leading-[1.05] sm:text-5xl lg:text-[3.5rem]">
              Uma escola feita para quem{" "}
              <span className="italic text-terracotta-600">cuida</span>.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Nascemos do encontro entre a prática clínica e a paixão por
              ensinar. A Aellu existe para acompanhar psicólogos que
              querem continuar aprendendo — com profundidade, ética e tempo
              para pensar.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/cursos">
                Conhecer os cursos
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href={whatsappHref} variant="secondary">
                <WhatsAppIcon className="h-4 w-4" />
                Falar com a coordenação
              </ButtonLink>
            </div>
          </div>

          <div className="animate-fade-up-slow relative mx-auto w-full max-w-md">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800 px-8 pb-16 pt-8 text-sand-50 shadow-soft">
              <div
                className="bg-grid-light absolute inset-0 opacity-35"
                aria-hidden
              />
              <div className="relative">
                <Quote className="h-8 w-8 text-terracotta-400" />
                <p className="mt-4 font-display text-2xl leading-snug">
                  “Ensinar psicologia é criar condições para que o outro pense
                  com mais liberdade e responsabilidade.”
                </p>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-sand-200/60">
                  Manifesto Aellu
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-plum-900/10 bg-sand-50 px-5 py-4 shadow-card">
              <p className="font-display text-2xl text-plum-950">2026</p>
              <p className="mt-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted">
                início da nossa história
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Nossa história"
            title="Começamos com uma pergunta simples."
            description="Como formar psicólogos mais seguros sem perder o que torna a clínica humana?"
          />
          <div className="prose-aellu max-w-2xl space-y-4 text-base">
            <p>
              A Aellu nasceu da experiência de professores que passavam
              os dias entre consultório, supervisão e sala de aula. De um lado,
              a sensação de que muita formação teórica ficava distante da
              realidade dos atendimentos. Do outro, a vontade de criar um
              espaço em que teoria e prática caminhassem juntas.
            </p>
            <p>
              Escolhemos começar pequeno: turmas reduzidas, encontros ao vivo e
              uma coordenação próxima. Em vez de um catálogo enorme, preferimos
              cuidar de cada percurso com atenção. O nome Aellu carrega
              essa ideia: conhecimento que se constrói junto, com escuta e
              presença.
            </p>
            <p>
              Hoje, oferecemos formações em Terapia
              Cognitivo-Comportamental e Avaliação Psicológica. São dois
              caminhos distintos, mas com o mesmo compromisso: formar
              profissionais capazes de sustentar a complexidade da clínica com
              rigor, ética e cuidado.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Nossos valores"
            title="O que sustenta o nosso jeito de ensinar."
            description="Não são apenas palavras em um site. São critérios que usamos para escolher conteúdos, professores e formas de acompanhar cada turma."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {valores.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-[1.5rem] border border-plum-900/10 bg-white p-6 shadow-[0_18px_50px_-46px_rgba(36,21,48,0.5)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-plum-900/5 text-plum-800">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="Nosso jeito"
            title="Aprender junto, com os pés na clínica."
            description="Cada encontro é pensado para que você saia com algo aplicável — e com novas perguntas para levar para a prática."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {jeito.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-[1.35rem] border border-plum-900/10 bg-white p-5"
              >
                <Icon className="h-5 w-5 text-terracotta-600" />
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-plum-950 py-20 text-sand-50 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              tone="light"
              eyebrow="Quem está à frente"
              title="Uma coordenação presente e uma equipe que vive a clínica."
              description="Conheça alguns dos professores que constroem a Aellu com a gente."
            />
            <ButtonLink
              href="/professores"
              variant="light"
              className="shrink-0"
            >
              Ver todos os professores
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {professores.slice(0, 2).map((professor, index) => (
              <FacultyCard
                key={professor.slug}
                professor={professor}
                index={index}
                compact
                className="bg-sand-50 text-ink"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-terracotta-700 via-terracotta-600 to-plum-800 px-6 py-14 text-center sm:px-12 sm:py-16">
            <div
              className="bg-grid-light absolute inset-0 opacity-30"
              aria-hidden
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl text-sand-50 sm:text-4xl">
                Quer conhecer a Aellu por dentro?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-sand-100/80">
                Converse com a coordenação, tire dúvidas e descubra qual
                formação faz sentido para o seu momento.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href={whatsappHref} variant="light">
                  <WhatsAppIcon className="h-4 w-4" />
                  Falar no WhatsApp
                </ButtonLink>
                <ButtonLink href="/cursos" variant="ghost" className="text-sand-50 hover:bg-sand-50/10">
                  Ver cursos
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
