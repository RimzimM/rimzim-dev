import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Tag } from "@/components/Tag";
import { projects } from "@/content/profile";

const project = projects.find((p) => p.slug === "job-tracker")!;

export const metadata: Metadata = {
  title: "Job Tracker case study",
  description:
    "How I designed, built, tested and deployed a full-stack job application tracker with Next.js and TypeScript.",
  alternates: { canonical: "/projects/job-tracker" },
};

const decisions = [
  {
    title: "One interface, three storage modes",
    body: "The UI talks to an ApplicationsClient interface and the API talks to an ApplicationRepository interface. The public demo stores data in the visitor's browser, local development uses a JSON file, and production can use AWS DynamoDB. Switching is one environment variable, and each store has its own tests.",
  },
  {
    title: "One validation schema everywhere",
    body: "A single Zod schema validates the form, the API request and the browser store. PATCH requests are checked against the merged record, so a rule like \"an applied date is required once a job leaves the wishlist\" can't be bypassed with a partial update.",
  },
  {
    title: "Optimistic updates with rollback",
    body: "Status changes and deletes update the screen immediately and roll back if the server rejects them, so the app feels instant without lying about saved data. In DynamoDB, updates are conditional on the last-modified time so two tabs can't silently overwrite each other.",
  },
  {
    title: "Pure logic, easy tests",
    body: "Filtering, sorting and the dashboard stats are plain functions with their own unit tests, which keeps components thin and the tests fast.",
  },
];

const a11y = [
  "The add/edit form is a labelled modal dialog: focus moves in on open, Tab is trapped, Escape closes it, and focus returns to the button that opened it.",
  "Validation errors are tied to their fields with aria-invalid and aria-describedby, and focus jumps to the first invalid field.",
  "A polite live region announces adds, updates and deletes for screen reader users.",
  "The weekly chart is hidden from assistive technology and backed by an equivalent screen-reader-only data table.",
  "Below the tablet breakpoint the table becomes stacked cards using CSS only, so the markup stays a real table for assistive tech.",
];

const testing = [
  { label: "Unit and component tests", value: "47 (Jest + React Testing Library)" },
  { label: "Line coverage", value: "About 88%" },
  { label: "End-to-end", value: "Cypress: add, edit, filter, search, delete, validation" },
  { label: "CI", value: "GitHub Actions: lint, typecheck, tests, build, Cypress on every push" },
];

export default function JobTrackerCaseStudy() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
      <Link
        href="/#projects"
        className="text-sm font-medium text-accent-700 hover:underline dark:text-accent-300"
      >
        ← All projects
      </Link>

      <header className="mt-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-300">
          Case study
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Job Tracker
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          A full-stack app for tracking job applications, built to show how I approach a
          real product: clear architecture, accessibility from the start, and tests that let
          me change things with confidence.
        </p>
        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
          <a
            href={project.live}
            className="rounded-lg bg-accent-700 px-4 py-2 text-white hover:bg-accent-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
          >
            Open the live app
          </a>
          <a
            href={project.code}
            className="rounded-lg px-4 py-2 text-slate-800 ring-1 ring-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 dark:text-slate-100 dark:ring-slate-700 dark:hover:bg-slate-900"
          >
            Read the code on GitHub
          </a>
        </div>
      </header>

      <figure className="mt-10">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          priority
          className="rounded-xl border border-slate-200 dark:border-slate-800"
        />
        <figcaption className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Desktop dashboard. On phones the table becomes stacked cards.
        </figcaption>
      </figure>

      <div className="mt-12 space-y-12 text-slate-600 dark:text-slate-300 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-slate-900 dark:[&_h2]:text-white">
        <section aria-labelledby="problem">
          <h2 id="problem">The problem</h2>
          <p className="mt-4 leading-7">
            A job search quickly turns into dozens of applications spread across job boards,
            emails and spreadsheets. I wanted one place to see every application, move it through
            the pipeline, and know how the search is actually going: how many I&apos;ve sent, how
            many got a reply, and how many reached an interview.
          </p>
        </section>

        <section aria-labelledby="decisions">
          <h2 id="decisions">Key decisions</h2>
          <dl className="mt-6 space-y-6">
            {decisions.map((d) => (
              <div key={d.title}>
                <dt className="font-semibold text-slate-900 dark:text-white">{d.title}</dt>
                <dd className="mt-1 leading-7">{d.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="accessibility">
          <h2 id="accessibility">Accessibility</h2>
          <p className="mt-4 leading-7">
            I built to WCAG 2.1 AA practices and checked everything with a keyboard only.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
            {a11y.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="testing">
          <h2 id="testing">Testing and delivery</h2>
          <table className="mt-6 w-full text-left text-sm">
            <caption className="sr-only">Testing and delivery summary</caption>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {testing.map((t) => (
                <tr key={t.label}>
                  <th scope="row" className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                    {t.label}
                  </th>
                  <td className="py-3">{t.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="next">
          <h2 id="next">What I&apos;d build next</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
            <li>Sign-in with Amazon Cognito so each user sees only their own applications.</li>
            <li>Follow-up reminders and interview dates.</li>
            <li>A drag-and-drop Kanban view of the pipeline.</li>
          </ul>
        </section>
      </div>
    </article>
  );
}
