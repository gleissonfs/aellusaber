import Link from "next/link";

import { Accordion } from "@/components/Accordion";
import { ButtonLink } from "@/components/ButtonLink";
import { CourseCard } from "@/components/CourseCard";
import { FacultyCard } from "@/components/FacultyCard";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  HeartHandshake,
  Quote,
  Sparkles,
  Users,
  Video,
  WhatsAppIcon,
} from "@/components/icons";
import { cursos } from "@/content/cursos";
import { depoimentos } from "@/content/depoimentos";
import { faqGeral } from "@/content/faq";
import { professores } from "@/content/professores";
import { site } from "@/content/site";
import { faqJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/utils";

const whatsappHref = whatsappLink(
  site.whatsapp.defaultMessage,
  site.whatsapp.number,
);

const diferenciais = [
  {
    icon: Users,
    title: "Corpo docente em atuação",
    text: "Aprenda com professores que vivem a clínica todos os dias e trazem casos reais para a sala de aula.",
  },
  {
    icon: Video,
    title: "Online, mas com presença",
    text: "Encontros ao vivo, câmeras abertas e espaço real para perguntas, supervisão e troca entre colegas.",
  },
  {
    icon: HeartHandshake,
    title: "Turmas pequenas",
    text: "Menos alunos por turma para que cada trajetória seja acompanhada de perto, com escuta e profundidade.",
  },
];

const metodo = [
  {
    title: "Base teórica sólida",
    text: "Fundamentos atualizados e leitura crítica da literatura para sustentar decisões clínicas.",
  },
  {
    title: "Prática desde o início",
    text: "Estudos de caso, exercícios e role-play para transformar teoria em repertório aplicável.",
  },
  {
    title: "Supervisão e troca",
    text: "Espaços protegidos para discutir dúvidas, revisar condutas e aprender com os pares.",
  },
  {
    title: "Comunidade que continua",
    text: "Vínculos que seguem depois do certificado, com grupos de estudo e encontros de atualização.",
  },
];

const destaques = [
  { icon: Video, label: "100% online ao vivo" },
  { icon: Users, label: "Turmas reduzidas" },
  { icon: BookOpen, label: "Corpo docente atuante" },
  { icon: Award, label: "Certificado incluso" },
];

export default function Home() {
  const cursosDestaque = cursos.filter((curso) => curso.destaque).slice(0, 2);

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full bg-terracotta-200/35 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-plum-200/40 blur-3xl"
          aria-hidden
        />

        <div className="container-page relative grid gap-14 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
          <div className="animate-fade-up">
            <p className="eyebrow">Formação continuada para psicólogos</p>
            <h1 className="mt-4 max-w-xl text-[2.7rem] leading-[1.02] sm:text-5xl lg:text-[3.65rem]">
              Sua prática clínica merece uma formação{" "}
              <span className="italic text-terracotta-600">à altura</span>.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Cursos de especialização com aulas online ao vivo, corpo docente
              em atuação e uma abordagem que conecta teoria, prática e ética.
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
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
              {["Turmas reduzidas", "Aulas ao vivo", "Certificado incluso"].map(
                (item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-sage-600" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="animate-fade-up-slow relative mx-auto w-full max-w-md lg:ml-auto">
            <div
              className="absolute -inset-8 rounded-full bg-terracotta-500/10 blur-3xl"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800 p-7 text-sand-50 shadow-soft sm:p-9">
              <div
                className="bg-grid-light absolute inset-0 opacity-40"
                aria-hidden
              />
              <div className="relative">
                <span className="inline-flex rounded-full border border-sand-50/20 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-sand-100/80">
                  Turmas 2027
                </span>
                <Quote className="mt-7 h-8 w-8 text-terracotta-400" />
                <p className="mt-3 font-display text-2xl leading-snug sm:text-[1.7rem]">
                  “Aprender psicologia é aprender a sustentar a complexidade do
                  outro.”
                </p>
                <div className="mt-8 grid grid-cols-3 gap-3 border-t border-sand-50/15 pt-6">
                  <div>
                    <p className="font-display text-2xl">2</p>
                    <p className="mt-1 text-[0.62rem] uppercase tracking-[0.12em] text-sand-200/60">
                      cursos
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl">100%</p>
                    <p className="mt-1 text-[0.62rem] uppercase tracking-[0.12em] text-sand-200/60">
                      online ao vivo
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl">18</p>
                    <p className="mt-1 text-[0.62rem] uppercase tracking-[0.12em] text-sand-200/60">
                      meses de imersão
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative mt-5 rounded-2xl border border-plum-900/10 bg-sand-50 p-4 shadow-card sm:absolute sm:-bottom-16 sm:-left-10 sm:mt-0">
              <div className="flex items-center gap-2 text-terracotta-600">
                <Calendar className="h-4 w-4" />
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em]">
                  Próxima turma
                </p>
              </div>
              <p className="mt-1 font-display text-lg text-plum-950">
                Março de 2027
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-plum-900/10 bg-sand-100/60">
        <div className="container-page grid grid-cols-2 gap-x-6 gap-y-5 py-8 sm:grid-cols-4">
          {destaques.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-plum-900/5 text-plum-800">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold leading-tight text-plum-900 sm:text-sm">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Por que a Aellu"
            title="Uma formação que conecta teoria, prática e cuidado."
            description="Acreditamos que aprender psicologia é um processo contínuo. Por isso, criamos espaços de estudo que respeitam o tempo de cada profissional e a complexidade de cada caso."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {diferenciais.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-[1.5rem] border border-plum-900/10 bg-white p-6 shadow-[0_18px_50px_-46px_rgba(36,21,48,0.5)] transition hover:-translate-y-1 hover:shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Cursos"
              title="Escolha o próximo passo da sua formação."
              description="Duas formações construídas para quem quer aprofundar a prática com rigor, sensibilidade e acompanhamento próximo."
            />
            <ButtonLink
              href="/cursos"
              variant="secondary"
              className="shrink-0"
            >
              Ver todos os cursos
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {cursosDestaque.map((curso) => (
              <CourseCard key={curso.slug} curso={curso} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-plum-950 py-20 text-sand-50 sm:py-28">
        <div
          className="bg-grid-light pointer-events-none absolute inset-0 opacity-30"
          aria-hidden
        />
        <div className="container-page relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              tone="light"
              eyebrow="Metodologia"
              title="Como a formação acontece"
              description="Um percurso que alterna fundamentação, experimentação e supervisão — para que o conhecimento chegue à sua clínica de forma viva."
            />
            <div className="mt-8 hidden items-center gap-3 rounded-2xl border border-sand-50/15 bg-sand-50/5 p-4 lg:flex">
              <Sparkles className="h-5 w-5 shrink-0 text-terracotta-300" />
              <p className="text-sm leading-relaxed text-sand-100/80">
                Encontros semanais, materiais de apoio e atividades entre as
                aulas.
              </p>
            </div>
          </div>

          <ol className="grid gap-5 sm:grid-cols-2">
            {metodo.map((step, index) => (
              <li
                key={step.title}
                className="rounded-[1.35rem] border border-sand-50/12 bg-sand-50/[0.06] p-5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta-500/20 font-display text-sm font-semibold text-terracotta-200">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg text-sand-50">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand-200/70">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Corpo docente"
              title="Quem ensina também vive a clínica."
              description="Professores com trajetórias distintas e um compromisso comum: formar profissionais mais seguros, críticos e humanos."
            />
            <ButtonLink
              href="/professores"
              variant="secondary"
              className="shrink-0"
            >
              Conhecer professores
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {professores.map((professor, index) => (
              <FacultyCard
                key={professor.slug}
                professor={professor}
                index={index}
                compact
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="Depoimentos"
            title="Histórias de quem estuda com a gente."
            description="A experiência de profissionais que escolheram continuar aprendendo."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {depoimentos.map((depoimento) => (
              <figure
                key={depoimento.nome}
                className="flex h-full flex-col rounded-[1.5rem] border border-plum-900/10 bg-white p-6 shadow-[0_18px_50px_-46px_rgba(36,21,48,0.5)]"
              >
                <Quote className="h-7 w-7 text-terracotta-400" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-plum-900/85">
                  “{depoimento.texto}”
                </blockquote>
                <figcaption className="mt-5 border-t border-plum-900/10 pt-4">
                  <p className="text-sm font-semibold text-plum-950">
                    {depoimento.nome}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {depoimento.contexto}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Dúvidas frequentes"
              title="Tudo o que você precisa saber antes de se inscrever."
              description="Se a sua dúvida não estiver aqui, fale com a coordenação. A gente responde com cuidado."
            />
            <ButtonLink
              href="/contato"
              variant="secondary"
              className="mt-6"
            >
              Falar com a coordenação
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
          <Accordion items={faqGeral} />
        </div>
        <JsonLd data={faqJsonLd(faqGeral)} />
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-terracotta-700 via-terracotta-600 to-plum-800 px-6 py-14 text-center sm:px-12 sm:py-16">
            <div
              className="bg-grid-light absolute inset-0 opacity-30"
              aria-hidden
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-sand-100/70">
                Próximo passo
              </p>
              <h2 className="mt-3 text-3xl text-sand-50 sm:text-4xl">
                Vamos conversar sobre a sua formação?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-sand-100/80">
                Conte o que você busca. A coordenação ajuda a encontrar o curso
                e o momento certos para a sua trajetória.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href={whatsappHref} variant="light">
                  <WhatsAppIcon className="h-4 w-4" />
                  Falar no WhatsApp
                </ButtonLink>
                <Link
                  href="/contato"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-sand-50/30 px-5 py-3 text-sm font-semibold text-sand-50 transition hover:bg-sand-50/10"
                >
                  Ver página de contato
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
