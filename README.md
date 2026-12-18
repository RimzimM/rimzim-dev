# Rimzim Maliwal – Portfolio

My personal site: about me, experience, projects and a case study. Built with **Next.js 15, React 19, TypeScript and Tailwind CSS**, deployed on **Vercel**.

**Live:** https://rimzim-dev.vercel.app

![Home page](public/images/portfolio.png)

## Highlights

- **Fast:** every page is statically generated; Lighthouse performance 95+ on mobile settings
- **Accessible:** Lighthouse accessibility 100, skip link, labelled landmarks and sections, visible focus styles, descriptive link names, reduced-motion support
- **Dark mode:** follows the system setting, remembers a manual choice, and never flashes the wrong theme on load (a tiny inline script sets it before first paint)
- **SEO:** page metadata, canonical URLs, a generated Open Graph image, `sitemap.xml` and `robots.txt`
- **Content in one file:** everything on the site comes from `src/content/profile.ts`, so updates never touch layout code
- **Checked on every push:** GitHub Actions runs lint, typecheck, Jest tests, a production build and Lighthouse CI, which fails the build if accessibility, SEO or best-practices scores drop

## Pages

| Route | What's there |
| --- | --- |
| `/` | Intro, highlights, about and skills, experience, projects (Job Tracker, Vancouver Street Trees, this site), contact |
| `/projects/job-tracker` | Case study: problem, key decisions, accessibility, testing |

## Run it locally

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server at http://localhost:3000 |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript |
| `npm test` | Jest + React Testing Library |

## Deploy

Imported into Vercel from this repo; every push to `main` deploys. Set `NEXT_PUBLIC_SITE_URL` if the site moves to a custom domain.
