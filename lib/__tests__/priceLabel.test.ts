import { describe, expect, it } from "vitest";
import { priceLabel } from "../dummy";

describe("priceLabel", () => {
  it("returns POA for null price", () => {
    expect(priceLabel(null)).toBe("POA");
  });

  it("returns POA for zero / negative prices", () => {
    expect(priceLabel(0)).toBe("POA");
    expect(priceLabel(-500)).toBe("POA");
  });

  it("formats millions in compact Rs notation", () => {
    expect(priceLabel(65000000)).toBe("Rs 65M");
    expect(priceLabel(10000000)).toBe("Rs 10M");
  });

  it("formats smaller amounts with thousand separators", () => {
    expect(priceLabel(48500000)).toBe("Rs 49M");
    expect(priceLabel(1250000)).toBe("Rs 1,250,000");
  });
});
