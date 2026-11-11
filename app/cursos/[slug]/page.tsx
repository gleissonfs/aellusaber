import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Accordion } from "@/components/Accordion";
import { ButtonLink } from "@/components/ButtonLink";
import { FacultyCard } from "@/components/FacultyCard";
import { JsonLd } from "@/components/JsonLd";
import { ModuleAccordion } from "@/components/ModuleAccordion";
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  Clock,
  Video,
  WhatsAppIcon,
} from "@/components/icons";
import { cursos, getCurso, type Curso } from "@/content/cursos";
import { getProfessor, type Professor } from "@/content/professores";
import { site } from "@/content/site";
import { courseJsonLd, faqJsonLd } from "@/lib/seo";
import { canonical, whatsappLink } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cursos.map((curso) => ({ slug: curso.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const curso = getCurso(slug);

  if (!curso) {
    return { title: "Curso não encontrado" };
  }

  return {
    title: curso.titulo,
    description: curso.resumo,
    alternates: { canonical: canonical(`/cursos/${curso.slug}`) },
    openGraph: {
      type: "article",
      title: curso.titulo,
      description: curso.resumo,
      url: `${site.url}/cursos/${curso.slug}/`,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: curso.titulo,
        },
      ],
    },
  };
}

function professoresDoCurso(curso: Curso): Professor[] {
  return curso.professores
    .map((slug) => getProfessor(slug))
    .filter((professor): professor is Professor => Boolean(professor));
}

