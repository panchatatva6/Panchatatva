import { describe, expect, it } from "vitest";
import { sortProperties } from "../sorting";
import { dummyProperties } from "../dummy";

describe("sortProperties", () => {
  it("sorts by price ascending with POA (null/0) last", () => {
    const sorted = sortProperties(dummyProperties, "price-asc");
    const prices = sorted.map((p) => p.price);
    const withPrice = prices.filter((n): n is number => n != null && n > 0);
    expect(withPrice).toEqual([...withPrice].sort((a, b) => a - b));
    expect(sorted[sorted.length - 1].price).toBeNull();
  });

  it("sorts by price descending with POA last", () => {
    const sorted = sortProperties(dummyProperties, "price-desc");
    const withPrice = sorted.filter((p) => p.price != null && p.price > 0).map((p) => p.price as number);
    expect(withPrice).toEqual([...withPrice].sort((a, b) => b - a));
  });

  it("sorts by area descending", () => {
    const sorted = sortProperties(dummyProperties, "area");
    expect(sorted[0].area_sqm).toBeGreaterThanOrEqual(sorted[1].area_sqm);
    const areas = sorted.map((p) => p.area_sqm);
    expect(areas).toEqual([...areas].sort((a, b) => b - a));
  });

  it("sorts by beds descending", () => {
    const sorted = sortProperties(dummyProperties, "beds");
    const beds = sorted.map((p) => p.beds);
    expect(beds).toEqual([...beds].sort((a, b) => b - a));
  });

  it("keeps original order when no key given", () => {
    expect(sortProperties(dummyProperties, "")).toEqual(dummyProperties);
  });

  it("does not mutate the input array", () => {
    const input = [...dummyProperties];
    sortProperties(input, "beds");
    expect(input).toEqual(dummyProperties);
  });
});
