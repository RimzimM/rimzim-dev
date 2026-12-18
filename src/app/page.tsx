import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { Tag } from "@/components/Tag";
import {
  about,
  education,
  experience,
  highlights,
  intro,
  learning,
  projects,
  site,
  skills,
} from "@/content/profile";

const primaryButton =
  "inline-flex items-center rounded-lg bg-accent-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600";
const secondaryButton =
  "inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-semibold text-slate-800 ring-1 ring-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 dark:text-slate-100 dark:ring-slate-700 dark:hover:bg-slate-900";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5">
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="py-20 sm:py-28">
        <p className="inline-flex items-center gap-2 rounded-full bg-accent-50 px-3 py-1 text-sm font-medium text-accent-800 ring-1 ring-accent-200 dark:bg-accent-900/40 dark:text-accent-200 dark:ring-accent-800">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-500" />
          {site.status}
        </p>
        <h1
          id="hero-heading"
          className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white"
        >
          {site.name}
          <span className="mt-2 block text-2xl font-semibold text-slate-500 sm:text-3xl dark:text-slate-400">
            {site.title} · {site.location}
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          {intro}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className={primaryButton}>
            See my work
          </a>
          <a href={site.resumePdf} className={secondaryButton} download>
            Download resume (PDF)
          </a>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
            >
              <dt className="text-sm text-slate-500 dark:text-slate-400">{h.label}</dt>
              <dd className="order-first text-2xl font-bold text-slate-900 dark:text-white">
                {h.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Section id="about" eyebrow="About" title="Frontend developer who sweats the details">
        <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
          <div className="space-y-4 text-base leading-7 text-slate-600 dark:text-slate-300">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="space-y-6">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{s.group}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <Tag key={i}>{i}</Tag>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="experience" eyebrow="Experience" title="Where I've worked">
        <ol className="relative space-y-10 border-l border-slate-200 pl-6 dark:border-slate-800">
          {experience.map((job) => (
            <li key={job.company} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-accent-600 dark:border-slate-950"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {job.role}
                  <span className="font-normal text-slate-500 dark:text-slate-400">
                    {" "}· {job.company}
                  </span>
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {job.start} – {job.end} · {job.location}
                </p>
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-600 marker:text-slate-400 dark:text-slate-300">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
            <h3 className="font-semibold text-slate-900 dark:text-white">Education</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{education.degree}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {education.school} · {education.year}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
            <h3 className="font-semibold text-slate-900 dark:text-white">Recent learning</h3>
            <ul className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
              {learning.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Things I've built">
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} priority={i === 0} />
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let's talk">
        <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          I&apos;m looking for frontend developer roles in Vancouver or remote in Canada. The
          quickest way to reach me is by email.
        </p>
        <ul className="mt-8 flex flex-wrap gap-3">
          <li>
            <a href={`mailto:${site.email}`} className={primaryButton}>
              Email {site.email}
            </a>
          </li>
          <li>
            <a href={site.linkedin} className={secondaryButton}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={site.github} className={secondaryButton}>
              GitHub
            </a>
          </li>
        </ul>
      </Section>
    </div>
  );
}
