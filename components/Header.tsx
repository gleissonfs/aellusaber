"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ButtonLink } from "@/components/ButtonLink";
import { Logo } from "@/components/Logo";
import { Close, Menu, WhatsAppIcon } from "@/components/icons";
import { nav, site } from "@/content/site";
import { cn, whatsappLink } from "@/lib/utils";

function isActivePath(pathname: string, href: string): boolean {
  const current = pathname.replace(/\/$/, "") || "/";
  if (href === "/") return current === "/";
  return current === href || current.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const whatsappHref = whatsappLink(
    site.whatsapp.defaultMessage,
    site.whatsapp.number,
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-sand-100/10 bg-plum-950/95 backdrop-blur-md">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" className="rounded-sm">
            <Logo variant="plain" priority />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  isActivePath(pathname, item.href) ? "page" : undefined
                }
                className={cn(
                  "relative rounded-sm py-2 text-sm font-medium text-sand-100/75 transition hover:text-sand-50",
                  isActivePath(pathname, item.href) &&
                    "text-sand-50 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-terracotta-400",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <ButtonLink
              href={whatsappHref}
              variant="whatsapp"
              className="px-4 py-2.5 text-[0.8rem]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sand-100/20 text-sand-100 transition hover:bg-sand-50/10 lg:hidden"
          >
            {open ? (
              <Close className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {open ? (
          <div
            id="menu-mobile"
            className="border-t border-sand-100/10 bg-plum-950 lg:hidden"
          >
            <nav
              aria-label="Navegação principal mobile"
              className="container-page flex flex-col py-4"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={
                    isActivePath(pathname, item.href) ? "page" : undefined
                  }
                  className={cn(
                    "rounded-lg px-3 py-3 text-base font-medium text-sand-100 transition hover:bg-sand-50/10",
                    isActivePath(pathname, item.href) &&
                      "bg-sand-50/10 text-sand-50",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <ButtonLink
                href={whatsappHref}
                variant="whatsapp"
                onClick={() => setOpen(false)}
                className="mt-3 w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Falar no WhatsApp
              </ButtonLink>
              <p className="mt-4 px-3 text-xs text-sand-200/70">{site.hours}</p>
            </nav>
          </div>
        ) : null}
      </header>
    </>
  );
}
