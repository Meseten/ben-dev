import { describe, expect, test } from "bun:test";
import { CERTIFICATIONS, EXPERIENCE, OPEN_SOURCE, PROJECTS, SITE, SKILL_GROUPS } from "./resume";

describe("portfolio data", () => {
  test("site identity is complete", () => {
    expect(SITE.name).toBeTruthy();
    expect(SITE.email).toContain("@");
    expect(SITE.domain.startsWith("https://")).toBe(true);
    expect(SITE.github.startsWith("https://github.com/")).toBe(true);
  });

  test("every project has the fields the page renders", () => {
    for (const p of PROJECTS) {
      expect(p.slug).toBeTruthy();
      expect(p.title).toBeTruthy();
      expect(p.desc.length).toBeGreaterThan(40);
      expect(p.tags.length).toBeGreaterThan(0);
      expect(p.categories.length).toBeGreaterThan(0);
    }
  });

  test("project slugs are unique", () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test("links are https and well formed", () => {
    const links = [
      ...PROJECTS.flatMap((p) => [p.link, p.repo].filter(Boolean) as string[]),
      ...OPEN_SOURCE.map((o) => o.link),
    ];
    for (const link of links) {
      expect(link.startsWith("https://")).toBe(true);
      expect(() => new URL(link)).not.toThrow();
    }
  });

  test("experience entries carry a role, org and date", () => {
    for (const e of EXPERIENCE) {
      expect(e.role).toBeTruthy();
      expect(e.org).toBeTruthy();
      expect(e.date).toBeTruthy();
    }
  });

  test("skill groups and certifications are not empty", () => {
    expect(SKILL_GROUPS.length).toBeGreaterThan(0);
    for (const g of SKILL_GROUPS) expect(g.items.length).toBeGreaterThan(0);
    expect(CERTIFICATIONS.length).toBeGreaterThan(0);
  });
});
