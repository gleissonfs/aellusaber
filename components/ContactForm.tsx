"use client";

import { useState, type FormEvent } from "react";

import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/utils";

type CourseOption = {
  slug: string;
  titulo: string;
};

const fieldClass =
  "w-full rounded-xl border border-plum-900/15 bg-sand-50/60 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition focus:border-terracotta-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-terracotta-500/20";

export function ContactForm({ courses }: { courses: CourseOption[] }) {
  const [waUrl, setWaUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const nome = String(data.get("nome") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const telefone = String(data.get("telefone") ?? "").trim();
    const curso = String(data.get("curso") ?? "").trim();
    const mensagem = String(data.get("mensagem") ?? "").trim();

    const partes = [
      `Olá! Meu nome é ${nome}.`,
      curso ? `Tenho interesse no curso "${curso}".` : "",
      mensagem,
      email ? `Meu e-mail é ${email}.` : "",
      telefone ? `Meu telefone é ${telefone}.` : "",
    ].filter(Boolean);

    const url = whatsappLink(partes.join(" "), site.whatsapp.number);
    setWaUrl(url);
    window.location.href = url;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="nome"
            className="mb-1.5 block text-xs font-semibold text-plum-900"
          >
            Nome completo
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            required
            placeholder="Como podemos te chamar?"
            className={fieldClass}
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold text-plum-900"
          >
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="voce@email.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="telefone"
            className="mb-1.5 block text-xs font-semibold text-plum-900"
          >
            WhatsApp
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(00) 00000-0000"
            className={fieldClass}
          />
        </div>
        <div>
          <label
            htmlFor="curso"
            className="mb-1.5 block text-xs font-semibold text-plum-900"
          >
            Curso de interesse
          </label>
          <select id="curso" name="curso" required className={fieldClass}>
            <option value="">Selecione um curso</option>
            {courses.map((course) => (
              <option key={course.slug} value={course.titulo}>
                {course.titulo}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="mensagem"
          className="mb-1.5 block text-xs font-semibold text-plum-900"
        >
          Mensagem <span className="font-normal text-muted">(opcional)</span>
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={4}
          placeholder="Conte um pouco sobre o que você procura."
          className={`${fieldClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0f7a40] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0b6333]"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Continuar no WhatsApp
      </button>

      <p className="text-center text-[0.7rem] leading-relaxed text-muted">
        Ao enviar, você será direcionado ao WhatsApp com uma mensagem pronta.
        Seus dados são usados apenas para este atendimento.{" "}
        <a
          href="/privacidade/"
          className="underline underline-offset-2 hover:text-plum-900"
        >
          Política de Privacidade
        </a>
        .
      </p>

      {waUrl ? (
        <p className="rounded-xl bg-sand-100 px-4 py-3 text-center text-xs text-plum-900">
          O WhatsApp não abriu?{" "}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2"
          >
            Clique aqui para continuar
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
