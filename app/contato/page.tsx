import type { Metadata } from "next";

import { Accordion } from "@/components/Accordion";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import {
  Clock,
  Mail,
  MapPin,
  WhatsAppIcon,
} from "@/components/icons";
import { cursos } from "@/content/cursos";
import { faqContato } from "@/content/faq";
import { site } from "@/content/site";
import { faqJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a coordenação da Aellu pelo WhatsApp ou e-mail. Tire dúvidas sobre os cursos, turmas e condições de matrícula.",
  alternates: { canonical: "/contato/" },
};

const whatsappHref = whatsappLink(
  site.whatsapp.defaultMessage,
  site.whatsapp.number,
);

const canais = [
  {
    icon: WhatsAppIcon,
    title: "WhatsApp",
    text: "O canal mais rápido para tirar dúvidas e falar com a coordenação.",
    href: whatsappHref,
    label: site.whatsapp.display,
    external: true,
  },
  {
    icon: Mail,
    title: "E-mail",
    text: "Para assuntos administrativos, documentos e parcerias.",
    href: `mailto:${site.email}`,
    label: site.email,
    external: false,
  },
  {
    icon: Clock,
    title: "Horário de atendimento",
    text: site.hours,
    href: null,
    label: null,
    external: false,
  },
  {
    icon: MapPin,
    title: "Endereço",
    text: `${site.address.street}, ${site.address.city} — ${site.address.state}`,
    href: null,
    label: null,
    external: false,
  },
];

export default function ContatoPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-plum-900/10">
        <div
          className="pointer-events-none absolute -right-40 -top-44 h-[30rem] w-[30rem] rounded-full bg-terracotta-200/35 blur-3xl"
          aria-hidden
        />
        <div className="container-page relative py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl animate-fade-up">
            <p className="eyebrow">Contato</p>
            <h1 className="mt-4 text-[2.6rem] leading-[1.05] sm:text-5xl lg:text-[3.5rem]">
              Vamos conversar sobre o próximo{" "}
              <span className="italic text-terracotta-600">passo</span>?
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Conte o que você busca e a coordenação ajuda a encontrar a
              formação certa para o seu momento. Atendimento humano, sem
              compromisso.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="space-y-4">
            {canais.map(({ icon: Icon, title, text, href, label, external }) => {
              const content = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-plum-900/5 text-plum-800">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-lg">{title}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {text}
                    </p>
                    {label && href ? (
                      <span className="mt-2 inline-block text-sm font-semibold text-terracotta-700">
                        {label}
                      </span>
                    ) : null}
                  </div>
                </>
              );

              return href ? (
                <a
                  key={title}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="flex gap-4 rounded-[1.35rem] border border-plum-900/10 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-card"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={title}
                  className="flex gap-4 rounded-[1.35rem] border border-plum-900/10 bg-white p-5"
                >
                  {content}
                </div>
              );
            })}

            <div className="rounded-[1.35rem] bg-plum-950 p-6 text-sand-50">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-terracotta-300">
                Prefere conversar?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-sand-200/75">
                Sem formulário, sem burocracia. Chame a coordenação no WhatsApp e
                receba orientação sobre o curso que combina com você.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0f7a40] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0b6333]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Abrir conversa
              </a>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-plum-900/10 bg-white p-6 shadow-[0_24px_70px_-50px_rgba(36,21,48,0.5)] sm:p-8">
            <h2 className="text-2xl">Envie uma mensagem</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Preencha os campos e continue a conversa no WhatsApp com uma
              mensagem pronta.
            </p>
            <div className="mt-6">
              <ContactForm
                courses={cursos.map((curso) => ({
                  slug: curso.slug,
                  titulo: curso.titulo,
                }))}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-plum-900/10 bg-sand-100/60 py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title="Antes de enviar a sua mensagem."
            description="Reunimos algumas respostas rápidas sobre atendimento e próximos passos."
          />
          <Accordion items={faqContato} />
        </div>
        <JsonLd data={faqJsonLd(faqContato)} />
      </section>
    </>
  );
}
