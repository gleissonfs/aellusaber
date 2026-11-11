import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "light";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  "aria-label"?: string;
};

const styles: Record<Variant, string> = {
  primary:
    "bg-terracotta-600 text-white shadow-sm hover:bg-terracotta-700 hover:-translate-y-0.5",
  secondary:
    "border border-plum-900/20 bg-transparent text-plum-900 hover:border-plum-900/40 hover:bg-plum-900/5",
  ghost:
    "text-plum-900 hover:bg-plum-900/5 hover:text-plum-950",
  whatsapp:
    "bg-[#0f7a40] text-white shadow-sm hover:bg-[#0b6333] hover:-translate-y-0.5",
  light:
    "bg-sand-50 text-plum-950 shadow-sm hover:bg-white hover:-translate-y-0.5",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200",
    styles[variant],
    className,
  );

  const isExternal =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  if (isExternal) {
    const isHttp = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
