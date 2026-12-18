import type { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}

export function Section({ id, title, eyebrow, children }: Props) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-t border-slate-200 py-16 sm:py-20 dark:border-slate-800"
    >
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-300">
          {eyebrow}
        </p>
      )}
      <h2
        id={headingId}
        className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
      >
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}
