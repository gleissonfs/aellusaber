import Link from "next/link";

import { ButtonLink } from "@/components/ButtonLink";
import {
  ArrowRight,
  Brain,
  Clipboard,
  Clock,
  Video,
  WhatsAppIcon,
} from "@/components/icons";
import type { Curso } from "@/content/cursos";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/utils";

const accents = {
  plum: {
    cover: "from-plum-950 via-plum-800 to-plum-700",
    icon: "text-sand-200/35",
    badge: "bg-sand-50/15 text-sand-50 ring-sand-50/20",
  },
  terracotta: {
    cover: "from-terracotta-900 via-terracotta-700 to-terracotta-500",
    icon: "text-sand-50/30",
    badge: "bg-sand-50/15 text-sand-50 ring-sand-50/20",
  },
  sage: {
    cover: "from-sage-800 via-sage-600 to-sage-400",
    icon: "text-sand-50/30",
    badge: "bg-sand-50/15 text-sand-50 ring-sand-50/20",
  },
} as const;

const icons = {
  brain: Brain,
  clipboard: Clipboard,
} as const;

export function CourseCard({ curso }: { curso: Curso }) {
  const accent = accents[curso.accent];
  const CoverIcon = icons[curso.icon];
  const href = `/cursos/${curso.slug}`;
  const whatsappHref = whatsappLink(
    `Olá! Gostaria de saber mais sobre o curso "${curso.titulo}".`,
    site.whatsapp.number,
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-plum-900/10 bg-white shadow-[0_18px_50px_-38px_rgba(36,21,48,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <div
        className={`relative flex h-44 items-end overflow-hidden bg-gradient-to-br ${accent.cover} p-6`}
      >
        <div className="bg-grid-light absolute inset-0 opacity-60" aria-hidden />
        <CoverIcon
          className={`absolute -right-4 -top-3 h-36 w-36 ${accent.icon}`}
        />
        <span
          className={`relative rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ring-1 ${accent.badge}`}
        >
          {curso.area}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-[1.4rem] leading-[1.2]">
          <Link
            href={href}
            className="transition group-hover:text-terracotta-700"
          >
            {curso.titulo}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{curso.resumo}</p>

        <dl className="mt-6 grid grid-cols-2 gap-3 border-y border-plum-900/10 py-4 text-xs">
          <div>
            <dt className="flex items-center gap-2 text-muted">
              <Clock className="h-4 w-4 text-terracotta-600" />
              Carga horária
            </dt>
            <dd className="mt-1 pl-6 font-semibold text-plum-950">
              {curso.cargaHoraria}
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 text-muted">
              <Video className="h-4 w-4 text-terracotta-600" />
              Modalidade
            </dt>
            <dd className="mt-1 pl-6 font-semibold text-plum-950">
              {curso.modalidade}
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-xs font-medium text-plum-800/80">
          Próxima turma: {curso.proximaTurma}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <ButtonLink href={href} variant="secondary" className="px-4 py-2.5">
            Ver detalhes
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f7a40] transition hover:text-[#0b5f31]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Tirar dúvidas
          </a>
        </div>
      </div>
    </article>
  );
}
