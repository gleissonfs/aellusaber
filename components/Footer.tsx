import Link from "next/link";

import { Logo } from "@/components/Logo";
import {
  Instagram,
  LinkedIn,
  Mail,
  MapPin,
  WhatsAppIcon,
  YouTube,
} from "@/components/icons";
import { cursos } from "@/content/cursos";
import { nav, site } from "@/content/site";
import { whatsappLink } from "@/lib/utils";

const socialLinks = [
  {
    href: site.social.instagram,
    label: "Instagram",
    Icon: Instagram,
  },
  {
    href: site.social.linkedin,
    label: "LinkedIn",
    Icon: LinkedIn,
  },
  {
    href: site.social.youtube,
    label: "YouTube",
    Icon: YouTube,
  },
];

export function Footer() {
  const whatsappHref = whatsappLink(
    site.whatsapp.defaultMessage,
    site.whatsapp.number,
  );

  return (
    <footer className="bg-plum-950 text-sand-100">
      <div className="container-page pb-28 pt-14 sm:pb-20 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.7fr_1fr_1.1fr]">
          <div>
            <Logo variant="plain" size="lg" className="mb-2" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-200/70">
              {site.shortDescription}
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.brand} no ${label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand-100/15 text-sand-100/75 transition hover:border-terracotta-400 hover:text-terracotta-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sand-200/70">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sand-100/75 transition hover:text-terracotta-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacidade"
                  className="text-sand-100/75 transition hover:text-terracotta-300"
                >
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sand-200/70">
              Cursos
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {cursos.map((curso) => (
                <li key={curso.slug}>
                  <Link
                    href={`/cursos/${curso.slug}`}
                    className="text-sand-100/75 transition hover:text-terracotta-300"
                  >
                    {curso.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sand-200/70">
              Contato
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-sand-100/75">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 transition hover:text-terracotta-300"
                >
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{site.whatsapp.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-start gap-2.5 transition hover:text-terracotta-300"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city} — {site.address.state}
                </span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-sand-200/70">{site.hours}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-sand-100/10 pt-6 text-xs text-sand-200/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. CNPJ {site.cnpj}.
          </p>
          {site.demo ? (
            <p className="rounded-full border border-terracotta-400/30 px-3 py-1 text-terracotta-300/90">
              Conteúdo demonstrativo — dados serão atualizados
            </p>
          ) : (
            <p>Todos os direitos reservados.</p>
          )}
        </div>
      </div>
    </footer>
  );
}
