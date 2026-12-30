import { describe, expect, it } from "vitest";
import {
  dummyAgents,
  dummyAreas,
  dummyNews,
  dummyPages,
  dummyProjects,
  dummyProperties,
  dummyRegions,
  dummySettings,
  dummyTestimonials,
} from "../dummy";

const REGIONS = ["North Coast", "East Coast", "South Coast", "West Coast", "Central Mauritius"];

describe("dummy dataset integrity", () => {
  it("properties have unique slugs and valid regions", () => {
    const slugs = dummyProperties.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of dummyProperties) {
      expect(REGIONS).toContain(p.region);
      expect(p.gallery.length).toBeGreaterThan(0);
      expect(p.image).toBeTruthy();
      expect(p.beds).toBeGreaterThanOrEqual(0);
      expect(p.area_sqm).toBeGreaterThan(0);
    }
  });

  it("property prices are null or positive", () => {
    for (const p of dummyProperties) {
      expect(p.price == null || p.price > 0).toBe(true);
    }
  });

  it("projects have unique slugs and valid regions", () => {
    const slugs = dummyProjects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of dummyProjects) {
      expect(REGIONS).toContain(p.region);
      expect(p.price_from == null || p.price_from > 0).toBe(true);
    }
  });

  it("news items have unique slugs and a body", () => {
    const slugs = dummyNews.map((n) => n.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const n of dummyNews) {
      expect(n.body.length).toBeGreaterThan(20);
      expect(n.excerpt.length).toBeGreaterThan(0);
    }
  });

  it("areas use the canonical region set and unique names", () => {
    const names = dummyAreas.map((a) => a.name);
    expect(new Set(names).size).toBe(names.length);
    for (const a of dummyAreas) {
      expect(REGIONS).toContain(a.region);
    }
  });

  it("regions constant matches areas", () => {
    expect(REGIONS).toEqual(dummyRegions);
  });

  it("agents have contact details", () => {
    for (const a of dummyAgents) {
      expect(a.name).toBeTruthy();
      expect(a.phone).toBeTruthy();
    }
  });

  it("testimonials have text and sane ratings", () => {
    for (const t of dummyTestimonials) {
      expect(t.text.length).toBeGreaterThan(10);
      expect(t.rating).toBeGreaterThanOrEqual(1);
      expect(t.rating).toBeLessThanOrEqual(5);
    }
  });

  it("site settings cover every UI section", () => {
    expect(dummySettings.hero_slides.length).toBeGreaterThan(0);
    expect(dummySettings.services.length).toBeGreaterThan(0);
    expect(dummySettings.stats.length).toBeGreaterThan(0);
    expect(dummySettings.values.length).toBeGreaterThan(0);
    expect(dummySettings.cta.button).toBeTruthy();
    expect(dummySettings.socials.whatsapp).toBeTruthy();
  });

  it("legal content pages exist for the footer links", () => {
    for (const slug of ["privacy-policy", "terms-conditions", "cookies"]) {
      expect(dummyPages[slug]).toBeTruthy();
      expect(dummyPages[slug].body_html).toContain("<h2>");
    }
  });
});
