import { site } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>
          Built with Next.js and Tailwind CSS.{" "}
          <a
            href="https://github.com/RimzimM/rimzim-dev"
            className="underline underline-offset-2 hover:text-slate-900 dark:hover:text-white"
          >
            View the source
          </a>
        </p>
      </div>
    </footer>
  );
}