export default async function CursoPage({ params }: PageProps) {
  const { slug } = await params;
  const curso = getCurso(slug);

  if (!curso) notFound();

  const docentes = professoresDoCurso(curso);
  const whatsappHref = whatsappLink(
    `Olá! Gostaria de saber mais sobre o curso "${curso.titulo}".`,
    site.whatsapp.number,
  );

  return (
    <>
      <section className="relative overflow-hidden border-b border-plum-900/10">
        <div
          className="pointer-events-none absolute -right-40 -top-44 h-[32rem] w-[32rem] rounded-full bg-terracotta-200/30 blur-3xl"
          aria-hidden
        />
        <div className="container-page relative py-10 sm:py-16">
          <nav
            aria-label="Você está aqui"
            className="flex flex-wrap items-center gap-1.5 text-xs text-muted"
          >
            <Link href="/" className="transition hover:text-plum-900">
              Início
            </Link>
            <span aria-hidden>/</span>
            <Link href="/cursos" className="transition hover:text-plum-900">
              Cursos
            </Link>
            <span aria-hidden>/</span>
            <span className="text-plum-900">{curso.area}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="animate-fade-up">
              <span className="inline-flex rounded-full bg-plum-900/5 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-plum-800">
                {curso.area}
              </span>
              <h1 className="mt-4 max-w-2xl text-[2.35rem] leading-[1.06] sm:text-5xl">
                {curso.titulo}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {curso.resumo}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <dt className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    Carga
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-plum-950">
                    {curso.cargaHoraria}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    <Calendar className="h-3.5 w-3.5" />
                    Duração
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-plum-950">
                    {curso.duracao}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    <Video className="h-3.5 w-3.5" />
                    Formato
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-plum-950">
                    {curso.modalidade}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    <Calendar className="h-3.5 w-3.5" />
                    Turma
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-plum-950">
                    {curso.proximaTurma}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={whatsappHref} variant="whatsapp">
                  <WhatsAppIcon className="h-4 w-4" />
                  Quero saber mais
                </ButtonLink>
                <ButtonLink href="#programa" variant="secondary">
                  Ver o programa
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>

            <aside className="rounded-[1.75rem] border border-plum-900/10 bg-white p-6 shadow-[0_24px_70px_-48px_rgba(36,21,48,0.5)] sm:p-7 lg:sticky lg:top-28">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-terracotta-600">
                Próxima turma
              </p>
              <p className="mt-2 font-display text-2xl text-plum-950">
                {curso.proximaTurma}
              </p>
              <div className="mt-5 space-y-3 border-t border-plum-900/10 pt-5 text-sm">
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                  <span className="text-muted">
                    {curso.modalidade} · {curso.cargaHoraria}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                  <span className="text-muted">Turma reduzida e acompanhada</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                  <span className="text-muted">{curso.certificacao}</span>
                </div>
              </div>
              <div className="mt-6 rounded-xl bg-sand-100 p-4">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
                  Investimento
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-plum-900">
                  {curso.investimento}
                </p>
              </div>
              <ButtonLink
                href={whatsappHref}
                variant="whatsapp"
                className="mt-5 w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Falar sobre este curso
              </ButtonLink>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">Sobre o curso</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              Um percurso para pensar e fazer melhor.
            </h2>
            <div className="prose-aellu mt-6 text-base">
              {curso.descricao.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
          </div>

          <aside className="rounded-[1.5rem] border border-plum-900/10 bg-sand-100/70 p-6 sm:p-7">
            <p className="eyebrow">Para quem é</p>
            <p className="mt-3 text-base leading-relaxed text-plum-900/85">
              {curso.publicoAlvo}
            </p>
            <hr className="my-6 border-plum-900/10" />
            <p className="eyebrow">Certificação</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {curso.certificacao}
            </p>
          </aside>
        </div>
      </section>

      <section
        id="programa"
        className="scroll-mt-28 bg-sand-100/70 py-20 sm:py-28"
      >
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">Programa</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              O que você vai estudar.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              A grade é organizada em módulos que combinam fundamentação,
              discussão de casos e atividades práticas.
            </p>
            <ButtonLink href={whatsappHref} variant="secondary" className="mt-6">
              Pedir a grade completa
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
          <ModuleAccordion modulos={curso.modulos} />
        </div>
      </section>

      {docentes.length > 0 ? (
        <section className="py-20 sm:py-28">
          <div className="container-page">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">Corpo docente</p>
                <h2 className="mt-3 text-3xl sm:text-4xl">
                  Quem acompanha esta turma.
                </h2>
              </div>
              <ButtonLink
                href="/professores"
                variant="secondary"
                className="shrink-0"
              >
                Ver todos
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {docentes.map((professor, index) => (
                <FacultyCard
                  key={professor.slug}
                  professor={professor}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-plum-900/10 bg-white p-6">
              <Award className="h-6 w-6 text-terracotta-600" />
              <h3 className="mt-4 text-xl">Investimento</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {curso.investimento}
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f7a40] underline-offset-4 hover:underline"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Consultar condições
              </a>
            </div>
            <div className="rounded-[1.5rem] bg-plum-950 p-6 text-sand-50">
              <Check className="h-6 w-6 text-terracotta-300" />
              <h3 className="mt-4 text-xl text-sand-50">Certificação</h3>
              <p className="mt-2 text-sm leading-relaxed text-sand-200/75">
                {curso.certificacao}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-plum-900/10 bg-sand-100/60 py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              Perguntas sobre este curso.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Não encontrou o que procurava? Fale com a coordenação pelo
              WhatsApp.
            </p>
          </div>
          <Accordion items={curso.faq} />
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="rounded-[2rem] bg-gradient-to-br from-terracotta-700 via-terracotta-600 to-plum-800 px-6 py-12 text-center text-sand-50 sm:px-12 sm:py-14">
            <h2 className="text-3xl text-sand-50 sm:text-4xl">
              Pronto para dar o próximo passo?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-sand-100/80 sm:text-base">
              Fale com a coordenação, tire dúvidas sobre o curso e conheça as
              condições da próxima turma.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={whatsappHref} variant="light">
                <WhatsAppIcon className="h-4 w-4" />
                Falar no WhatsApp
              </ButtonLink>
              <ButtonLink
                href="/cursos"
                variant="ghost"
                className="text-sand-50 hover:bg-sand-50/10"
              >
                Ver outros cursos
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={courseJsonLd(curso)} />
      <JsonLd data={faqJsonLd(curso.faq)} />
    </>
  );
}
