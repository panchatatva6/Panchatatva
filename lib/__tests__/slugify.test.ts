import { describe, expect, it } from "vitest";
import { slugify } from "../slugify";

describe("slugify", () => {
  it("lowercases and replaces spaces", () => {
    expect(slugify("Bayside Villa")).toBe("bayside-villa");
  });

  it("strips non-alphanumeric characters", () => {
    expect(slugify("River Edge Penthouse!")).toBe("river-edge-penthouse");
    expect(slugify("La Pointe — Retreats")).toBe("la-pointe-retreats");
  });

  it("collapses repeated dashes and trims edges", () => {
    expect(slugify("  Côte  d'or  ")).toBe("cote-d-or");
    expect(slugify("--leading--")).toBe("leading");
  });

  it("returns empty string for empty input", () => {
    expect(slugify("")).toBe("");
  });
});
