import { experience, projects, site } from "@/content/profile";

describe("site content", () => {
  it("uses https links for every project", () => {
    for (const p of projects) {
      expect(p.live).toMatch(/^https:\/\//);
      expect(p.code).toMatch(/^https:\/\/github\.com\//);
      expect(p.image.alt.length).toBeGreaterThan(10);
    }
  });

  it("lists jobs newest first", () => {
    const years = experience.map((j) => Number(j.start.slice(-4)));
    expect([...years].sort((a, b) => b - a)).toEqual(years);
  });

  it("does not publish a phone number", () => {
    expect(JSON.stringify(site)).not.toMatch(/\d{3}-\d{3}-\d{4}/);
  });
});
