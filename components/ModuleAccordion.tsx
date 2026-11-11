import type { Modulo } from "@/content/cursos";
import { Plus } from "@/components/icons";

export function ModuleAccordion({ modulos }: { modulos: Modulo[] }) {
  return (
    <div>
      {modulos.map((modulo, index) => (
        <details
          key={modulo.titulo}
          className="group border-b border-plum-900/12 py-5 first:border-t"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left [&::-webkit-details-marker]:hidden">
            <span className="flex items-start gap-4">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-plum-900/5 font-display text-xs font-semibold text-plum-800">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-lg font-medium leading-snug text-plum-950">
                {modulo.titulo}
              </span>
            </span>
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-plum-900/15 text-plum-700 transition group-open:rotate-45 group-open:border-terracotta-500 group-open:text-terracotta-600">
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <ul className="mt-3 space-y-1.5 pl-11 text-sm leading-relaxed text-muted">
            {modulo.topicos.map((topico) => (
              <li key={topico} className="flex gap-2">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-400"
                  aria-hidden
                />
                {topico}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
