import type { Metadata } from "next";

import { ButtonLink } from "@/components/ButtonLink";
import { FacultyCard } from "@/components/FacultyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ArrowRight, WhatsAppIcon } from "@/components/icons";
import { professores } from "@/content/professores";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Professores",
  description:
    "Conheça o corpo docente da Aellu: psicólogos e pesquisadores com atuação clínica e experiência em formação de profissionais.",
  alternates: { canonical: "/professores/" },
};

const whatsappHref = whatsappLink(
  site.whatsapp.defaultMessage,
  site.whatsapp.number,
);

export default function ProfessoresPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-plum-900/10">
        <div
          className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-sage-200/40 blur-3xl"
          aria-hidden
        />
        <div className="container-page relative py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow">Corpo docente</p>
            <h1 className="mt-4 text-[2.6rem] leading-[1.05] sm:text-5xl lg:text-[3.5rem]">
              Quem ensina também vive a{" "}
              <span className="italic text-terracotta-600">clínica</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Nossos professores circulam entre consultório, supervisão,
              pesquisa e sala de aula. Essa travessia é o que torna o ensino
              mais concreto, crítico e próximo da sua realidade.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappHref} variant="whatsapp">
                <WhatsAppIcon className="h-4 w-4" />
                Falar com a coordenação
              </ButtonLink>
              <ButtonLink href="/cursos" variant="secondary">
                Conhecer os cursos
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page">
          <h2 className="sr-only">Professores da Aellu</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {professores.map((professor, index) => (
              <FacultyCard
                key={professor.slug}
                professor={professor}
                index={index}
                className="p-7"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-100/70 py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Nossa docência"
            title="Experiência clínica não se improvisa."
            description="Valorizamos professores que continuam atendendo, estudando e supervisionando. É essa circulação que mantém a aula viva e conectada aos desafios reais da profissão."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                title: "Atuação clínica",
                text: "Docentes que atendem e supervisionam, trazendo situações reais para a formação.",
              },
              {
                title: "Produção de conhecimento",
                text: "Pesquisa, escrita e participação em grupos de estudo como parte da prática docente.",
              },
              {
                title: "Compromisso ético",
                text: "Discussão constante de limites, sigilo e responsabilidade profissional.",
              },
              {
                title: "Presença na turma",
                text: "Acompanhamento próximo, com espaço para dúvidas e orientação individual.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.35rem] border border-plum-900/10 bg-white p-5"
              >
                <h3 className="text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <div className="rounded-[2rem] border border-plum-900/10 bg-white p-8 text-center shadow-[0_24px_70px_-50px_rgba(36,21,48,0.5)] sm:p-12">
            <p className="eyebrow">Quer estudar com essa equipe?</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">
              Conheça as formações abertas.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Turmas reduzidas, encontros ao vivo e acompanhamento próximo do
              início ao certificado.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/cursos">
                Ver cursos
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href={whatsappHref} variant="secondary">
                <WhatsAppIcon className="h-4 w-4" />
                Falar no WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
