import type { Metadata } from "next";

import { Accordion } from "@/components/Accordion";
import { ButtonLink } from "@/components/ButtonLink";
import { CourseCard } from "@/components/CourseCard";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ArrowRight,
  Check,
  WhatsAppIcon,
} from "@/components/icons";
import { cursos } from "@/content/cursos";
import { faqGeral } from "@/content/faq";
import { site } from "@/content/site";
import { faqJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cursos",
  description:
    "Conheça os cursos de especialização e formação continuada da Aellu para psicólogos: Terapia Cognitivo-Comportamental e Avaliação Psicológica.",
  alternates: { canonical: "/cursos/" },
};

const passos = [
  {
    title: "Conversa inicial",
    text: "Você fala com a coordenação pelo WhatsApp, conta o seu momento e tira dúvidas sobre o curso.",
  },
  {
    title: "Edital e condições",
    text: "Recebe o edital, a grade completa, as condições de investimento e as datas da próxima turma.",
  },
  {
    title: "Matrícula",
    text: "Com tudo alinhado, você envia os documentos e garante a sua vaga na turma.",
  },
];

const whatsappHref = whatsappLink(
  site.whatsapp.defaultMessage,
  site.whatsapp.number,
);

export default function CursosPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-plum-900/10">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-plum-200/40 blur-3xl"
          aria-hidden
        />
        <div className="container-page relative py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow">Cursos</p>
            <h1 className="mt-4 text-[2.6rem] leading-[1.05] sm:text-5xl lg:text-[3.5rem]">
              Formações para aprofundar a sua{" "}
              <span className="italic text-terracotta-600">prática</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Dois percursos construídos para quem quer ir além da superfície:
              fundamentos sólidos, discussão de casos e um espaço real de
              troca com quem também vive a clínica.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappHref} variant="whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                Falar com a coordenação
              </ButtonLink>
              <ButtonLink href="#cursos" variant="secondary">
                Ver as formações
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section id="cursos" className="scroll-mt-28 py-16 sm:py-24">
        <div className="container-page">
          <h2 className="sr-only">Cursos disponíveis</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {cursos.map((curso) => (
              <CourseCard key={curso.slug} curso={curso} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Como funciona"
            title="Da primeira conversa à matrícula."
            description="O processo é simples e acompanhado de perto. Sem pressa e sem letras miúdas."
          />
          <ol className="space-y-4">
            {passos.map((passo, index) => (
              <li
                key={passo.title}
                className="flex gap-4 rounded-[1.35rem] border border-plum-900/10 bg-white p-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-plum-900 font-display text-sm font-semibold text-sand-50">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg">{passo.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {passo.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Dúvidas frequentes"
              title="Antes de escolher o seu curso."
              description="Reunimos as perguntas que mais chegam à coordenação. Se a sua não estiver aqui, é só chamar."
            />
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              {[
                "Atendimento humano pelo WhatsApp",
                "Informações claras sobre investimento",
                "Sem compromisso na primeira conversa",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-sage-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Accordion items={faqGeral} />
        </div>
        <JsonLd data={faqJsonLd(faqGeral)} />
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-page">
          <div className="rounded-[2rem] border border-plum-900/10 bg-white p-8 text-center shadow-[0_24px_70px_-50px_rgba(36,21,48,0.5)] sm:p-12">
            <p className="eyebrow">Ainda com dúvida?</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              A gente ajuda você a escolher.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Conte o seu momento profissional e o que você busca. A
              coordenação indica o caminho mais coerente com os seus objetivos.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={whatsappHref} variant="whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                Falar no WhatsApp
              </ButtonLink>
              <ButtonLink href="/contato" variant="secondary">
                Ir para contato
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
