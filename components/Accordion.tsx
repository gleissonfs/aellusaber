import { Plus } from "@/components/icons";

type AccordionItem = {
  pergunta: string;
  resposta: string;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
};

export function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={className}>
      {items.map((item) => (
        <details
          key={item.pergunta}
          className="group border-b border-plum-900/12 py-5 first:border-t"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left [&::-webkit-details-marker]:hidden">
            <span className="font-display text-lg font-medium text-plum-950">
              {item.pergunta}
            </span>
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-plum-900/15 text-plum-700 transition group-open:rotate-45 group-open:border-terracotta-500 group-open:text-terracotta-600">
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <p className="mt-3 max-w-prose pr-10 text-sm leading-relaxed text-muted">
            {item.resposta}
          </p>
        </details>
      ))}
    </div>
  );
}
