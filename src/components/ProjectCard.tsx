import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/profile";
import { Tag } from "./Tag";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const headingId = `project-${project.slug}`;
  return (
    <article
      aria-labelledby={headingId}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 768px) 480px, 100vw"
          priority={priority}
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 id={headingId} className="text-lg font-semibold text-slate-900 dark:text-white">
          {project.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
          <a
            href={project.live}
            aria-label={`Live site for ${project.name}`}
            className="rounded-lg bg-accent-700 px-4 py-2 text-white hover:bg-accent-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
          >
            Live site
          </a>
          <a
            href={project.code}
            aria-label={`Code for ${project.name}`}
            className="rounded-lg px-4 py-2 text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-800"
          >
            Code
          </a>
          {project.caseStudy && (
            <Link
              href={project.caseStudy}
              aria-label={`Case study for ${project.name}`}
              className="rounded-lg px-4 py-2 text-accent-700 hover:bg-accent-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 dark:text-accent-300 dark:hover:bg-slate-800"
            >
              Case study
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
