import Image from "next/image";

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  /**
   * "chip" aplica o fundo ameixa necessário para o logotipo branco sobre
   * superfícies claras. "plain" serve para fundos escuros (rodapé).
   */
  variant?: "chip" | "plain";
  size?: "sm" | "lg";
  priority?: boolean;
};

export function Logo({
  className,
  variant = "chip",
  size = "sm",
  priority = false,
}: LogoProps) {
  const image = (
    <Image
      src="/logo-aellu.webp"
      alt="Aellu — Saúde e Saber"
      width={355}
      height={120}
      priority={priority}
      className={
        size === "lg" ? "h-10 w-auto sm:h-11" : "h-7 w-auto sm:h-8"
      }
    />
  );

  if (variant === "plain") {
    return (
      <span className={cn("inline-flex items-center", className)}>{image}</span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xl bg-plum-950 px-3 py-2",
        className,
      )}
    >
      {image}
    </span>
  );
}
