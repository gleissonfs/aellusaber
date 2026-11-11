import type { Professor } from "@/content/professores";
import { cn, initials } from "@/lib/utils";

const avatarStyles = [
  "from-plum-800 to-plum-600",
  "from-terracotta-700 to-terracotta-500",
  "from-sage-700 to-sage-500",
  "from-plum-900 to-terracotta-600",
];

type FacultyCardProps = {
  professor: Professor;
  index?: number;
  compact?: boolean;
  className?: string;
};

export function FacultyCard({
  professor,
  index = 0,
  compact = false,
  className,
}: FacultyCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-[1.5rem] border border-plum-900/10 bg-white p-6 shadow-[0_18px_50px_-42px_rgba(36,21,48,0.4)]",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-display text-lg font-semibold text-sand-50",
            avatarStyles[index % avatarStyles.length],
          )}
          aria-hidden
        >
          {initials(professor.nome)}
        </span>
        <div>
          <h3 className="text-lg leading-tight">{professor.nome}</h3>
          <p className="mt-1 text-xs font-medium text-terracotta-700">
            {professor.titulacao}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        {compact ? professor.miniBio : professor.bio}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {professor.areas.map((area) => (
          <span
            key={area}
            className="rounded-full bg-sand-100 px-2.5 py-1 text-[0.65rem] font-semibold text-plum-800"
          >
            {area}
          </span>
        ))}
      </div>

      {!compact ? (
        <p className="mt-4 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-muted">
          {professor.crp}
        </p>
      ) : null}
    </article>
  );
}
