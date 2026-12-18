/**
 * All site content lives here, so updating the portfolio
 * never means touching layout code.
 */

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rimzim-dev.vercel.app",
  name: "Rimzim Maliwal",
  title: "Frontend Developer",
  tagline: "React · TypeScript · Next.js",
  location: "Vancouver, BC",
  status: "Canadian Permanent Resident · Open to frontend roles",
  email: "rimzimmaliwal08@gmail.com",
  linkedin: "https://www.linkedin.com/in/rimzim-maliwal/",
  github: "https://github.com/RimzimM",
  resumePdf: "/Rimzim-Maliwal-Resume.pdf",
};

export const intro =
  "I build fast, accessible web apps with React and TypeScript. Over 5+ years I've shipped customer-facing features for enterprise and client products, cut page load times by 40%, and kept test coverage above 95%.";

export const about = [
  "I'm a frontend developer with 5+ years of experience across Tech Mahindra, Capgemini and agency work, building responsive, accessible interfaces with React, TypeScript, Redux and Vue.js.",
  "I care about the details users feel: pages that load quickly, forms that work with a keyboard and a screen reader, and code that the next developer can change with confidence. I work closely with designers, product owners, backend engineers and QA, and I enjoy code reviews and mentoring.",
  "I moved to Vancouver in 2024 and I'm a Canadian Permanent Resident, looking for my next frontend role.",
];

export const highlights = [
  { value: "5+", label: "years building for the web" },
  { value: "40%", label: "faster page loads" },
  { value: "65 → 92", label: "Lighthouse performance" },
  { value: "95%+", label: "unit test coverage" },
];

export const skills: Array<{ group: string; items: string[] }> = [
  {
    group: "Languages & frameworks",
    items: ["JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Redux", "Vue.js", "HTML5", "CSS3"],
  },
  {
    group: "UI & styling",
    items: ["Tailwind CSS", "Bootstrap", "Responsive design", "Web accessibility", "Cross-browser"],
  },
  {
    group: "Testing",
    items: ["Jest", "React Testing Library", "Cypress", "Enzyme", "Selenium"],
  },
  {
    group: "Tools & delivery",
    items: ["Git", "GitHub Actions", "Jenkins", "Vercel", "Webpack", "Babel", "Jira"],
  },
  {
    group: "Performance",
    items: ["Lighthouse", "New Relic", "Amazon CloudWatch", "Apache JMeter"],
  },
];

export interface Job {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  points: string[];
}

export const experience: Job[] = [
  {
    role: "Senior Software Engineer – Frontend",
    company: "Tech Mahindra",
    location: "Pune, India",
    start: "Dec 2023",
    end: "Jul 2024",
    points: [
      "Built 15+ customer-facing features with React and Redux, contributing to a 22% increase in user satisfaction scores.",
      "Improved page load time by 40% through performance tuning, code splitting and lazy loading.",
      "Built a library of reusable React components that sped up feature delivery across projects.",
      "Led code reviews and mentored junior developers on React best practices.",
    ],
  },
  {
    role: "Consultant – Frontend Developer",
    company: "Capgemini",
    location: "Pune, India",
    start: "Apr 2022",
    end: "Dec 2023",
    points: [
      "Developed frontend features for enterprise applications with React, Redux and TypeScript.",
      "Raised the Lighthouse performance score from 65 to 92 by optimizing rendering and removing unused CSS and JavaScript.",
      "Wrote unit tests with Jest and React Testing Library, reaching 95%+ code coverage.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Dream Cyber Infoway",
    location: "Indore, India",
    start: "Sep 2018",
    end: "Mar 2022",
    points: [
      "Delivered websites and single-page apps for multiple clients with React, Vue.js and JavaScript.",
      "Owned projects end to end, from requirements with clients through to launch.",
      "Turned designs into pixel-perfect, responsive interfaces that work across Chrome, Firefox and Safari.",
    ],
  },
];

export interface Project {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  live: string;
  code: string;
  image: { src: string; alt: string; width: number; height: number };
  caseStudy?: string;
}

export const projects: Project[] = [
  {
    slug: "job-tracker",
    name: "Job Tracker",
    summary:
      "A full-stack app for tracking job applications: a stats dashboard, filters, search and inline status updates. Built to WCAG 2.1 AA practices, with 47 unit tests, Cypress end-to-end tests and CI on every push.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod", "Jest", "Cypress", "AWS DynamoDB"],
    live: "https://job-tracker-rimzimm.vercel.app",
    code: "https://github.com/RimzimM/job-tracker",
    image: {
      src: "/images/job-tracker-desktop.png",
      alt: "Job Tracker dashboard showing application stats, a weekly chart and a table of applications",
      width: 1280,
      height: 1074,
    },
    caseStudy: "/projects/job-tracker",
  },
  {
    slug: "vancouver-street-trees",
    name: "Vancouver Street Trees",
    summary:
      "An interactive D3 map of the city's 184,000+ street trees from City of Vancouver open data. Filter by tree type, compare neighbourhoods by count or trees per km², and find the cherry blossoms. Keyboard and screen reader accessible, refreshed daily.",
    stack: ["Next.js", "React", "TypeScript", "D3", "Open data API", "Jest"],
    live: "https://vancouver-street-trees.vercel.app",
    code: "https://github.com/RimzimM/vancouver-street-trees",
    image: {
      src: "/images/vancouver-street-trees.jpg",
      alt: "Map of Vancouver neighbourhoods shaded by number of cherry and plum trees, with Kitsilano selected",
      width: 1024,
      height: 992,
    },
  },
  {
    slug: "portfolio",
    name: "This portfolio",
    summary:
      "A fast, accessible personal site with dark mode, generated social images, a sitemap and automated Lighthouse checks in CI that fail the build if accessibility or SEO scores drop.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Jest", "Lighthouse CI", "GitHub Actions"],
    live: "https://rimzim-dev.vercel.app",
    code: "https://github.com/RimzimM/rimzim-dev",
    image: {
      src: "/images/portfolio.png",
      alt: "Home page of this portfolio site",
      width: 1280,
      height: 800,
    },
  },
];

export const education = {
  degree: "Bachelor of Engineering, Computer Science",
  school: "Mahakal Institute of Technology, Ujjain, India",
  year: "2016",
};

export const learning = [
  "Meta Advanced React (Coursera)",
  "Meta Front-End Developer Capstone (Coursera)",
  "AWS She Builds Mentorship Program, 2026",
];
