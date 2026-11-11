import { ButtonLink } from "@/components/ButtonLink";
import { Logo } from "@/components/Logo";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center py-20">
      <div className="container-page text-center">
        <div className="flex justify-center">
          <Logo />
        </div>
        <p className="eyebrow mt-8">Erro 404</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">
          Esta página não foi encontrada.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          O endereço pode ter mudado ou o link estar incorreto. Você pode voltar
          ao início ou conhecer os nossos cursos.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">
            Voltar ao início
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/cursos" variant="secondary">
            Ver cursos
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
