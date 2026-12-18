import { render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { experience, projects, site } from "@/content/profile";

describe("Home page", () => {
  beforeEach(() => render(<Home />));

  it("has a single h1 with the name", () => {
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(site.name);
  });

  it("labels every section with a heading for screen reader navigation", () => {
    for (const name of ["About", "Experience", "Projects", "Contact"]) {
      expect(document.getElementById(name.toLowerCase())).toHaveAttribute("aria-labelledby");
    }
  });

  it("lists every job", () => {
    for (const job of experience) {
      expect(screen.getByRole("heading", { level: 3, name: `${job.role} · ${job.company}` })).toBeInTheDocument();
    }
  });

  it("shows each project with live and code links that say which project they belong to", () => {
    for (const p of projects) {
      const card = screen.getByRole("article", { name: p.name });
      expect(within(card).getByRole("link", { name: `Live site for ${p.name}` })).toHaveAttribute("href", p.live);
      expect(within(card).getByRole("link", { name: `Code for ${p.name}` })).toHaveAttribute("href", p.code);
    }
  });

  it("offers the resume download and contact links", () => {
    expect(screen.getByRole("link", { name: /download resume/i })).toHaveAttribute("href", site.resumePdf);
    expect(screen.getByRole("link", { name: /^email/i })).toHaveAttribute("href", `mailto:${site.email}`);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", site.linkedin);
  });
});
